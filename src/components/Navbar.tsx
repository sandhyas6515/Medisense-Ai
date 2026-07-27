import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { dashboardApi } from '../services/api';
import {
  Bell,
  Search,
  ShieldCheck,
  Cpu,
  User as UserIcon,
  LogOut,
  ChevronDown,
  Activity,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [healthStatus, setHealthStatus] = useState<{ groq_configured: boolean; gemini_configured: boolean } | null>(null);

  useEffect(() => {
    dashboardApi.getHealthStatus()
      .then((data) => setHealthStatus({ groq_configured: data.groq_configured, gemini_configured: data.gemini_configured }))
      .catch(() => setHealthStatus({ groq_configured: false, gemini_configured: true }));
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 md:px-6 backdrop-blur-md shadow-xs">
      {/* Search Input */}
      <div className="flex items-center gap-3 w-72 md:w-96">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search medical reports, medications, lab values..."
            className="w-full rounded-full bg-slate-100/80 pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 border border-transparent focus:border-blue-500 focus:bg-white focus:outline-hidden transition-all"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* AI Engine Status Pill */}
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1 text-xs font-medium text-blue-700">
          <Cpu className="h-3.5 w-3.5 text-blue-600 animate-pulse" />
          <span>
            AI Engine:{' '}
            <strong className="font-semibold text-blue-900">
              {healthStatus?.groq_configured ? 'Groq Llama 3.3' : 'Gemini Medical'}
            </strong>
          </span>
          <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
        </div>

        {/* Security Badge */}
        <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span>HIPAA Compliant</span>
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors focus:outline-hidden"
            title="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 flex h-2 w-2 rounded-full bg-blue-600"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 px-1">
                <span className="text-xs font-semibold text-slate-900">Health Alerts & Reminders</span>
                <span className="text-[10px] text-blue-600 font-medium">Mark all read</span>
              </div>
              <div className="mt-2 space-y-2 text-xs">
                <div className="flex items-start gap-2.5 rounded-xl bg-blue-50/60 p-2.5">
                  <Activity className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-800">Lab Analysis Completed</p>
                    <p className="text-[11px] text-slate-500">Metabolic Panel parameters extracted with 98% accuracy.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-amber-50/60 p-2.5">
                  <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-800">Medication Reminder</p>
                    <p className="text-[11px] text-slate-500">Atorvastatin 10 mg scheduled for 09:30 PM tonight.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar & Menu */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 pr-2 hover:bg-slate-50 transition-colors focus:outline-hidden"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 font-semibold text-white text-xs shadow-xs">
              {user?.name ? user.name.substring(0, 2).toUpperCase() : 'MD'}
            </div>
            <span className="hidden md:inline-block text-xs font-medium text-slate-700 truncate max-w-[120px]">
              {user?.name || 'Dr. User'}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl z-50 animate-in fade-in slide-in-from-top-2">
              <div className="border-b border-slate-100 p-2.5">
                <p className="text-xs font-semibold text-slate-900">{user?.name || 'Dr. Alex Taylor'}</p>
                <p className="text-[11px] text-slate-500 truncate">{user?.email || 'demo@medisense.ai'}</p>
              </div>
              <div className="py-1">
                <div className="flex items-center justify-between px-3 py-1.5 text-xs text-slate-600">
                  <span>Blood Group</span>
                  <span className="font-semibold text-blue-600">{user?.bloodGroup || 'O Positive'}</span>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-1">
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
