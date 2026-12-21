import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';
import { addTask, deleteTask, updateTask } from '../features/tasks/tasksSlice';

const PERIOD_OPTIONS = [
  { value: 'daily', label: 'Ежедневно' },
  { value: 'weekly', label: 'Еженедельно' },
  { value: 'monthly', label: 'Ежемесячно' },
  { value: 'once', label: 'Разово' },
];

const labelFor = val =>
  PERIOD_OPTIONS.find(o => o.value === val)?.label || val || 'Ежедневно';

const formatDisplayDate = iso => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
};

export default function MyTasks() {
  const user = useSelector(selectCurrentUser);
  const allTasks = useSelector(s => s.tasks.items);
  const tasks = allTasks.filter(t => t.userId === user.id);
  const dispatch = useDispatch();

  const dateInputRef = useRef(null);
  const filterDateRef = useRef(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [category, setCategory] = useState('daily');

  const [filterActive, setFilterActive] = useState(false);
  const [filterTitle, setFilterTitle] = useState('');
  const [filterDeadline, setFilterDeadline] = useState('');
  const [filterCategory, setFilterCategory] = useState('any');
  const [appliedFilter, setAppliedFilter] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editDeadline, setEditDeadline] = useState('');
  const [editCategory, setEditCategory] = useState('daily');

  const openDatePicker = (ref) => {
    const el = ref.current;
    if (!el) return;
    if (typeof el.showPicker === 'function') {
      try {
        el.showPicker();
        return;
      } catch {
        // fallback
      }
    }
    el.click();
  };

  const toggleFilter = () => {
    if (filterActive) {
      setFilterActive(false);
      setAppliedFilter(null);
    } else {
      setFilterTitle('');
      setFilterDeadline('');
      setFilterCategory('any');
      setAppliedFilter(null);
      setFilterActive(true);
    }
  };

  const add = e => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(
      addTask({
        userId: user.id,
        title: title.trim(),
        description: description.trim(),
        deadline,
        category,
      })
    );
    setTitle('');
    setDescription('');
    setDeadline('');
    setCategory('daily');
  };

  const applyFilter = e => {
    e.preventDefault();
    setAppliedFilter({
      title: filterTitle.trim().toLowerCase(),
      deadline: filterDeadline,
      category: filterCategory,
    });
  };

  const startEdit = task => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditDeadline(task.deadline || '');
    setEditCategory(task.category || 'daily');
  };

  const saveEdit = e => {
    e.preventDefault();
    dispatch(
      updateTask({
        id: editingId,
        title: editTitle.trim(),
        description: editDescription.trim(),
        deadline: editDeadline,
        category: editCategory,
      })
    );
    setEditingId(null);
  };

  const doneCount = tasks.filter(t => t.status === 'done').length;
  const activeCount = tasks.length - doneCount;

  const sortedTasks = [...tasks].sort((a, b) => {
    const aDone = a.status === 'done' ? 1 : 0;
    const bDone = b.status === 'done' ? 1 : 0;
    return aDone - bDone;
  });

  const visibleTasks = sortedTasks.filter(t => {
    if (!filterActive || !appliedFilter) return true;

    const matchesTitle =
      !appliedFilter.title ||
      t.title.toLowerCase().includes(appliedFilter.title);
    const matchesDate =
      !appliedFilter.deadline || t.deadline === appliedFilter.deadline;
    const matchesCategory =
      !appliedFilter.category ||
      appliedFilter.category === 'any' ||
      t.category === appliedFilter.category;

    return matchesTitle && matchesDate && matchesCategory;
  });

  return (
    <div className="page">
      <h1 className="page-title">Мои задачи</h1>
      <p className="page-subtitle">
        Ваши личные услуги-задачи: добавляйте, редактируйте, отмечайте выполненными
      </p>

      <div className="task-stats">
        <span className="stat-pill">Всего: {tasks.length}</span>
        <span className="stat-pill">Активных: {activeCount}</span>
        <span className="stat-pill">Выполнено: {doneCount}</span>
        <button
          type="button"
          className={`stat-pill${filterActive ? ' active' : ''}`}
          onClick={toggleFilter}
          title="Включить/выключить фильтр"
        >
          Фильтр
        </button>
      </div>

      <form className="task-add-form" onSubmit={filterActive ? applyFilter : add}>
        <div className="task-add-row">
          {filterActive ? (
            <>
              <input
                className="input"
                placeholder="Название для поиска"
                value={filterTitle}
                onChange={e => setFilterTitle(e.target.value)}
              />

              <div className="date-btn-wrap">
                <button
                  type="button"
                  className="date-btn"
                  onClick={() => openDatePicker(filterDateRef)}
                >
                  {filterDeadline ? formatDisplayDate(filterDeadline) : 'Дата'}
                </button>
                <input
                  ref={filterDateRef}
                  type="date"
                  className="date-hidden-input"
                  value={filterDeadline}
                  onChange={e => setFilterDeadline(e.target.value)}
                  tabIndex={-1}
                />
              </div>

              <select
                className="input"
                value={filterCategory}
                onChange={e => setFilterCategory(e.target.value)}
              >
                <option value="any">Любое</option>
                {PERIOD_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>

              <button className="btn-gradient" type="submit">
                Найти
              </button>
            </>
          ) : (
            <>
              <input
                className="input"
                placeholder="Название задачи"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />

              <div className="date-btn-wrap">
                <button
                  type="button"
                  className="date-btn"
                  onClick={() => openDatePicker(dateInputRef)}
                >
                  {deadline ? formatDisplayDate(deadline) : 'Дата'}
                </button>
                <input
                  ref={dateInputRef}
                  type="date"
                  className="date-hidden-input"
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                  tabIndex={-1}
                />
              </div>

              <select
                className="input"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {PERIOD_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>

              <button className="btn-gradient" type="submit">
                Добавить
              </button>
            </>
          )}
        </div>

        {!filterActive && (
          <input
            className="input"
            placeholder="Описание"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        )}
      </form>

      {tasks.length === 0 && !filterActive && (
        <p className="muted">
          Пока нет задач. Добавьте первую задачу или возьмите шаблон на Главной.
        </p>
      )}

      {filterActive && visibleTasks.length === 0 && (
        <p className="muted">По заданным параметрам задачи не найдены.</p>
      )}

      <div className="task-list">
        {visibleTasks.map(t => (
          <article
            key={t.id}
            className={`glow task-card${t.status === 'done' ? ' done' : ''}`}
          >
            <div className="glow-inner">
              {editingId === t.id ? (
                <form className="inline-edit" onSubmit={saveEdit}>
                  <div className="task-edit-grid">
                    <input
                      className="input"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      placeholder="Название"
                    />
                    <input
                      className="input"
                      value={editDescription}
                      onChange={e => setEditDescription(e.target.value)}
                      placeholder="Описание"
                    />
                    <input
                      className="input"
                      type="date"
                      value={editDeadline}
                      onChange={e => setEditDeadline(e.target.value)}
                      onKeyDown={e => e.preventDefault()}
                      onClick={e => e.currentTarget.showPicker?.()}
                    />
                    <select
                      className="input"
                      value={editCategory}
                      onChange={e => setEditCategory(e.target.value)}
                    >
                      {PERIOD_OPTIONS.map(o => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="task-actions">
                    <button className="btn-gradient btn-small" type="submit">
                      Сохранить
                    </button>
                    <button
                      className="btn-ghost btn-small"
                      type="button"
                      onClick={() => setEditingId(null)}
                    >
                      Отмена
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="task-header">
                    <h3 className="task-title">{t.title}</h3>
                    <span className="tag">{labelFor(t.category)}</span>
                  </div>

                  {t.description && <p className="task-desc">{t.description}</p>}

                  <div className="task-meta">
                    <span>
                      Дедлайн: {t.deadline ? formatDisplayDate(t.deadline) : '—'}
                    </span>
                    <span>
                      Статус: {t.status === 'done' ? 'выполнено' : 'активно'}
                    </span>
                  </div>

                  <div className="task-actions">
                    <label>
                      <input
                        type="checkbox"
                        checked={t.status === 'done'}
                        onChange={() =>
                          dispatch(
                            updateTask({
                              id: t.id,
                              status: t.status === 'done' ? 'todo' : 'done',
                            })
                          )
                        }
                      />{' '}
                      Готово
                    </label>

                    <button
                      className="btn-ghost btn-small"
                      onClick={() => startEdit(t)}
                    >
                      Редактировать
                    </button>

                    <button
                      className="btn-danger btn-small"
                      onClick={() => dispatch(deleteTask(t.id))}
                    >
                      Удалить
                    </button>
                  </div>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}