import React from 'react';
import { User, Shield, Key, Mail, Building, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 p-1">
          <img src={user?.avatar} alt="User Avatar" className="w-full h-full rounded-full object-cover" />
        </div>
        <div className="text-center sm:text-left space-y-1">
          <h2 className="text-xl font-extrabold text-white">{user?.name}</h2>
          <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1">
            <Mail className="w-3.5 h-3.5" /> {user?.email}
          </p>
          <div className="flex items-center justify-center sm:justify-start gap-2 pt-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-600/20 text-blue-300 border border-blue-500/30">
              Role: {user?.role}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {user?.department}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-400" /> Account Permissions
          </h3>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40">
              <span className="text-slate-300">Predictive Model Execution</span>
              <span className="font-bold text-emerald-400">Granted</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40">
              <span className="text-slate-300">SHAP / LIME Model Auditing</span>
              <span className="font-bold text-emerald-400">Granted</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40">
              <span className="text-slate-300">Dataset Upload & Activation</span>
              <span className="font-bold text-emerald-400">Granted</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Key className="w-4 h-4 text-purple-400" /> Security Settings
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40">
              <span className="text-slate-300">Two-Factor Authentication (2FA)</span>
              <span className="font-bold text-emerald-400">Enabled</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40">
              <span className="text-slate-300">API Gateway Key Secret</span>
              <span className="font-mono text-slate-400">••••••••sk-928a</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
