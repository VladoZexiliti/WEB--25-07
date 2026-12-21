import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  selectCurrentUser,
  updateProfile,
  logout,
} from '../features/auth/authSlice';

export default function Profile() {
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const [name, setName] = useState(user.name);
  const [password, setPassword] = useState(user.password);
  const [saved, setSaved] = useState(false);

  const save = e => {
    e.preventDefault();
    dispatch(updateProfile({ name: name.trim(), password }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    dispatch(logout());
    nav('/');
  };

  return (
    <div className="profile-page">
      <div className="profile-matrix-bg">
        <div className="profile-matrix-track">
          {Array.from({ length: 528 }).map((_, i) => (
            <button
              key={i}
              type="button"
              className="matrix-btn"
              tabIndex={-1}
              onClick={handleLogout}
            >
              выйти
            </button>
          ))}
        </div>
      </div>

      <div className="glow profile-card">
        <div className="glow-inner">
          <h1 className="page-title" style={{ textAlign: 'center', marginBottom: 14 }}>
            Профиль
          </h1>

          <div className="profile-row">
            <span>Email</span>
            <b>{user.email}</b>
          </div>
          <div className="profile-row">
            <span>Роль</span>
            <span className={`role-badge${user.role === 'admin' ? ' admin' : ''}`}>
              {user.role === 'admin' ? 'администратор' : 'пользователь'}
            </span>
          </div>

          <form className="form-stack" onSubmit={save}>
            <input
              className="input"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Имя"
            />
            <input
              className="input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Пароль"
            />
            <button className="btn-gradient" type="submit">
              Сохранить
            </button>
            {saved && <p className="muted" style={{ textAlign: 'center' }}>Сохранено</p>}
          </form>

          <div style={{ marginTop: 16 }}>
            <button
              type="button"
              className="btn-ghost"
              style={{ width: '100%' }}
              onClick={handleLogout}
            >
              Выйти из аккаунта
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}