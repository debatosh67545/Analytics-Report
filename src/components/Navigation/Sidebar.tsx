import React from 'react';
import {
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  BrainCircuit,
  Lightbulb,
  CheckSquare,
  FileSpreadsheet,
  Upload,
  MessageSquare,
  User,
  Settings,
  HelpCircle,
  Activity,
  Zap,
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, collapsed }) => {
  const { isStreaming, toggleStreaming } = useDashboard();

  const navItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard, badge: 'Live' },
    { id: 'analytics', label: 'Analytics Explorer', icon: BarChart3 },
    { id: 'predictions', label: 'Predictive Modeling', icon: TrendingUp },
    { id: 'xai', label: 'Explainable AI (XAI)', icon: BrainCircuit, badge: 'SHAP' },
    { id: 'insights', label: 'Business Insights', icon: Lightbulb },
    { id: 'recommendations', label: 'Action Matrix', icon: CheckSquare },
    { id: 'assistant', label: 'AI BI Assistant', icon: MessageSquare, badge: 'Gemini' },
    { id: 'upload', label: 'Upload Dataset', icon: Upload },
    { id: 'reports', label: 'Reports & PDF', icon: FileSpreadsheet },
  ];

  const secondaryItems = [
    { id: 'profile', label: 'User Profile', icon: User },
    { id: 'settings', label: 'System Settings', icon: Settings },
    { id: 'help', label: 'Help & Docs', icon: HelpCircle },
  ];

  return (
    <aside
      id="main-sidebar"
      className={`fixed left-0 top-0 bottom-0 z-30 transition-all duration-300 border-r border-slate-800/80 bg-slate-900/95 backdrop-blur-xl flex flex-col justify-between ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div>
        {/* Brand Header */}
        <div className="h-16 flex items-center px-4 border-b border-slate-800/80 gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/25 shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="font-bold text-base text-white tracking-wide truncate">AuraBI AI</h1>
              <p className="text-[11px] text-cyan-400 font-medium tracking-wider uppercase">Explainable Analytics</p>
            </div>
          )}
        </div>

        {/* Live Streaming Indicator Toggle */}
        <div className="p-3 border-b border-slate-800/50">
          <button
            id="toggle-realtime-feed-btn"
            onClick={toggleStreaming}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              isStreaming
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-sm shadow-emerald-500/10'
                : 'bg-slate-800/50 text-slate-400 hover:text-slate-200 border border-slate-700/50'
            }`}
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              {isStreaming && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isStreaming ? 'bg-emerald-500' : 'bg-slate-500'}`}></span>
            </span>
            {!collapsed && (
              <span className="truncate flex-1 text-left">
                {isStreaming ? 'Real-Time Feed Active' : 'Enable Live Feed'}
              </span>
            )}
            {!collapsed && isStreaming && <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />}
          </button>
        </div>

        {/* Navigation Section */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-220px)] custom-scrollbar">
          {!collapsed && <p className="px-3 text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Main Modules</p>}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-item-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600/20 text-white border border-blue-500/40 shadow-lg shadow-blue-600/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
                title={item.label}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                {!collapsed && <span className="truncate flex-1 text-left">{item.label}</span>}
                {!collapsed && item.badge && (
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      item.badge === 'Gemini'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        : item.badge === 'SHAP'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-4 border-t border-slate-800/80 my-2">
            {!collapsed && <p className="px-3 text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Account & System</p>}
            {secondaryItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`sidebar-item-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600/20 text-white border border-blue-500/40'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                  title={item.label}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                  {!collapsed && <span className="truncate flex-1 text-left">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* User Mini Profile */}
      {!collapsed && (
        <div className="p-3 border-t border-slate-800/80 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-blue-500/30">
              DS
            </div>
            <div className="overflow-hidden text-left flex-1">
              <p className="text-xs font-semibold text-white truncate">Debatosh Sahoo</p>
              <p className="text-[10px] text-slate-400 truncate">Executive Analyst</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
