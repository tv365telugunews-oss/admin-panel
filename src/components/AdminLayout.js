import { NavLink, Outlet } from 'react-router-dom';
import { useAdminData } from '../context/AdminDataContext';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/orders', label: 'Orders' },
  { to: '/products', label: 'Products' },
  { to: '/inventory', label: 'Inventory' },
  { to: '/customers', label: 'Customers' },
];

export default function AdminLayout() {
  const { apiMode, apiError } = useAdminData();
  const dateLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main className="app-shell">
      <section className="workspace-panel">
        <aside className="sidebar-card">
          <div>
            <p className="eyebrow">Kutumba Mitra</p>
            <h1 className="sidebar-title">Admin control room</h1>
            <p className="sidebar-text">
              Routed admin workspace with shared store data and reusable page blocks.
            </p>
          </div>

          <nav className="sidebar-nav" aria-label="Admin views">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `nav-button ${isActive ? 'nav-button-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-meta">
            <span className="status-label">Live status</span>
            <strong>Store active</strong>
            <p>{dateLabel}</p>
            <p>
              Data source:{' '}
              {apiMode === 'live'
                ? 'API connected'
                : apiMode === 'connecting'
                  ? 'Connecting to API'
                  : 'Mock fallback'}
            </p>
            {apiError ? <p className="api-error">Last sync issue: {apiError}</p> : null}
          </div>
        </aside>

        <section className="main-panel">
          <Outlet />
        </section>
      </section>
    </main>
  );
}
