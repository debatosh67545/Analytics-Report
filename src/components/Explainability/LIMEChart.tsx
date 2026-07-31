import React from 'react';
import { LIMEFactor } from '../../types';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface LIMEChartProps {
  factors: LIMEFactor[];
}

export const LIMEChart: React.FC<LIMEChartProps> = ({ factors }) => {
  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">
        <strong>LIME Local Explanations:</strong> Interprets model decisions specifically for the current instance by constructing surrogate linear decision rules around this prediction point.
      </p>

      <div className="space-y-2.5">
        {factors.map((factor, idx) => {
          const isPos = factor.direction === 'positive';
          const pct = Math.round(Math.abs(factor.weight) * 100);

          return (
            <div
              key={idx}
              className="bg-slate-900/80 border border-slate-800 p-3 rounded-xl flex items-center justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-xs text-slate-200">{factor.rule}</span>
                  <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                    Observed: {factor.actualValue}
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      isPos ? 'bg-emerald-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span
                  className={`text-xs font-bold flex items-center gap-0.5 justify-end ${
                    isPos ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {isPos ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {factor.weight > 0 ? `+${factor.weight}` : factor.weight}
                </span>
                <span className="text-[10px] text-slate-500">Linear Weight</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
