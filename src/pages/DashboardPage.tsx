import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dashboardApi, medicationsApi } from '../services/api';
import { DashboardSummary, Medication } from '../types';
import { ReportUploader } from '../components/ReportUploader';
import {
  FileSpreadsheet,
  Activity,
  Pill,
  ShieldCheck,
  Bot,
  ArrowRight,
  Plus,
  CheckCircle2,
  AlertTriangle,
  UploadCloud,
  Sparkles,
  HeartPulse,
  Clock,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [quickQuestion, setQuickQuestion] = useState<string>('');
  const [showUploader, setShowUploader] = useState<boolean>(false);

  const loadData = () => {
    setLoading(true);
    dashboardApi.getSummary()
      .then((res) => setData(res))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleMed = async (id: string) => {
    try {
      await medicationsApi.toggleTaken(id);
      loadData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSendQuickQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuestion.trim()) return;
    navigate('/app/chat', { state: { initialPrompt: quickQuestion } });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-[11px] font-semibold text-blue-300 border border-blue-400/20 mb-3">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>MediSense AI Patient Portal</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Welcome back, {user?.name || 'Dr. Alex Taylor'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              {data?.healthStatusText || 'Optimal baseline health metrics • Groq Llama 3.3 Assistant Ready'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowUploader(true)}
              className="rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-blue-500 transition-all flex items-center gap-2"
            >
              <UploadCloud className="h-4 w-4" />
              <span>Upload Report</span>
            </button>
            <Link
              to="/app/chat"
              className="rounded-full border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-700 transition-all flex items-center gap-2"
            >
              <Bot className="h-4 w-4 text-emerald-400" />
              <span>AI Assistant</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Top 4 Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Reports */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Reports</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 tracking-tight">{data?.totalReports || 4}</span>
            <span className="text-xs font-medium text-emerald-600 flex items-center gap-0.5">
              <TrendingUp className="h-3.5 w-3.5" /> +1 new
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Extracted via OCR AI</p>
        </div>

        {/* Recent Analysis */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent Analysis</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 tracking-tight">{data?.recentAnalysisCount || 12}</span>
            <span className="text-xs font-medium text-slate-500">Parameters</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">3 markers evaluated</p>
        </div>

        {/* Active Medicines */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Medicines</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Pill className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 tracking-tight">{data?.activeMedicinesCount || 3}</span>
            <span className="text-xs font-medium text-slate-500">Prescriptions</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">2 taken today</p>
        </div>

        {/* Health Score */}
        <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 shadow-xs hover:shadow-md transition-all border-emerald-100">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">Health Score</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <HeartPulse className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-900 tracking-tight">{data?.healthScore || 84}</span>
            <span className="text-xs font-bold text-emerald-700">/ 100</span>
          </div>
          <p className="text-[11px] font-semibold text-emerald-700 mt-1">Good Baseline Standing</p>
        </div>
      </div>

      {/* Key Health Metrics Grid */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Key Health Vital Signs</h3>
            <p className="text-[11px] text-slate-500">Latest detected biomarkers from medical reports</p>
          </div>
          <Link to="/app/reports" className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
            <span>View All Metrics</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="rounded-2xl bg-slate-50/80 p-4 border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Blood Pressure</span>
            <div className="text-lg font-extrabold text-slate-900 mt-1">
              {data?.keyMetrics?.bloodPressure?.value || '128/82 mmHg'}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-amber-600">
              <AlertTriangle className="h-3 w-3" /> Pre-hypertension
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50/80 p-4 border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Fasting Glucose</span>
            <div className="text-lg font-extrabold text-slate-900 mt-1">
              {data?.keyMetrics?.glucose?.value || '118 mg/dL'}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-amber-600">
              <AlertTriangle className="h-3 w-3" /> Mild Elevation
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50/80 p-4 border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Heart Rate</span>
            <div className="text-lg font-extrabold text-slate-900 mt-1">
              {data?.keyMetrics?.heartRate?.value || '72 bpm'}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
              <CheckCircle2 className="h-3 w-3" /> Normal Resting Pulse
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50/80 p-4 border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Total Cholesterol</span>
            <div className="text-lg font-extrabold text-slate-900 mt-1">
              {data?.keyMetrics?.cholesterol?.value || '185 mg/dL'}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
              <CheckCircle2 className="h-3 w-3" /> Desirable Lipid
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Reports & Medication Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Medical Reports (2 Cols) */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Recent Medical Reports</h3>
              </div>
              <button
                onClick={() => setShowUploader(true)}
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
              >
                <Plus className="h-3.5 w-3.5" /> Upload New
              </button>
            </div>

            <div className="space-y-3">
              {data?.recentReports?.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/50 p-3.5 hover:bg-slate-50 hover:border-slate-200 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700 font-bold text-xs shrink-0">
                      PDF
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{report.filename}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{report.summary}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700 border border-blue-100">
                      {report.parameters?.length || 5} Parameters
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-right">
            <Link
              to="/app/reports"
              className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1"
            >
              <span>Explore All Reports & Parameter History</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Col: Medication Summary & Quick AI Query */}
        <div className="space-y-6">
          {/* Medications Summary */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <div className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Today's Medications</h3>
              </div>
              <Link to="/app/medications" className="text-xs font-bold text-blue-600 hover:underline">
                Manage
              </Link>
            </div>

            <div className="space-y-2.5">
              {data?.upcomingMedications?.map((med) => (
                <div
                  key={med.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 p-3 bg-slate-50/60"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-800">{med.medicineName} {med.dosage}</p>
                    <p className="text-[10px] text-slate-500">{med.frequency}</p>
                  </div>
                  <button
                    onClick={() => handleToggleMed(med.id)}
                    className={`rounded-full px-3 py-1 text-[10px] font-bold transition-all flex items-center gap-1 ${
                      med.takenToday
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400'
                    }`}
                  >
                    <CheckCircle2 className={`h-3 w-3 ${med.takenToday ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <span>{med.takenToday ? 'Taken' : 'Mark Taken'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick AI Medical Query Box */}
          <div className="rounded-3xl bg-gradient-to-br from-blue-900 via-slate-900 to-teal-950 p-6 text-white shadow-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-2">
              <Bot className="h-4 w-4" />
              <span>Ask Groq AI Medical Assistant</span>
            </div>
            <p className="text-xs text-slate-300 leading-snug mb-3">
              Have questions regarding blood pressure targets, glucose ranges, or medication side effects?
            </p>
            <form onSubmit={handleSendQuickQuestion} className="space-y-2">
              <input
                type="text"
                value={quickQuestion}
                onChange={(e) => setQuickQuestion(e.target.value)}
                placeholder="e.g. Is fasting glucose of 118 mg/dL normal?"
                className="w-full rounded-2xl bg-slate-800/90 border border-slate-700 px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:border-blue-400 focus:outline-hidden"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-emerald-500 py-2 text-xs font-bold text-slate-950 shadow-md hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Consult AI Assistant</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <ReportUploader
        isOpen={showUploader}
        onClose={() => setShowUploader(false)}
        onSuccess={() => loadData()}
      />
    </div>
  );
};
