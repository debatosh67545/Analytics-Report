import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider, useNotifications } from './context/NotificationContext';
import { DashboardProvider } from './context/DashboardContext';
import { Sidebar } from './components/Navigation/Sidebar';
import { Topbar } from './components/Navigation/Topbar';
import { Footer } from './components/Navigation/Footer';

// Pages
import { Dashboard } from './pages/Dashboard';
import { Analytics } from './pages/Analytics';
import { Predictions } from './pages/Predictions';
import { ExplainableAI } from './pages/ExplainableAI';
import { BusinessInsights } from './pages/BusinessInsights';
import { Recommendations } from './pages/Recommendations';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { UploadDatasetPage } from './pages/UploadDatasetPage';
import { ReportsPage } from './pages/ReportsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { HelpPage } from './pages/HelpPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

// Toast Notification Container Component
const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useNotifications();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-3 max-w-sm w-full">
      {toasts.map((toast) => {
        let icon = <Info className="w-4 h-4 text-cyan-400" />;
        let borderClass = 'border-cyan-500/30 bg-slate-900/95';

        if (toast.type === 'success') {
          icon = <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
          borderClass = 'border-emerald-500/30 bg-slate-900/95';
        } else if (toast.type === 'danger') {
          icon = <AlertTriangle className="w-4 h-4 text-rose-400" />;
          borderClass = 'border-rose-500/30 bg-slate-900/95';
        }

        return (
          <div
            key={toast.id}
            className={`p-4 rounded-xl border shadow-2xl backdrop-blur-md flex items-start gap-3 justify-between ${borderClass} animate-in fade-in slide-in-from-bottom-2 duration-300`}
          >
            <div className="flex items-start gap-2.5">
              <div className="shrink-0 mt-0.5">{icon}</div>
              <div>
                <p className="font-bold text-xs text-white">{toast.title}</p>
                <p className="text-xs text-slate-300 mt-0.5 leading-snug">{toast.message}</p>
              </div>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

// Main Layout Inner Component
const MainAppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'analytics':
        return <Analytics />;
      case 'predictions':
        return <Predictions />;
      case 'xai':
        return <ExplainableAI />;
      case 'insights':
        return <BusinessInsights />;
      case 'recommendations':
        return <Recommendations />;
      case 'assistant':
        return <AIAssistantPage />;
      case 'upload':
        return <UploadDatasetPage />;
      case 'reports':
        return <ReportsPage />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage />;
      case 'help':
        return <HelpPage />;
      default:
        return <NotFoundPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Main Content Workspace */}
        <div className={`flex-1 flex flex-col min-w-0 overflow-y-auto custom-scrollbar transition-all duration-300 ${collapsed ? 'ml-20' : 'ml-64'}`}>
          <Topbar
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {renderActivePage()}
          </main>

          <Footer />
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <DashboardProvider>
            <MainAppLayout />
          </DashboardProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
