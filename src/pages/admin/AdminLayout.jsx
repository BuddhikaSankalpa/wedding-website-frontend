import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Heart, LayoutDashboard, Users, Plus, BarChart3,
  LogOut, Menu, X, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/vendors', label: 'Manage Vendors', icon: Users },
  { to: '/admin/vendors/new', label: 'Add Vendor', icon: Plus },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 fill-current" style={{ color: 'var(--color-gold)' }} />
          <span className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-serif)' }}>
            Ceylon<span style={{ color: 'var(--color-gold)' }}>Weddings</span>
          </span>
        </div>
        <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>Admin Dashboard</p>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'text-white'
                  : 'hover:bg-white/5'
              }`
            }
            style={({ isActive }) => ({
              background: isActive ? 'rgba(201,168,76,0.2)' : 'transparent',
              color: isActive ? 'var(--color-gold-light)' : 'rgba(255,255,255,0.6)',
              borderLeft: isActive ? '3px solid var(--color-gold)' : '3px solid transparent',
            })}
          >
            <Icon className="w-4.5 h-4.5" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User / Logout */}
      <div className="px-3 py-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="px-4 py-3 rounded-xl mb-2" style={{ background: 'rgba(255,255,255,0.05)' }}>
          <p className="text-xs mb-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>Signed in as</p>
          <p className="text-sm font-medium text-white capitalize">{admin?.username}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-red-500/10"
          style={{ color: 'rgba(255,100,100,0.8)' }}
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--color-cream)' }}>
      {/* Desktop Sidebar */}
      <aside className="admin-sidebar hidden lg:flex flex-col w-64 fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="admin-sidebar relative w-64 flex flex-col z-50">
            <SidebarContent />
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white border-b px-6 py-4 flex items-center justify-between"
                style={{ borderColor: 'var(--color-parchment)' }}>
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                 style={{ background: 'var(--color-gold)' }}>
              {admin?.username?.[0]?.toUpperCase()}
            </div>
            <span className="text-sm font-medium capitalize hidden sm:block" style={{ color: 'var(--color-text-primary)' }}>
              {admin?.username}
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
