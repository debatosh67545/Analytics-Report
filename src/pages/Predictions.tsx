import React, { useState } from 'react';
import {
  TrendingUp,
  Sliders,
  Sparkles,
  ShieldCheck,
  Target,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { ForecastChart } from '../components/Charts/ForecastChart';
import { GlassCard } from '../components/Cards/GlassCard';

export const Predictions: React.FC = () => {
  const { predictionResult, updateForecastParams } = useDashboard();

  const [horizonMonths, setHorizonMonths] = useState<number>(3);
  const [marketingDelta, setMarketingDelta] = useState<number>(15);
  const [pricingDelta, setPricingDelta] = useState<number>(0);

  const handleParamsChange = (h: number, m: number, p: number) => {
    setHorizonMonths(h);
    setMarketingDelta(m);
    setPricingDelta(p);
    updateForecastParams(h, m, p);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-purple-400 bg-purple-500/15 border border-purple-500/30 px-3 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> XGBoost ML Engine
            </span>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-3 py-0.5 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> {predictionResult.confidenceScore}% Confidence
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-2">
            Predictive Revenue & Demand Forecast
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Machine learning forecast trained on historical cloud suite transactions and market signals.
          </p>
        </div>

        {/* Prediction Hero Metrics */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-6">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Predicted Revenue</p>
            <p className="text-2xl font-extrabold text-white mt-0.5">₹{predictionResult.predictedValue.toLocaleString('en-IN')}</p>
          </div>
          <div className="border-l border-slate-800 pl-6">
            <p className="text-[10px] uppercase font-bold text-slate-400">Growth Rate</p>
            <p className="text-xl font-bold text-emerald-400 mt-0.5 flex items-center gap-0.5">
              <ArrowUpRight className="w-4 h-4" /> +{predictionResult.growthPercentage}%
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Scenario Parameters Simulator */}
        <div className="lg:col-span-4 rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-6">
          <div className="pb-3 border-b border-slate-800">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-purple-400" /> Scenario Simulator
            </h3>
            <p className="text-xs text-slate-400 mt-1">Adjust parameters to simulate live ML predictions.</p>
          </div>

          {/* Horizon Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300">Forecast Horizon</span>
              <span className="font-extrabold text-cyan-400">{horizonMonths * 30} Days</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              value={horizonMonths}
              onChange={(e) => handleParamsChange(Number(e.target.value), marketingDelta, pricingDelta)}
              className="w-full accent-blue-500 cursor-pointer"
            />
          </div>

          {/* Marketing Spend Delta Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300">Marketing Budget Delta</span>
              <span className="font-extrabold text-emerald-400">+{marketingDelta}%</span>
            </div>
            <input
              type="range"
              min={-20}
              max={50}
              value={marketingDelta}
              onChange={(e) => handleParamsChange(horizonMonths, Number(e.target.value), pricingDelta)}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Pricing Delta Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300">Pricing Strategy Delta</span>
              <span className="font-extrabold text-amber-400">{pricingDelta > 0 ? `+${pricingDelta}%` : `${pricingDelta}%`}</span>
            </div>
            <input
              type="range"
              min={-15}
              max={15}
              value={pricingDelta}
              onChange={(e) => handleParamsChange(horizonMonths, marketingDelta, Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-cyan-400">
              <Info className="w-4 h-4 shrink-0" /> Model Confidence Calculation
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">
              XGBoost ensemble model integrates cross-validation error bounds and macroeconomic indicators to estimate confidence intervals.
            </p>
          </div>
        </div>

        {/* Shaded Confidence Band Chart */}
        <div className="lg:col-span-8">
          <GlassCard
            title="ML Predictive Trajectory with 95% Confidence Band"
            subtitle="Actual historical revenue vs ML model prediction curve"
          >
            <ForecastChart />
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
