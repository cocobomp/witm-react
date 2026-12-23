import { Outlet } from 'react-router-dom';
import { AuthProvider } from '../../contexts/AuthContext';

/** Gives the admin pages, and them alone, the signed-in account. */
export default function AdminArea() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}
