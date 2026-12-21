import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../features/auth/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const nav = useNavigate();
  const users = useSelector(s => s.auth.users);

  const submit = e => {
    e.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) {
      setError('Заполните логин и пароль');
      return;
    }

    const existing = users.find(
      u => u.email.toLowerCase() === cleanEmail
    );

    if (existing) {
      if (existing.password !== password) {
        setError('Неверный пароль для существующего аккаунта');
        return;
      }
      dispatch(login({ email: existing.email, password: existing.password }));
      nav(existing.role === 'admin' ? '/admin/services' : '/my-tasks');
    } else {
      dispatch(
        register({
          email: cleanEmail,
          password,
          name: cleanEmail.split('@')[0] || 'Пользователь',
        })
      );
      nav('/my-tasks');
    }
  };

  return (
    <div className="login-wrap">
      <div className="glow login-header">
        <div className="glow-inner">
          <h1>Вход</h1>
          <p>Войдите или создайте аккаунт автоматически</p>
        </div>
      </div>

      <form className="login-form" onSubmit={submit}>
        <div className="input-wrap">
          <input
            className="input"
            placeholder="Email или логин"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div className="input-wrap">
          <input
            className="input"
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        {error && <div className="form-error">{error}</div>}

        <button className="btn-gradient" type="submit">
          Войти
        </button>

        <p className="login-hint">
          Демо-админ: <b>admin@test.ru</b> / <b>123456</b>
        </p>
      </form>
    </div>
  );
}