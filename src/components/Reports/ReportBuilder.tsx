import React, { useState } from 'react';
import {
  FileText,
  Download,
  Printer,
  CheckSquare,
  Square,
  Sparkles,
  FileSpreadsheet,
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { exportToCSV, exportToJSON, triggerPrintReport } from '../../services/exportService';
import { useNotifications } from '../../context/NotificationContext';

export const ReportBuilder: React.FC = () => {
  const { kpis, monthlyData, predictionResult, recommendations } = useDashboard();
  const { addToast } = useNotifications();

  const [sections, setSections] = useState({
    executiveSummary: true,
    kpiOverview: true,
    monthlyPerformance: true,
    predictiveModel: true,
    shapExplainability: true,
    actionMatrix: true,
  });

  const toggleSection = (key: keyof typeof sections) => {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleExportCSV = () => {
    const csvRows = monthlyData.map((d) => ({
      Month: d.month,
      Revenue: d.revenue,
      Sales_Units: d.sales,
      Profit: d.profit,
      Expenses: d.expenses,
      Customers: d.customers,
    }));

    exportToCSV('AuraBI_Executive_Performance_Report', csvRows);
    addToast('CSV Report Downloaded', 'Dataset performance spreadsheet exported.', 'success');
  };

  const handleExportJSON = () => {
    const reportObj = {
      generatedAt: new Date().toISOString(),
      kpis,
      prediction: predictionResult,
      recommendations,
    };
    exportToJSON('AuraBI_Full_Telemetry_Report', reportObj);
    addToast('JSON Report Downloaded', 'Full JSON telemetry payload exported.', 'success');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Report Configuration Panel */}
      <div className="lg:col-span-4 rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-6">
        <div>
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-400" /> Executive Report Builder
          </h3>
          <p className="text-xs text-slate-400 mt-1">Select modules to include in your board PDF or printable dossier.</p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">Report Modules</p>

          {[
            { key: 'executiveSummary', label: 'AI Executive Summary' },
            { key: 'kpiOverview', label: 'KPI Dashboard Telemetry' },
            { key: 'monthlyPerformance', label: 'Monthly Financial Breakdown' },
            { key: 'predictiveModel', label: 'XGBoost ML Forecast Model' },
            { key: 'shapExplainability', label: 'SHAP / LIME XAI Audit' },
            { key: 'actionMatrix', label: 'Prioritized Action Items' },
          ].map((item) => {
            const isChecked = sections[item.key as keyof typeof sections];
            return (
              <button
                key={item.key}
                onClick={() => toggleSection(item.key as keyof typeof sections)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-medium transition-all ${
                  isChecked
                    ? 'bg-blue-600/15 border-blue-500/40 text-white'
                    : 'bg-slate-800/40 border-slate-800 text-slate-400'
                }`}
              >
                <span>{item.label}</span>
                {isChecked ? <CheckSquare className="w-4 h-4 text-blue-400" /> : <Square className="w-4 h-4 text-slate-600" />}
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-2.5">
          <button
            onClick={triggerPrintReport}
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4" /> Print / Save as PDF
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleExportCSV}
              className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> Export CSV
            </button>
            <button
              onClick={handleExportJSON}
              className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" /> Export JSON
            </button>
          </div>
        </div>
      </div>

      {/* Live Document Preview */}
      <div className="lg:col-span-8 rounded-2xl bg-slate-900/80 border border-slate-800 p-8 space-y-6 print:bg-white print:text-slate-900 print:border-none print:shadow-none">
        {/* Document Header */}
        <div className="border-b border-slate-800 pb-6 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white tracking-tight">AuraBI Enterprise Analytics Dossier</h2>
            <p className="text-xs text-slate-400 mt-1">
              Generated for Board Review • Date: {new Date().toLocaleDateString()}
            </p>
          </div>
          <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            CONFIDENTIAL
          </span>
        </div>

        {/* Executive Summary Section */}
        {sections.executiveSummary && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> AI Executive Summary
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              Gross revenue expanded +14.2% MoM to ₹1,28,45,000 driven by enterprise cloud renewals (94.2% net retention) and targeted digital campaigns (₹85,000 spend returning 3.8x ROAS). Predictive modeling projects Q4 sales reaching ₹1.48 Cr (+15.6% growth).
            </p>
          </div>
        )}

        {/* KPI Section */}
        {sections.kpiOverview && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider">Key Performance Indicators</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {kpis.slice(0, 6).map((kpi) => (
                <div key={kpi.id} className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-left">
                  <p className="text-[10px] text-slate-400 uppercase">{kpi.title}</p>
                  <p className="text-sm font-extrabold text-white mt-0.5">{kpi.value}</p>
                  <p className="text-[10px] text-emerald-400 mt-0.5">+{kpi.change}% vs last month</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Matrix Section */}
        {sections.actionMatrix && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider">Prioritized Action Items</h4>
            <div className="space-y-2">
              {recommendations.slice(0, 3).map((rec) => (
                <div key={rec.id} className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-white">{rec.title}</p>
                    <p className="text-[10px] text-slate-400">Domain: {rec.domain} • Owner: {rec.owner}</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {rec.expectedRoi}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
