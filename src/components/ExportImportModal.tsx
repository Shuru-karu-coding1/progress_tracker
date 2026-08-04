import React, { useRef, useState } from 'react';
import { Goal, ProgressLog } from '../types';
import { exportToJSON, exportGoalsToCSV, parseImportJSON } from '../utils/csvExport';
import { Download, Upload, FileText, X, AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';

interface ExportImportModalProps {
  goals: Goal[];
  logs: ProgressLog[];
  onClose: () => void;
  onImportData: (goals: Goal[], logs: ProgressLog[]) => void;
  onResetData: () => void;
}

export const ExportImportModal: React.FC<ExportImportModalProps> = ({
  goals,
  logs,
  onClose,
  onImportData,
  onResetData
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleJSONExport = () => {
    exportToJSON(goals, logs);
    setSuccessMsg('JSON Backup downloaded successfully!');
  };

  const handleCSVExport = () => {
    exportGoalsToCSV(goals, logs);
    setSuccessMsg('CSV Summary file downloaded successfully!');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const { goals: importedGoals, logs: importedLogs } = parseImportJSON(text);
        onImportData(importedGoals, importedLogs);
        setSuccessMsg(`Successfully restored ${importedGoals.length} goals and ${importedLogs.length} logs!`);
        setErrorMsg(null);
      } catch (err: any) {
        setErrorMsg(err.message || 'Failed to import JSON file.');
        setSuccessMsg(null);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Data Backup & Export
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success / Error Banners */}
        {successMsg && (
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center space-x-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-2xl flex items-center space-x-2 text-xs font-semibold text-rose-700 dark:text-rose-300">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Export Options Section */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
            Export Options
          </label>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleJSONExport}
              className="p-4 bg-slate-50 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-left transition-all group"
            >
              <Download className="w-5 h-5 text-indigo-500 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-slate-900 dark:text-white">JSON Backup</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Full restore file</div>
            </button>

            <button
              onClick={handleCSVExport}
              className="p-4 bg-slate-50 dark:bg-slate-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-left transition-all group"
            >
              <FileText className="w-5 h-5 text-emerald-500 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-slate-900 dark:text-white">CSV Spreadsheet</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Excel / Sheets export</div>
            </button>
          </div>
        </div>

        {/* Restore / Import Section */}
        <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
            Restore Backup
          </label>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".json"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full p-4 border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 bg-slate-50 dark:bg-slate-800/40 rounded-2xl flex flex-col items-center justify-center text-center transition-all cursor-pointer group"
          >
            <Upload className="w-6 h-6 text-slate-400 group-hover:text-indigo-500 mb-1 transition-colors" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Upload JSON Backup File
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5">
              Click to browse your device
            </span>
          </button>
        </div>

        {/* Reset Sample Demo Data */}
        <div className="pt-2">
          <button
            onClick={() => {
              onResetData();
              setSuccessMsg('Reset to default sample goals!');
            }}
            className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center space-x-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Sample Goals</span>
          </button>
        </div>

      </div>
    </div>
  );
};
