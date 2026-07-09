import { Navigate } from 'react-router-dom';
import { useAdmin } from '../hooks/useAdmin';
import AdminLayout from './AdminLayout';
import AdminLogin from './AdminLogin';

export default function AdminRoute({ children }) {
  const { isAuthenticated, loading } = useAdmin();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-primary)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading Admin Panel...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return <AdminLayout>{children}</AdminLayout>;
}
