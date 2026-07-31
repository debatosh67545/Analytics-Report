import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  IndianRupee,
  ShoppingBag,
  Users,
  Box,
  Activity,
  Target,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { KPIMetric } from '../../types';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  DollarSign: IndianRupee,
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  Users,
  Box,
  Activity,
};

interface KPICardProps {
  kpi: KPIMetric;
  onClick?: () => void;
}

export const KPICard: React.FC<KPICardProps> = ({ kpi, onClick }) => {
  const IconComponent = ICON_MAP[kpi.iconName] || Activity;
  const isPositive = kpi.change >= 0;

  const chartData = kpi.sparklineData.map((val, index) => ({ index, val }));

  return (
    <div
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-blue-500/50 p-5 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10 cursor-pointer"
    >
      {/* Subtle background glow */}
      <div className="absolute -right-8 -bottom-8 w-28 h-28 bg-blue-600/10 rounded-full blur-2xl group-hover:bg-blue-600/20 transition-all pointer-events-none"></div>

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-blue-400 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
            <IconComponent className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">{kpi.title}</h3>
            <p className="text-2xl font-extrabold text-white tracking-tight mt-0.5">{kpi.value}</p>
          </div>
        </div>

        {/* Change Badge */}
        <div
          className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border ${
            isPositive
              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
              : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
          }`}
        >
          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          <span>
            {isPositive ? '+' : ''}
            {kpi.change}%
          </span>
        </div>
      </div>

      {/* Target & Sparkline Area */}
      <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] text-slate-400 flex items-center gap-1">
            <Target className="w-3 h-3 text-slate-500" />
            <span>Target: <strong className="text-slate-300 font-semibold">{kpi.targetValue || 'N/A'}</strong></span>
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5">{kpi.period}</p>
        </div>

        {/* Mini Sparkline Chart */}
        <div className="w-24 h-9">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={`spark-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={isPositive ? '#10B981' : '#EF4444'} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={isPositive ? '#10B981' : '#EF4444'} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="val"
                stroke={isPositive ? '#10B981' : '#EF4444'}
                strokeWidth={2}
                fillOpacity={1}
                fill={`url(#spark-${kpi.id})`}
                isAnimationActive={true}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
