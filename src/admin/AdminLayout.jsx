import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAdmin } from '../hooks/useAdmin';
import { useTheme } from '../hooks/useTheme';
import {
  LayoutDashboard, Package, FileText, LogOut, Calculator,
  Sun, Moon, ChevronLeft, Menu, X, Plus, Home, ShoppingCart, Settings
} from 'lucide-react';

export default function AdminLayout({ children }) {
  const { logout } = useAdmin();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const navItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
    { path: '/admin/orders', icon: ShoppingCart, label: 'Orders & Sales' },
    { path: '/admin/products', icon: Package, label: 'Products' },
    { path: '/admin/products/new', icon: Plus, label: 'Add Product', indent: true },
    { path: '/admin/blogs', icon: FileText, label: 'Blog Posts' },
    { path: '/admin/blogs/new', icon: Plus, label: 'Add Post', indent: true },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)]">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[var(--bg-secondary)] border-r border-[var(--border-color)] transition-all duration-300 ease-in-out ${
        sidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full md:w-0 md:translate-x-0 overflow-hidden'
      }`}>
        {/* Logo */}
        <div className="p-5 border-b border-[var(--border-color)] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center shadow-md shadow-primary-500/20">
              <Calculator size={18} className="text-white" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-[17px] text-[var(--text-primary)] block">
                Admin
              </span>
              <span className="block text-[11px] text-[var(--text-tertiary)] -mt-1 font-medium tracking-wide">
                calcuto.pro
              </span>
            </div>
          </div>
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="w-7 h-7 rounded-lg flex items-center justify-center bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3">
          <div className="flex flex-col gap-1">
            {navItems.map(item => {
              const active = isActive(item.path, item.exact);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    if (isMobile) setSidebarOpen(false);
                  }}
                  className={`flex items-center gap-2.5 py-2.5 rounded-lg transition-all duration-200 ${
                    item.indent ? 'px-4 pl-10 text-[13px]' : 'px-3.5 text-sm'
                  } ${
                    active 
                      ? 'bg-primary-50 text-primary-600 font-semibold dark:bg-primary-500/10 dark:text-primary-500' 
                      : 'text-[var(--text-secondary)] font-medium hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <item.icon size={item.indent ? 14 : 18} className={active ? '' : 'opacity-70'} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-color)]">
            <Link
              to="/"
              target="_blank"
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium text-[var(--text-tertiary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Home size={18} className="opacity-70" />
              <span>View Live Site</span>
            </Link>
          </div>
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-[var(--border-color)] flex flex-col gap-2 shrink-0 bg-[var(--bg-secondary)]">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-[var(--text-secondary)] bg-[var(--bg-tertiary)] border border-[var(--border-color)] hover:border-[var(--text-tertiary)] transition-colors"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[13px] font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-400 dark:hover:bg-red-500/20 transition-colors"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${
        sidebarOpen && !isMobile ? 'ml-64' : 'ml-0'
      }`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border-color)] px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-tertiary)] transition-all"
          >
            {sidebarOpen && !isMobile ? <ChevronLeft size={18} /> : <Menu size={18} />}
          </button>

          <div className="flex-1">
            <span className="text-[13px] font-medium text-[var(--text-tertiary)] tracking-wide uppercase">
              Admin Panel
            </span>
          </div>

          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center text-white text-[13px] font-bold shadow-sm">
            A
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
