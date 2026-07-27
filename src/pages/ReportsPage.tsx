import React, { useState, useEffect } from 'react';
import { reportsApi } from '../services/api';
import { MedicalReport, MedicalParameter } from '../types';
import { ParameterCard } from '../components/ParameterCard';
import { ReportUploader } from '../components/ReportUploader';
import {
  FileSpreadsheet,
  UploadCloud,
  Search,
  Filter,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Download,
  Eye,
  X,
  ChevronRight,
  Info
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showUploader, setShowUploader] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showRawText, setShowRawText] = useState<boolean>(false);

  const fetchReports = () => {
    setLoading(true);
    reportsApi.getReports()
      .then((data) => {
        setReports(data);
        if (data.length > 0 && !selectedReport) {
          setSelectedReport(data[0]);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const categories = ['All', 'Metabolic', 'Hematology', 'Cardiovascular', 'Lipid'];

  const filteredParameters = selectedReport?.parameters?.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }) || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Medical Reports & Parameters</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            OCR lab report extraction, biomarker reference ranges, and AI clinical summaries
          </p>
        </div>

        <button
          onClick={() => setShowUploader(true)}
          className="rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md hover:bg-blue-700 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <UploadCloud className="h-4 w-4" />
          <span>Upload Lab Report</span>
        </button>
      </div>

      {/* Main Layout: Left Report Selector + Right Parameter Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Reports List (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">Report Library</h3>

          <div className="space-y-2.5">
            {reports.map((report) => {
              const isSelected = selectedReport?.id === report.id;
              return (
                <div
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/70 shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-xs shrink-0">
                        PDF
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 truncate max-w-[160px]">
                          {report.filename}
                        </h4>
                        <p className="text-[10px] text-slate-500">
                          {new Date(report.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className={`h-4 w-4 ${isSelected ? 'text-blue-600' : 'text-slate-300'}`} />
                  </div>

                  <p className="mt-2 text-[11px] text-slate-600 line-clamp-2 leading-relaxed bg-white/80 p-2 rounded-xl border border-slate-100">
                    {report.summary}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-[10px] pt-2 border-t border-slate-200/60">
                    <span className="font-semibold text-slate-500">
                      {report.parameters?.length || 0} Parameters Extracted
                    </span>
                    <span className="font-bold text-blue-600">Risk Score: {report.riskScore}/100</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Parameter Detail Inspection (8 Cols) */}
        <div className="lg:col-span-8 space-y-5">
          {selectedReport ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
              {/* Selected Report Title & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 uppercase tracking-wider">
                    Report Analysis Selected
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 mt-1">{selectedReport.filename}</h2>
                  <p className="text-xs text-slate-500">
                    Extracted on {new Date(selectedReport.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowRawText(!showRawText)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{showRawText ? 'Hide OCR Text' : 'View OCR Text'}</span>
                  </button>
                </div>
              </div>

              {/* Raw OCR Text Drawer */}
              {showRawText && (
                <div className="rounded-2xl bg-slate-900 text-slate-200 p-4 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-60">
                  <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800 mb-2">
                    <span className="font-sans font-bold text-xs text-emerald-400">Raw OCR Extracted Document Text</span>
                    <button onClick={() => setShowRawText(false)} className="hover:text-white">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap">{selectedReport.extractedText}</pre>
                </div>
              )}

              {/* Clinical Insights Alert Cards */}
              {selectedReport.insights && selectedReport.insights.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    AI Clinical Insights & Observations
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedReport.insights.map((insight, idx) => (
                      <div
                        key={idx}
                        className={`rounded-2xl p-3.5 border text-xs ${
                          insight.type === 'warning'
                            ? 'bg-amber-50/80 border-amber-200 text-amber-900'
                            : insight.type === 'positive'
                            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                            : 'bg-blue-50/80 border-blue-200 text-blue-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold mb-1">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          <span>{insight.title}</span>
                        </div>
                        <p className="text-[11px] opacity-90 leading-snug">{insight.summary}</p>
                        <p className="mt-2 text-[10px] font-semibold bg-white/60 p-2 rounded-xl border border-black/5">
                          💡 Recommendation: {insight.recommendation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Filters & Search Bar */}
              <div className="pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                          activeCategory === cat
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-48">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search parameter..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-full border border-slate-200 pl-8 pr-3 py-1 text-xs focus:border-blue-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Parameters Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredParameters.map((param) => (
                    <ParameterCard key={param.id} parameter={param} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500">
              <FileSpreadsheet className="h-12 w-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-700">No report selected</p>
              <p className="text-xs text-slate-400 mt-1">Select a report from the library on the left or upload a new file.</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      <ReportUploader
        isOpen={showUploader}
        onClose={() => setShowUploader(false)}
        onSuccess={(newReport) => {
          fetchReports();
          setSelectedReport(newReport);
        }}
      />
    </div>
  );
};
