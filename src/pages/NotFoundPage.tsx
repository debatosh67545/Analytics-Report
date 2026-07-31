import React from 'react';
import { AlertTriangle, Home } from 'lucide-react';

interface NotFoundPageProps {
  setActiveTab: (tab: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ setActiveTab }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-extrabold text-white">404 - Page Not Found</h2>
      <p className="text-xs text-slate-400 max-w-sm">The view you are looking for does not exist or has been moved.</p>
      <button
        onClick={() => setActiveTab('dashboard')}
        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
      >
        <Home className="w-4 h-4" /> Return to Dashboard
      </button>
    </div>
  );
};
