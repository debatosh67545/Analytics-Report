import React, { useState } from 'react';
import {
  Lightbulb,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { SWOT_ITEMS } from '../data/mockData';
import { fetchGeminiInsights } from '../services/geminiService';
import { useDashboard } from '../context/DashboardContext';

export const BusinessInsights: React.FC = () => {
  const { kpis } = useDashboard();
  const [swotList, setSwotList] = useState(SWOT_ITEMS);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSummary, setAiSummary] = useState(
    'AuraBI Diagnostic: High enterprise cloud renewal rates (94.2%) and compressed 18-day sales cycles provide strong growth momentum. Immediate focus required on mitigating mid-market discounting (18%) and customer onboarding latency.'
  );

  const handleGenerateFreshInsights = async () => {
    setIsGenerating(true);
    try {
      const insightObj = await fetchGeminiInsights('Strategic Business Diagnostic', { kpis });
      if (insightObj.summary) {
        setAiSummary(insightObj.summary);
      }
    } catch (err) {
      console.error('Failed to generate AI insights:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'strength':
        return { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', label: 'Strengths' };
      case 'weakness':
        return { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', label: 'Weaknesses' };
      case 'opportunity':
        return { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400', label: 'Opportunities' };
      case 'threat':
        return { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', label: 'Threats' };
      default:
        return { bg: 'bg-slate-800', border: 'border-slate-700', text: 'text-slate-300', label: 'Item' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-amber-400" /> Strategic Business Insights & SWOT
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Automated intelligence synthesis highlighting competitive advantages, market threats, and growth levers.
          </p>
        </div>

        <button
          onClick={handleGenerateFreshInsights}
          disabled={isGenerating}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2 shrink-0 disabled:opacity-50"
        >
          {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          <span>{isGenerating ? 'Analyzing Metrics...' : 'Generate Fresh Diagnostic'}</span>
        </button>
      </div>

      {/* AI Summary Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-800/60 p-5 flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-sm text-white mb-1">AI Executive Summary</h4>
          <p className="text-xs text-slate-300 leading-relaxed">{aiSummary}</p>
        </div>
      </div>

      {/* SWOT Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {['strength', 'weakness', 'opportunity', 'threat'].map((category) => {
          const config = getCategoryColor(category);
          const items = swotList.filter((s) => s.category === category);

          return (
            <div key={category} className={`rounded-2xl ${config.bg} border ${config.border} p-5 space-y-4`}>
              <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
                <h3 className={`font-bold text-sm uppercase tracking-wider ${config.text}`}>
                  {config.label}
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-900/80 text-slate-300 border border-slate-800">
                  {items.length} Factors
                </span>
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="bg-slate-900/90 border border-slate-800/80 p-3.5 rounded-xl text-left space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-xs text-white">{item.title}</p>
                      {item.metricHighlight && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                          {item.metricHighlight}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
