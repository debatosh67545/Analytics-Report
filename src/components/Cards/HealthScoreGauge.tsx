import React from 'react';
import { Activity, ShieldCheck, ArrowUpRight, Zap } from 'lucide-react';

interface HealthScoreGaugeProps {
  score?: number;
}

export const HealthScoreGauge: React.FC<HealthScoreGaugeProps> = ({ score = 92 }) => {
  const radius = 70;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const subMetrics = [
    { label: 'Revenue Stability', score: 94, status: 'Excellent', color: 'bg-blue-500' },
    { label: 'Customer Retention Rate', score: 92, status: 'High', color: 'bg-emerald-500' },
    { label: 'Profit Margin Efficiency', score: 88, status: 'Optimal', color: 'bg-purple-500' },
    { label: 'Inventory Turnover Velocity', score: 95, status: 'Optimal', color: 'bg-cyan-500' },
  ];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/90 border border-slate-800/90 p-6 shadow-2xl relative overflow-hidden">
      {/* Background ambient mesh glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">Business Health Score</h3>
            <p className="text-xs text-slate-400">AI Algorithmic Enterprise Diagnostic</p>
          </div>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" /> Optimal (Grade A+)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Gauge Circular Graphic */}
        <div className="md:col-span-5 flex flex-col items-center justify-center relative">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
              {/* Background Circle Track */}
              <circle
                stroke="rgba(255, 255, 255, 0.08)"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              {/* Animated Foreground Arc */}
              <circle
                stroke="url(#gaugeGradient)"
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={`${circumference} ${circumference}`}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="50%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
            </svg>

            {/* Inner Score Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-extrabold text-white tracking-tight">{score}</span>
              <span className="text-[11px] font-bold text-cyan-400 tracking-wider uppercase mt-0.5">/ 100 Score</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2 text-center flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" /> +4 points vs previous quarter
          </p>
        </div>

        {/* Sub-metrics breakdown */}
        <div className="md:col-span-7 space-y-3.5">
          {subMetrics.map((item, idx) => (
            <div key={idx} className="bg-slate-800/40 border border-slate-800/60 rounded-xl p-3">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-200">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-slate-400">{item.status}</span>
                  <span className="font-extrabold text-white">{item.score}%</span>
                </div>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
