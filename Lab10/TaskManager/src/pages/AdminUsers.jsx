import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCurrentUser,
  deleteUser,
  updateUser,
} from '../features/auth/authSlice';

export default function AdminUsers() {
  const users = useSelector(s => s.auth.users);
  const currentUser = useSelector(selectCurrentUser);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editRole, setEditRole] = useState('user');

  const startEdit = u => {
    setEditingId(u.id);
    setEditName(u.name);
    setEditEmail(u.email);
    setEditRole(u.role);
  };

  const saveEdit = e => {
    e.preventDefault();
    const emailLower = editEmail.trim().toLowerCase();
    if (!emailLower || !editName.trim()) {
      alert('Заполните имя и email');
      return;
    }

    const conflict = users.find(
      u => u.id !== editingId && u.email.toLowerCase() === emailLower
    );
    if (conflict) {
      alert('Такой email уже используется');
      return;
    }

    const admins = users.filter(x => x.role === 'admin');
    const target = users.find(x => x.id === editingId);
    if (
      target?.role === 'admin' &&
      editRole !== 'admin' &&
      admins.length <= 1
    ) {
      alert('Нельзя снять роль администратора с последнего админа');
      return;
    }

    dispatch(
      updateUser({
        id: editingId,
        name: editName.trim(),
        email: emailLower,
        role: editRole,
      })
    );
    setEditingId(null);
  };

  const removeUser = u => {
    if (u.id === currentUser.id) {
      alert('Нельзя удалить самого себя');
      return;
    }
    if (u.role === 'admin' && users.filter(x => x.role === 'admin').length <= 1) {
      alert('Нельзя удалить последнего администратора');
      return;
    }
    if (window.confirm(`Удалить пользователя ${u.email}?`)) {
      dispatch(deleteUser(u.id));
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Пользователи</h1>
      <p className="page-subtitle">
        Администратор может редактировать данные и роли пользователей
      </p>

      <div className="admin-list">
        {users.map(u => (
          <article key={u.id} className="glow admin-card">
            <div className="glow-inner">
              {editingId === u.id ? (
                <form className="user-edit-row" onSubmit={saveEdit}>
                  <input
                    className="input"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    placeholder="Имя"
                  />
                  <input
                    className="input"
                    value={editEmail}
                    onChange={e => setEditEmail(e.target.value)}
                    placeholder="Email"
                  />
                  <select
                    className="input"
                    value={editRole}
                    onChange={e => setEditRole(e.target.value)}
                  >
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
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
                </form>
              ) : (
                <>
                  <div className="admin-info">
                    <h3>
                      {u.name}{' '}
                      <span className={`role-badge${u.role === 'admin' ? ' admin' : ''}`}>
                        {u.role}
                      </span>
                    </h3>
                    <p>{u.email}</p>
                  </div>

                  <div className="admin-actions">
                    <button
                      className="btn-ghost btn-small"
                      onClick={() => startEdit(u)}
                    >
                      Редактировать
                    </button>
                    <button
                      className="btn-danger btn-small"
                      onClick={() => removeUser(u)}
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