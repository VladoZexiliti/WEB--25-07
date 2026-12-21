import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import {
  addService,
  deleteService,
  updateService,
} from '../features/services/servicesSlice';

const PERIOD_OPTIONS = [
  { value: 'daily', label: 'Ежедневно' },
  { value: 'weekly', label: 'Еженедельно' },
  { value: 'monthly', label: 'Ежемесячно' },
  { value: 'once', label: 'Разово' },
];

const labelFor = val =>
  PERIOD_OPTIONS.find(o => o.value === val)?.label || val || 'Ежедневно';

export default function AdminServices() {
  const services = useSelector(s => s.services.items);
  const dispatch = useDispatch();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('daily');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCategory, setEditCategory] = useState('daily');

  const add = e => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(
      addService({
        title: title.trim(),
        description: description.trim(),
        category,
      })
    );
    setTitle('');
    setDescription('');
    setCategory('daily');
  };

  const startEdit = s => {
    setEditingId(s.id);
    setEditTitle(s.title);
    setEditDescription(s.description || '');
    setEditCategory(s.category || 'daily');
  };

  const saveEdit = e => {
    e.preventDefault();
    if (!editTitle.trim()) return;
    dispatch(
      updateService({
        id: editingId,
        title: editTitle.trim(),
        description: editDescription.trim(),
        category: editCategory,
      })
    );
    setEditingId(null);
  };

  const removeService = s => {
    if (window.confirm(`Удалить услугу «${s.title}»?`)) {
      dispatch(deleteService(s.id));
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Управление услугами</h1>
      <p className="page-subtitle">
        Добавляйте шаблоны услуг — они появятся на Главной для всех пользователей
      </p>

      <form className="service-add-form" onSubmit={add}>
        <div className="service-add-row">
          <input
            className="input"
            placeholder="Название услуги"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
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
        </div>

        <textarea
          className="input service-desc-box"
          placeholder="Описание услуги"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      </form>

      <div className="admin-list">
        {services.map(s => (
          <article key={s.id} className="glow admin-card">
            <div className="glow-inner">
              {editingId === s.id ? (
                <form className="service-add-form" onSubmit={saveEdit}>
                  <div className="service-add-row">
                    <input
                      className="input"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      placeholder="Название услуги"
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
                    <div className="edit-row-buttons">
                      <button className="btn-gradient" type="submit">
                        Сохранить
                      </button>
                      <button
                        className="btn-ghost"
                        type="button"
                        onClick={() => setEditingId(null)}
                      >
                        Отмена
                      </button>
                    </div>
                  </div>

                  <textarea
                    className="input service-desc-box"
                    value={editDescription}
                    onChange={e => setEditDescription(e.target.value)}
                    placeholder="Описание услуги"
                  />
                </form>
              ) : (
                <>
                  <div className="admin-info">
                    <h3>
                      {s.title}{' '}
                      <span className="tag">{labelFor(s.category)}</span>
                    </h3>
                    <p>{s.description}</p>
                  </div>

                  <div className="admin-actions">
                    <button
                      className="btn-ghost btn-small"
                      onClick={() => startEdit(s)}
                    >
                      Редактировать
                    </button>
                    <button
                      className="btn-danger btn-small"
                      onClick={() => removeService(s)}
                    >
                      Удалить
                    </button>
                  </div>
                </>
              )}
            </div>
          </article>
        ))}

        {services.length === 0 && (
          <p className="muted">Услуг пока нет. Добавьте первую через форму выше.</p>
        )}
      </div>

      <div style={{ marginTop: 24 }}>
        <NavLink to="/" className="btn-ghost">
          На главную
        </NavLink>
      </div>
    </div>
  );
}