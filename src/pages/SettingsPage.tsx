import React, { useState } from 'react';
import { Settings, Sliders, Bell, Cpu, Save } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

export const SettingsPage: React.FC = () => {
  const { addToast } = useNotifications();
  const [modelType, setModelType] = useState('XGBoost v4.1');
  const [confidenceThreshold, setConfidenceThreshold] = useState(90);

  const handleSave = () => {
    addToast('Settings Saved', 'Platform engine parameters updated.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6">
        <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-400" /> System Settings & Model Configuration
        </h2>
        <p className="text-xs text-slate-400 mt-1">Configure default forecasting algorithms, confidence thresholds, and notification alerts.</p>
      </div>

      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-6">
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-purple-400" /> Default Machine Learning Model
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {['XGBoost v4.1', 'LightGBM Ensemble', 'Random Forest Regressor'].map((m) => (
              <button
                key={m}
                onClick={() => setModelType(m)}
                className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all ${
                  modelType === m
                    ? 'bg-purple-600/20 border-purple-500 text-white'
                    : 'bg-slate-800/40 border-slate-800 text-slate-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-300">Minimum Model Confidence Alert Threshold</span>
            <span className="font-extrabold text-cyan-400">{confidenceThreshold}%</span>
          </div>
          <input
            type="range"
            min={70}
            max={99}
            value={confidenceThreshold}
            onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
          >
            <Save className="w-4 h-4" /> Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
