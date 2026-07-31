import React from 'react';
import { ShieldCheck, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-900/60 py-4 px-6 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3 mt-auto">
      <div className="flex items-center gap-2">
        <Cpu className="w-4 h-4 text-cyan-400" />
        <span className="font-medium text-slate-300">AuraBI Explainable Analytics Engine v4.2</span>
        <span className="text-slate-600">|</span>
        <span>Powered by Gemini 3.6 & SHAP/LIME XAI</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1 text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" /> Security & Compliance Verified
        </span>
        <span className="text-slate-500">© 2026 Enterprise Decision Support</span>
      </div>
    </footer>
  );
};
