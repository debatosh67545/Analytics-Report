import React from 'react';
import { UploadDatasetModule } from '../components/Upload/UploadDatasetModule';

export const UploadDatasetPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Dataset Import & Data Health Engine</h2>
        <p className="text-xs text-slate-400 mt-1">Upload CSV or XLSX datasets to parse column types, validate null rates, and retrain SHAP models.</p>
      </div>

      <UploadDatasetModule />
    </div>
  );
};
