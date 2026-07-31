import React from 'react';
import { SHAPFeature } from '../../types';
import { ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

interface SHAPChartProps {
  features: SHAPFeature[];
}

export const SHAPChart: React.FC<SHAPChartProps> = ({ features }) => {
  const maxVal = Math.max(...features.map((f) => Math.abs(f.shapValue)));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-slate-800/40 border border-slate-700/60 p-3 rounded-xl text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>
            <strong>SHAP Waterfall Analysis:</strong> Measures the exact marginal contribution (+/-) of each feature toward the predicted baseline.
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1 text-emerald-400 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Positive Driver
          </span>
          <span className="flex items-center gap-1 text-rose-400 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Negative Risk
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {features.map((feat, idx) => {
          const isPositive = feat.shapValue >= 0;
          const absVal = Math.abs(feat.shapValue);
          const barWidth = `${Math.round((absVal / maxVal) * 100)}%`;

          return (
            <div
              key={idx}
              className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 p-3.5 rounded-xl transition-all"
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-200">{feat.feature}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    Val: {feat.featureValue}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono font-extrabold text-xs">
                  {isPositive ? (
                    <span className="text-emerald-400 flex items-center gap-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5" /> +₹{feat.shapValue}k
                    </span>
                  ) : (
                    <span className="text-rose-400 flex items-center gap-0.5">
                      <ArrowDownRight className="w-3.5 h-3.5" /> -₹{Math.abs(feat.shapValue)}k
                    </span>
                  )}
                </div>
              </div>

              {/* Center Baseline Horizontal Bar */}
              <div className="relative w-full bg-slate-800/80 rounded-full h-3 overflow-hidden flex items-center">
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-600 z-10"></div>
                {isPositive ? (
                  <div
                    className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-r-full transition-all duration-700"
                    style={{
                      marginLeft: '50%',
                      width: `${Math.min(50, (absVal / maxVal) * 50)}%`,
                    }}
                  ></div>
                ) : (
                  <div
                    className="h-full bg-gradient-to-l from-rose-600 to-pink-500 rounded-l-full transition-all duration-700 ml-auto"
                    style={{
                      marginRight: '50%',
                      width: `${Math.min(50, (absVal / maxVal) * 50)}%`,
                    }}
                  ></div>
                )}
              </div>

              <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">{feat.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
