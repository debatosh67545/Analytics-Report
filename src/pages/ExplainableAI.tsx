import React, { useState } from 'react';
import {
  BrainCircuit,
  Layers,
  Sparkles,
  ShieldCheck,
  GitCommit,
  Info,
  HelpCircle,
} from 'lucide-react';
import { SHAPChart } from '../components/Explainability/SHAPChart';
import { LIMEChart } from '../components/Explainability/LIMEChart';
import { FeatureImportance } from '../components/Explainability/FeatureImportance';
import { DecisionTree } from '../components/Explainability/DecisionTree';
import { ModelExplanation } from '../components/Explainability/ModelExplanation';
import { SHAP_FEATURES, LIME_FACTORS } from '../data/mockData';
import { GlassCard } from '../components/Cards/GlassCard';

export const ExplainableAI: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'shap' | 'lime' | 'tree' | 'importance'>('shap');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900/60 via-slate-900 to-indigo-950 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 px-3 py-0.5 rounded-full flex items-center gap-1">
              <BrainCircuit className="w-3.5 h-3.5" /> SHAP & LIME Engine
            </span>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-3 py-0.5 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Model Audited
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-2">
            Explainable AI (XAI) Model Auditing
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Deconstruct complex black-box Machine Learning predictions into transparent, board-ready business explanations.
          </p>
        </div>

        {/* XAI Navigation Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          {[
            { id: 'shap', label: 'SHAP Waterfall' },
            { id: 'lime', label: 'LIME Local' },
            { id: 'importance', label: 'Feature Importance' },
            { id: 'tree', label: 'Decision Tree' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Plain-English Audit Narrative */}
      <ModelExplanation />

      {/* Main XAI Interactive Visualizer */}
      <GlassCard title={`Model Interpretation: ${activeTab.toUpperCase()}`}>
        {activeTab === 'shap' && <SHAPChart features={SHAP_FEATURES} />}
        {activeTab === 'lime' && <LIMEChart factors={LIME_FACTORS} />}
        {activeTab === 'importance' && <FeatureImportance />}
        {activeTab === 'tree' && <DecisionTree />}
      </GlassCard>
    </div>
  );
};
