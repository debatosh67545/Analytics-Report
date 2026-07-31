import React from 'react';
import {
  Zap,
  TrendingUp,
  BrainCircuit,
  Upload,
  MessageSquare,
  FileSpreadsheet,
  Activity,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { KPICard } from '../components/Cards/KPICard';
import { HealthScoreGauge } from '../components/Cards/HealthScoreGauge';
import { GlassCard } from '../components/Cards/GlassCard';
import { RevenueChart } from '../components/Charts/RevenueChart';
import { SalesChart } from '../components/Charts/SalesChart';

interface DashboardProps {
  setActiveTab: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setActiveTab }) => {
  const { kpis, isStreaming } = useDashboard();

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-900/60 via-slate-900 to-indigo-950/80 border border-slate-800 p-6 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 z-10 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> AI Decision Support Active
            </span>
            {isStreaming && (
              <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                <Activity className="w-3 h-3" /> Real-time Streaming
              </span>
            )}
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Welcome back, Debatosh!
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your business health score is <strong className="text-emerald-400 font-bold">92/100 (Grade A+)</strong>. Monthly gross revenue increased +14.2% to ₹1.28 Cr with a 94.2% confidence forecast.
          </p>
        </div>

        {/* Quick Actions Cluster */}
        <div className="flex flex-wrap items-center gap-2.5 z-10">
          <button
            onClick={() => setActiveTab('predictions')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/20 flex items-center gap-2 transition-all"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Run Forecast</span>
          </button>
          <button
            onClick={() => setActiveTab('xai')}
            className="px-4 py-2.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-200 border border-purple-500/30 text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <BrainCircuit className="w-4 h-4 text-purple-400" />
            <span>SHAP XAI Audit</span>
          </button>
          <button
            onClick={() => setActiveTab('assistant')}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {kpis.map((kpi) => (
          <KPICard key={kpi.id} kpi={kpi} onClick={() => setActiveTab('analytics')} />
        ))}
      </div>

      {/* Business Health Gauge Widget */}
      <HealthScoreGauge score={92} />

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <GlassCard
            title="Revenue & Profit Growth Trend"
            subtitle="Monthly gross revenue (₹) vs net expenses vs profit margin"
            actionSlot={
              <button
                onClick={() => setActiveTab('analytics')}
                className="text-xs text-blue-400 hover:underline font-semibold flex items-center gap-1"
              >
                <span>Full Analytics</span> <ArrowRight className="w-3.5 h-3.5" />
              </button>
            }
          >
            <RevenueChart />
          </GlassCard>
        </div>

        <div className="lg:col-span-5">
          <GlassCard
            title="Sales Volume & Inventory Velocity"
            subtitle="Units sold per month vs inventory turnover index"
            actionSlot={
              <button
                onClick={() => setActiveTab('analytics')}
                className="text-xs text-blue-400 hover:underline font-semibold flex items-center gap-1"
              >
                <span>Details</span> <ArrowRight className="w-3.5 h-3.5" />
              </button>
            }
          >
            <SalesChart />
          </GlassCard>
        </div>
      </div>

      {/* Quick Access Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => setActiveTab('upload')}
          className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 text-left transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Upload className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-white mb-1">Upload New Dataset</h4>
          <p className="text-xs text-slate-400">Import CSV or XLSX sales pipelines to auto-train models.</p>
        </button>

        <button
          onClick={() => setActiveTab('recommendations')}
          className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 text-left transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-white mb-1">Action Items Matrix</h4>
          <p className="text-xs text-slate-400">View prioritized revenue growth and cost reduction tasks.</p>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 text-left transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-white mb-1">Export Executive PDF</h4>
          <p className="text-xs text-slate-400">Generate board-ready executive reports and CSV dossiers.</p>
        </button>
      </div>
    </div>
  );
};
