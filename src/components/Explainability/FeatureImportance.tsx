import React from 'react';

export const FeatureImportance: React.FC = () => {
  const globalFeatures = [
    { name: 'Marketing Campaign Spend ($)', weight: 28.4, color: 'bg-blue-500' },
    { name: 'Enterprise Contract Renewal Rate', weight: 24.1, color: 'bg-purple-500' },
    { name: 'AI API Call Volume', weight: 18.6, color: 'bg-cyan-500' },
    { name: 'Avg Sales Cycle Length (Days)', weight: 14.2, color: 'bg-emerald-500' },
    { name: 'Competitor Discount Delta', weight: 9.5, color: 'bg-amber-500' },
    { name: 'Onboarding Ticket Resolution Time', weight: 5.2, color: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">
        <strong>Global Model Feature Importance:</strong> Aggregate XGBoost feature importance score calculated across 14,890 historical transactions.
      </p>

      <div className="space-y-3">
        {globalFeatures.map((item, idx) => (
          <div key={idx} className="bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-200">{item.name}</span>
              <span className="font-extrabold text-white">{item.weight}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div
                className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                style={{ width: `${item.weight}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
