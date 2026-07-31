import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  Bell,
  Search,
  Sun,
  Moon,
  Shield,
  Check,
  X,
  FileText,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';
import { UserRole } from '../../types';

interface TopbarProps {
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Topbar: React.FC<TopbarProps> = ({ collapsed, setCollapsed, setActiveTab }) => {
  const { user, updateRole } = useAuth();
  const { theme, setTheme } = useTheme();
  const { notifications, unreadCount, markAllAsRead } = useNotifications();

  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scrollParent = headerRef.current?.parentElement;
    if (!scrollParent) return;

    const handleScroll = () => {
      setIsScrolled(scrollParent.scrollTop > 10);
    };

    scrollParent.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      scrollParent.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const roles: UserRole[] = ['Executive', 'Senior Analyst', 'Admin'];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (searchQuery.toLowerCase().includes('predic')) setActiveTab('predictions');
    else if (searchQuery.toLowerCase().includes('shap') || searchQuery.toLowerCase().includes('lime')) setActiveTab('xai');
    else if (searchQuery.toLowerCase().includes('report')) setActiveTab('reports');
    else if (searchQuery.toLowerCase().includes('upload')) setActiveTab('upload');
    else setActiveTab('analytics');
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 flex-shrink-0 h-16 border-b transition-all duration-200 px-4 sm:px-6 flex items-center justify-between backdrop-blur-md ${
        isScrolled
          ? 'border-slate-800 bg-slate-900/95 shadow-lg'
          : 'border-slate-800/80 bg-slate-900/80 shadow-none'
      }`}
    >
      {/* Left side: Toggle & Global Search */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button
          id="topbar-toggle-sidebar-btn"
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md hidden sm:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="topbar-global-search-input"
            type="text"
            placeholder="Search KPIs, SHAP models, reports, or ask AI..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800/50 text-slate-100 placeholder-slate-400 text-xs rounded-xl pl-9 pr-4 py-2 border border-slate-700/60 focus:outline-none focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/80 transition-all"
          />
        </form>
      </div>

      {/* Right side: Actions, Role Selector, Notifications, Profile */}
      <div className="flex items-center gap-3">
        {/* Ask AI Assistant Shortcut */}
        <button
          id="topbar-ask-ai-btn"
          onClick={() => setActiveTab('assistant')}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-blue-600/20 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask Aura AI</span>
        </button>

        {/* Role Switcher */}
        <div className="relative">
          <button
            id="topbar-role-switcher-btn"
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline font-medium">{user?.role}</span>
          </button>

          {showRoleDropdown && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-800 border border-slate-700 shadow-2xl py-1 z-50">
              <div className="px-3 py-2 border-b border-slate-700/60">
                <p className="text-[10px] uppercase font-bold text-slate-400">Switch Role View</p>
              </div>
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    updateRole(r);
                    setShowRoleDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-700/50 transition-colors ${
                    user?.role === r ? 'text-blue-400 font-semibold' : 'text-slate-300'
                  }`}
                >
                  <span>{r}</span>
                  {user?.role === r && <Check className="w-3.5 h-3.5 text-blue-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Switcher */}
        <button
          id="topbar-theme-toggle-btn"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            id="topbar-notifications-btn"
            onClick={() => setShowNotifPopover(!showNotifPopover)}
            className="relative p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-slate-900">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifPopover && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl p-4 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="bg-red-500/20 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-500/30">
                      {unreadCount} New
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={markAllAsRead}
                    className="text-[11px] text-blue-400 hover:underline font-medium"
                  >
                    Mark read
                  </button>
                  <button
                    onClick={() => setShowNotifPopover(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="py-2 space-y-2.5 max-h-80 overflow-y-auto custom-scrollbar">
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-6">No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        n.read
                          ? 'bg-slate-800/30 border-slate-800/60 opacity-70'
                          : 'bg-slate-800/80 border-slate-700 shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-xs text-white">{n.title}</span>
                        <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-snug">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <button
          id="topbar-profile-btn"
          onClick={() => setActiveTab('profile')}
          className="flex items-center gap-2 pl-2"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5">
            <img
              src={user?.avatar}
              alt="Avatar"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </button>
      </div>
    </header>
  );
};
