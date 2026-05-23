import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  Upload, 
  User, 
  ShieldCheck, 
  LogOut, 
  Menu, 
  X,
  Sun,
  Moon,
  Library
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { userData, logout, isAdmin } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { title: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { title: 'Browse', path: '/browse', icon: Search },
    { title: 'Upload', path: '/upload', icon: Upload },
    { title: 'Profile', path: '/profile', icon: User },
  ];

  if (isAdmin) {
    menuItems.push({ title: 'Admin', path: '/admin', icon: ShieldCheck });
  }

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to logout', error);
    }
  };

  const NavItem = ({ item, onClick }) => {
    const isActive = location.pathname === item.path;
    return (
      <Link
        to={item.path}
        onClick={onClick}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
          isActive 
            ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
        }`}
      >
        <item.icon size={22} />
        <span className="font-medium">{item.title}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 h-screen sticky top-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 backdrop-blur-xl">
        <div className="p-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="p-2 bg-primary-600 rounded-lg shadow-lg shadow-primary-500/30">
              <Library className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight dark:text-white">StudyShare</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => (
            <NavItem key={item.path} item={item} />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <button 
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-all"
          >
            {darkMode ? <Sun size={22} /> : <Moon size={22} />}
            <span className="font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full mt-2 flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50/50 dark:hover:bg-red-500/10 transition-all"
          >
            <LogOut size={22} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 h-16 glass-nav flex items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <Library className="text-primary-600" size={24} />
          <span className="text-lg font-bold dark:text-white">StudyShare</span>
        </Link>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-white dark:bg-slate-900 z-50 lg:hidden flex flex-col"
            >
              <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                <Link to="/" className="flex items-center gap-2">
                  <Library className="text-primary-600" size={24} />
                  <span className="text-xl font-bold dark:text-white">StudyShare</span>
                </Link>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2">
                  <X size={24} className="text-slate-500" />
                </button>
              </div>

              <nav className="flex-1 p-6 space-y-2">
                {menuItems.map((item) => (
                  <NavItem key={item.path} item={item} onClick={() => setIsSidebarOpen(false)} />
                ))}
              </nav>

              <div className="p-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <button 
                  onClick={toggleTheme}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {darkMode ? <Sun size={22} /> : <Moon size={22} />}
                  <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <LogOut size={22} />
                  <span>Logout</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full pt-16 lg:pt-0">
        <header className="hidden lg:flex h-20 items-center justify-between px-10 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-30">
          <div>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              {menuItems.find(item => item.path === location.pathname)?.title || 'Welcome'}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-none">{userData?.name || 'User'}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{userData?.email}</p>
            </div>
            <Link to="/profile">
              <img 
                src={userData?.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop"} 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-primary-500 object-cover hover:scale-105 transition-transform"
              />
            </Link>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
