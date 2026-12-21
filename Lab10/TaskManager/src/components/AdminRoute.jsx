import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { selectCurrentUser } from '../features/auth/authSlice';

export default function AdminRoute() {
  const user = useSelector(selectCurrentUser);
  return user?.role === 'admin' ? <Outlet /> : <Navigate to="/" replace />;
}