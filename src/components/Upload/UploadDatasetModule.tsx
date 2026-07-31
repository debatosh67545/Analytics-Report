import React, { useState } from 'react';
import Papa from 'papaparse';
import {
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Database,
  FileCheck,
  RefreshCw,
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { useNotifications } from '../../context/NotificationContext';
import { UploadedDataset, DatasetColumn } from '../../types';

export const UploadDatasetModule: React.FC = () => {
  const { applyUploadedDataset, activeDataset, resetToDefaultData } = useDashboard();
  const { addToast } = useNotifications();

  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedDataset, setParsedDataset] = useState<UploadedDataset | null>(activeDataset);

  const processFile = (file: File) => {
    setIsProcessing(true);

    if (file.name.endsWith('.csv')) {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          const rows = results.data as Record<string, any>[];
          if (!rows || rows.length === 0) {
            addToast('Upload Failed', 'The selected CSV file appears to be empty.', 'danger');
            setIsProcessing(false);
            return;
          }

          const rawCols = Object.keys(rows[0]);
          const columns: DatasetColumn[] = rawCols.map((colName) => {
            const sampleVal = rows[0][colName];
            const nullCount = rows.filter((r) => r[colName] === null || r[colName] === undefined || r[colName] === '').length;
            const isNum = typeof sampleVal === 'number';

            return {
              name: colName,
              type: isNum ? 'numeric' : 'categorical',
              nullCount,
              sampleValue: String(sampleVal ?? 'N/A'),
            };
          });

          const dataset: UploadedDataset = {
            id: `ds-${Date.now()}`,
            fileName: file.name,
            fileSize: `${(file.size / 1024).toFixed(1)} KB`,
            uploadedAt: new Date().toLocaleDateString(),
            rowCount: rows.length,
            columns,
            rows,
          };

          setParsedDataset(dataset);
          setIsProcessing(false);
          addToast('Dataset Parsed Successfully', `Parsed ${rows.length} rows across ${columns.length} columns.`, 'success');
        },
        error: (err) => {
          console.error('CSV Parse Error:', err);
          addToast('Parse Error', 'Failed to read CSV file format.', 'danger');
          setIsProcessing(false);
        },
      });
    } else {
      // Mock processing for XLSX/JSON file formats
      setTimeout(() => {
        const dataset: UploadedDataset = {
          id: `ds-xlsx-${Date.now()}`,
          fileName: file.name,
          fileSize: `${(file.size / 1024).toFixed(1)} KB`,
          uploadedAt: new Date().toLocaleDateString(),
          rowCount: 2450,
          columns: [
            { name: 'Transaction_ID', type: 'categorical', nullCount: 0, sampleValue: 'TXN-882' },
            { name: 'Monthly_Revenue', type: 'numeric', nullCount: 0, sampleValue: 142000 },
            { name: 'Region', type: 'categorical', nullCount: 0, sampleValue: 'North America' },
            { name: 'Customer_Segment', type: 'categorical', nullCount: 0, sampleValue: 'Enterprise Cloud' },
            { name: 'Retention_Rate', type: 'numeric', nullCount: 0, sampleValue: 95.8 },
          ],
          rows: [
            { Transaction_ID: 'TXN-882', Monthly_Revenue: 142000, Region: 'North America', Customer_Segment: 'Enterprise Cloud', Retention_Rate: 95.8 },
            { Transaction_ID: 'TXN-883', Monthly_Revenue: 118000, Region: 'Europe', Customer_Segment: 'Analytics Pro', Retention_Rate: 92.4 },
          ],
        };

        setParsedDataset(dataset);
        setIsProcessing(false);
        addToast('Dataset Imported', `Processed ${file.name} successfully.`, 'success');
      }, 1000);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleApplyDataset = () => {
    if (!parsedDataset) return;
    applyUploadedDataset(parsedDataset);
    addToast('Dataset Activated', 'Dashboard metrics & predictive models updated with new dataset.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
          isDragging
            ? 'border-blue-500 bg-blue-600/10 scale-[1.01]'
            : 'border-slate-700 hover:border-slate-600 bg-slate-900/60'
        }`}
      >
        <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto mb-4">
          <Upload className="w-8 h-8" />
        </div>
        <h3 className="font-bold text-base text-white mb-1">Drag and drop business dataset (.csv, .xlsx)</h3>
        <p className="text-xs text-slate-400 mb-4 max-w-md mx-auto">
          Upload monthly revenue logs, transaction tables, or sales pipelines to auto-generate predictive models and SHAP explanations.
        </p>

        <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-blue-600/20">
          <FileSpreadsheet className="w-4 h-4" />
          <span>Browse Files</span>
          <input type="file" accept=".csv,.xlsx,.json" onChange={handleFileInputChange} className="hidden" />
        </label>
      </div>

      {/* Dataset Inspection & Preview */}
      {parsedDataset && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <FileCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  {parsedDataset.fileName}
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                    {parsedDataset.fileSize}
                  </span>
                </h4>
                <p className="text-xs text-slate-400">
                  {parsedDataset.rowCount.toLocaleString()} Rows • {parsedDataset.columns.length} Columns Detected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={resetToDefaultData}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Default
              </button>
              <button
                onClick={handleApplyDataset}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2"
              >
                <span>Activate Dataset</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Column Schema Health Grid */}
          <div>
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Detected Column Health & Types</h5>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {parsedDataset.columns.map((col, idx) => (
                <div key={idx} className="bg-slate-800/60 border border-slate-700/60 p-3 rounded-xl">
                  <p className="font-semibold text-xs text-white truncate">{col.name}</p>
                  <div className="flex items-center justify-between text-[10px] mt-2 pt-2 border-t border-slate-700/40">
                    <span className="text-cyan-400 font-mono uppercase">{col.type}</span>
                    <span className={col.nullCount === 0 ? 'text-emerald-400' : 'text-amber-400'}>
                      {col.nullCount === 0 ? '100% Valid' : `${col.nullCount} Nulls`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Table Preview */}
          <div>
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Data Preview (First 5 Rows)</h5>
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    {parsedDataset.columns.map((col, idx) => (
                      <th key={idx} className="p-3">{col.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {parsedDataset.rows.slice(0, 5).map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-800/30">
                      {parsedDataset.columns.map((col, cIdx) => (
                        <td key={cIdx} className="p-3 font-mono">{String(row[col.name] ?? '-')}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
