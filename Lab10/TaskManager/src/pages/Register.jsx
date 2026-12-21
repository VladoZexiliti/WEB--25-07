import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register } from '../features/auth/authSlice';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const dispatch = useDispatch();
  const nav = useNavigate();
  const users = useSelector(s => s.auth.users);

  const submit = e => {
    e.preventDefault();
    if (users.some(u => u.email === email)) return alert('Email занят');
    dispatch(register({ email, password, name }));
    nav('/my-tasks');
  };

  return (
    <form className="page form" onSubmit={submit}>
      <h1>Регистрация</h1>
      <input placeholder="Имя" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Пароль" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button>Создать аккаунт</button>
    </form>
  );
}