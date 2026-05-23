import React from 'react';
import { useUIStore } from '../../store/index.js';
import { useAuthStore } from '../../store/index.js';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Settings, BarChart3, ShoppingCart, Package, Users, TrendingUp } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { label: 'Dashboard', icon: BarChart3, href: '/dashboard', roles: ['admin', 'manager', 'staff'] },
    { label: 'Products', icon: Package, href: '/products', roles: ['admin', 'manager', 'staff'] },
    { label: 'Sales', icon: ShoppingCart, href: '/sales', roles: ['admin', 'manager', 'staff'] },
    { label: 'Purchases', icon: TrendingUp, href: '/purchases', roles: ['admin', 'manager'] },
    { label: 'Suppliers', icon: Users, href: '/suppliers', roles: ['admin', 'manager'] },
    { label: 'Users', icon: Users, href: '/users', roles: ['admin'] },
    { label: 'Reports', icon: BarChart3, href: '/reports', roles: ['admin', 'manager'] },
  ];

  const visibleItems = menuItems.filter((item) => item.roles.includes(user?.role || ''));

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:relative left-0 top-0 h-screen z-40 ${
          sidebarOpen ? 'w-64 animate-slide-in-right' : 'w-20'
        } bg-gray-900 text-white transition-all duration-300 flex flex-col min-h-screen`}
      >
        <div className="p-3 sm:p-4 flex items-center justify-between border-b border-gray-700">
          {sidebarOpen && (
            <h1 className="text-lg sm:text-xl font-bold truncate">Inventory</h1>
          )}
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-800 rounded transition-colors flex-shrink-0"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-2 sm:p-4 space-y-1 sm:space-y-2 overflow-y-auto">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => {
                  if (window.innerWidth < 768) toggleSidebar();
                }}
                className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-800 transition-colors text-xs sm:text-sm"
                title={item.label}
              >
                <Icon size={18} className="flex-shrink-0" />
                {sidebarOpen && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-gray-700 p-2 sm:p-4 space-y-1 sm:space-y-2">
          <Link
            to="/settings"
            className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-800 transition-colors text-xs sm:text-sm"
            title="Settings"
          >
            <Settings size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="truncate">Settings</span>}
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-800 transition-colors text-red-400 text-xs sm:text-sm"
          >
            <LogOut size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="truncate">Logout</span>}
          </button>
        </div>
      </div>
    </>
  );
};

export const Navbar: React.FC = () => {
  const { user } = useAuthStore();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-3 sm:px-4 md:px-6 py-3 sm:py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 md:hidden">
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
        >
          <Menu size={20} />
        </button>
      </div>
      
      <h2 className="text-sm sm:text-lg md:text-xl font-semibold truncate">
        Welcome, {user?.fullName?.split(' ')[0] || 'User'}!
      </h2>
      
      <div className="flex items-center gap-2 sm:gap-4 ml-auto">
        <div className="text-right hidden sm:block">
          <p className="text-xs sm:text-sm font-medium truncate">{user?.fullName}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role}</p>
        </div>
      </div>
    </nav>
  );
};
