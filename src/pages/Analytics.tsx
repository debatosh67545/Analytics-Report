import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieChartIcon,
  Download,
  Filter,
  Calendar,
  Layers,
} from 'lucide-react';
import { RevenueChart } from '../components/Charts/RevenueChart';
import { SalesChart } from '../components/Charts/SalesChart';
import { CustomerChart } from '../components/Charts/CustomerChart';
import { GlassCard } from '../components/Cards/GlassCard';
import { REGIONAL_SEGMENTS, PRODUCT_CATEGORIES } from '../data/mockData';
import { exportToCSV } from '../services/exportService';

export const Analytics: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'revenue' | 'sales' | 'customer' | 'regional'>('revenue');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  const handleExportData = () => {
    exportToCSV('AuraBI_Regional_Analytics', REGIONAL_SEGMENTS);
  };

  return (
    <div className="space-y-6">
      {/* Header Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h2 className="font-extrabold text-lg text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-400" /> Analytics Explorer
          </h2>
          <p className="text-xs text-slate-400">Multi-dimensional business intelligence and interactive chart analysis</p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          {[
            { id: 'revenue', label: 'Revenue' },
            { id: 'sales', label: 'Sales Volume' },
            { id: 'customer', label: 'Customers' },
            { id: 'regional', label: 'Regional' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === tab.id
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          onClick={handleExportData}
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5 text-cyan-400" /> Export Data
        </button>
      </div>

      {/* Main Chart Card based on selected category */}
      <GlassCard title={`${activeCategory.toUpperCase()} Deep Dive Analytics`}>
        {activeCategory === 'revenue' && <RevenueChart />}
        {activeCategory === 'sales' && <SalesChart />}
        {activeCategory === 'customer' && <CustomerChart />}
        {activeCategory === 'regional' && <RevenueChart />}
      </GlassCard>

      {/* Regional & Product Category Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regional Market Breakdown */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h4 className="font-bold text-sm text-white">Regional Market Revenue</h4>
            <span className="text-xs text-slate-400">YoY Growth %</span>
          </div>
          <div className="space-y-3">
            {REGIONAL_SEGMENTS.map((reg, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-800/40 border border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: reg.color }}></span>
                  <span className="font-semibold text-white">{reg.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-slate-300">₹{reg.value.toLocaleString('en-IN')}</span>
                  <span className="font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    +{reg.growth}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Suite Breakdown */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h4 className="font-bold text-sm text-white">Product Category Share</h4>
            <span className="text-xs text-slate-400">Product Mix %</span>
          </div>
          <div className="space-y-3">
            {PRODUCT_CATEGORIES.map((prod, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{prod.name}</span>
                  <span className="font-extrabold text-white">₹{prod.value.toLocaleString('en-IN')} ({prod.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${prod.percentage}%`, backgroundColor: prod.color }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
