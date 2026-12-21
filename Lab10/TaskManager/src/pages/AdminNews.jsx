import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { addNews, updateNews, deleteNews } from '../features/news/newsSlice';

export default function AdminNews() {
  const news = useSelector(s => s.news.items);
  const dispatch = useDispatch();

  const today = new Date().toLocaleDateString('ru-RU');

  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [date, setDate] = useState(today);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editText, setEditText] = useState('');
  const [editDate, setEditDate] = useState('');

  const add = e => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;
    dispatch(
      addNews({
        title: title.trim(),
        text: text.trim(),
        date: date.trim() || today,
      })
    );
    setTitle('');
    setText('');
    setDate(today);
  };

  const startEdit = item => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditText(item.text);
    setEditDate(item.date);
  };

  const saveEdit = e => {
    e.preventDefault();
    if (!editTitle.trim() || !editText.trim()) return;
    dispatch(
      updateNews({
        id: editingId,
        title: editTitle.trim(),
        text: editText.trim(),
        date: editDate.trim() || today,
      })
    );
    setEditingId(null);
  };

  const removeNews = item => {
    if (window.confirm(`Удалить пост «${item.title}»?`)) {
      dispatch(deleteNews(item.id));
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Добавить пост в ленту</h1>
      <p className="page-subtitle">
        Новый пост сразу появится на странице «Главная» в ленте
      </p>

      <form className="service-add-form" onSubmit={add}>
        <div className="service-add-row">
          <input
            className="input"
            placeholder="Заголовок поста"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <input
            className="input"
            placeholder="Дата (ДД.ММ.ГГГГ)"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
          <button className="btn-gradient" type="submit">
            Добавить
          </button>
        </div>

        <textarea
          className="input service-desc-box"
          placeholder="Текст поста"
          value={text}
          onChange={e => setText(e.target.value)}
        />
      </form>

      <div className="admin-list">
        {news.map(item => (
          <article key={item.id} className="glow admin-card">
            <div className="glow-inner">
              {editingId === item.id ? (
                <form className="service-add-form" onSubmit={saveEdit}>
                  <div className="service-add-row">
                    <input
                      className="input"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      placeholder="Заголовок поста"
                    />
                    <input
                      className="input"
                      value={editDate}
                      onChange={e => setEditDate(e.target.value)}
                      placeholder="Дата (ДД.ММ.ГГГГ)"
                    />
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
                    value={editText}
                    onChange={e => setEditText(e.target.value)}
                    placeholder="Текст поста"
                  />
                </form>
              ) : (
                <>
                  <div className="admin-info">
                    <h3>{item.title}</h3>
                    <p>{item.date} — {item.text}</p>
                  </div>
                  <div className="admin-actions">
                    <button
                      className="btn-ghost btn-small"
                      onClick={() => startEdit(item)}
                    >
                      Редактировать
                    </button>
                    <button
                      className="btn-danger btn-small"
                      onClick={() => removeNews(item)}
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

      <div style={{ marginTop: 24 }}>
        <NavLink to="/" className="btn-ghost">
          На главную
        </NavLink>
      </div>
    </div>
  );
}