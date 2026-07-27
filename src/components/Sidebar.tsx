import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileSpreadsheet,
  Bot,
  Pill,
  User,
  Activity,
  HeartPulse,
  Sparkles
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    {
      name: 'Dashboard',
      path: '/app/dashboard',
      icon: LayoutDashboard
    },
    {
      name: 'Medical Reports',
      path: '/app/reports',
      icon: FileSpreadsheet,
      badge: 'OCR AI'
    },
    {
      name: 'AI Medical Chat',
      path: '/app/chat',
      icon: Bot,
      badge: 'Groq 3.3'
    },
    {
      name: 'Medications',
      path: '/app/medications',
      icon: Pill
    },
    {
      name: 'Health Profile',
      path: '/app/profile',
      icon: User
    }
  ];

  return (
    <aside className="w-64 border-r border-slate-200/80 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 h-screen sticky top-0 shadow-lg">
      <div>
        {/* Logo Section */}
        <div className="flex h-16 items-center gap-3 px-6 border-b border-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-teal-500 to-emerald-400 text-white shadow-md">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-bold text-white text-base tracking-tight flex items-center gap-1.5">
              MediSense <span className="text-emerald-400 font-extrabold text-xs px-1.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-800">AI</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium">Clinical Intelligence Hub</p>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="px-3 py-6 space-y-1">
          <div className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
            Clinical Modules
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-900/30'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className="rounded-full bg-slate-800/90 text-emerald-400 border border-emerald-900/50 px-2 py-0.5 text-[9px] font-bold tracking-wide">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Footer Pro Widget */}
      <div className="p-4 border-t border-slate-800">
        <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 p-3.5 border border-slate-700/60 shadow-inner">
          <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>AI Clinical Assistant</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-snug">
            Real-time OCR extraction & clinical evidence assistant active.
          </p>
          <div className="mt-3 flex items-center justify-between text-[10px] text-emerald-400 font-medium pt-2 border-t border-slate-800">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              Groq Llama 3.3 Connected
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};
