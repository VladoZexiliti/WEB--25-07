import { NavLink, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';

export default function Layout() {
  const user = useSelector(selectCurrentUser);
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="logo">
          ⏱ TimeManager
        </NavLink>

        <nav>
          {user?.role === 'admin' && (
            <NavLink to="/admin/users" className={linkClass}>
              Пользователи
            </NavLink>
          )}

          <NavLink to="/" className={linkClass}>
            Главная
          </NavLink>

          {user && (
            <NavLink to="/my-tasks" className={linkClass}>
              Мои задачи
            </NavLink>
          )}

          {!user && (
            <NavLink to="/login" className={linkClass}>
              Вход
            </NavLink>
          )}

          {user && (
            <NavLink to="/profile" className="user-chip status-chip">
              {user.name} · {user.role === 'admin' ? 'админ' : 'пользователь'}
            </NavLink>
          )}
        </nav>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      {user && (
        <footer className="bottombar">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
            🏠
          </NavLink>
          <NavLink to="/my-tasks" className={({ isActive }) => (isActive ? 'active' : '')}>
            ✅
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>
            👤
          </NavLink>
        </footer>
      )}
    </div>
  );
}