import type { CSSProperties } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const NAV_LINKS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/calendar', label: 'Calendar', end: false },
  { to: '/charts', label: 'Charts', end: false },
  { to: '/settings', label: 'Settings', end: false },
];

const navStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  width: 200,
  minHeight: '100vh',
  padding: '16px 0',
  borderRight: '1px solid var(--border, #e0e0e0)',
  background: 'var(--surface, #fff)',
};

const linkStyle = ({ isActive }: { isActive: boolean }): CSSProperties => ({
  display: 'block',
  padding: '10px 20px',
  textDecoration: 'none',
  color: isActive ? 'var(--primary, #e91e8c)' : 'var(--text, #333)',
  fontWeight: isActive ? 600 : 400,
  background: isActive ? 'var(--primary-light, #fce4ec)' : 'transparent',
});

export default function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <nav aria-label="Main navigation" style={navStyle}>
        <div style={{ padding: '0 20px 16px', borderBottom: '1px solid var(--border, #e0e0e0)', marginBottom: 8 }}>
          <strong>Women Health Tracker</strong>
        </div>

        {NAV_LINKS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} style={linkStyle}>
            {label}
          </NavLink>
        ))}

        <div style={{ marginTop: 'auto', padding: '16px 20px', borderTop: '1px solid var(--border, #e0e0e0)' }}>
          {user && (
            <p style={{ fontSize: '0.875rem', marginBottom: 8, wordBreak: 'break-all' }}>
              {user.email}
            </p>
          )}
          <button
            type="button"
            onClick={logout}
            style={{ width: '100%', padding: '6px 0', cursor: 'pointer' }}
          >
            Log Out
          </button>
        </div>
      </nav>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </div>
    </div>
  );
}
