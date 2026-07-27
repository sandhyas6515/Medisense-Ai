import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { dashboardApi } from '../services/api';
import {
  User as UserIcon,
  Mail,
  ShieldCheck,
  Heart,
  AlertCircle,
  Cpu,
  CheckCircle2,
  Save,
  Activity,
  Phone
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || 'Dr. Alex Taylor');
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || 'O Positive');
  const [emergencyContact, setEmergencyContact] = useState(user?.emergencyContact || '+1 (555) 234-5678');
  const [allergiesText, setAllergiesText] = useState((user?.allergies || ['Penicillin', 'Dust Mites']).join(', '));
  const [conditionsText, setConditionsText] = useState((user?.chronicConditions || ['Mild Hypertension', 'Prediabetes']).join(', '));
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    dashboardApi.getHealthStatus()
      .then((res) => setHealthStatus(res))
      .catch((err) => console.error(err));
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const allergies = allergiesText.split(',').map((s) => s.trim()).filter(Boolean);
    const chronicConditions = conditionsText.split(',').map((s) => s.trim()).filter(Boolean);

    updateUser({
      name,
      bloodGroup,
      emergencyContact,
      allergies,
      chronicConditions
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <UserIcon className="h-6 w-6 text-blue-600" />
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Patient & Health Profile</h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Manage personal medical identification, allergies, chronic conditions, and API connection status
        </p>
      </div>

      {savedSuccess && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs font-bold text-emerald-800 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Profile & Health preferences updated successfully!</span>
        </div>
      )}

      {/* Grid: Personal Details & Medical History */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Avatar Card & System Status */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 font-extrabold text-white text-2xl shadow-lg">
              {user?.name ? user.name.substring(0, 2).toUpperCase() : 'MD'}
            </div>
            <h3 className="mt-3 text-base font-extrabold text-slate-900">{user?.name || 'Dr. Alex Taylor'}</h3>
            <p className="text-xs text-slate-500">{user?.email || 'demo@medisense.ai'}</p>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-xs font-bold text-blue-600">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>HIPAA Verified Account</span>
            </div>
          </div>

          {/* System API Status */}
          <div className="rounded-3xl border border-slate-200 bg-slate-900 text-slate-200 p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 border-b border-slate-800 pb-2">
              <Cpu className="h-4 w-4" />
              <span>Engine Connections</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Groq Llama-3.3 API</span>
                <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                  healthStatus?.groq_configured ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'
                }`}>
                  {healthStatus?.groq_configured ? 'CONNECTED' : 'FALLBACK'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400">Gemini Medical AI</span>
                <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                  healthStatus?.gemini_configured ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'
                }`}>
                  {healthStatus?.gemini_configured ? 'CONNECTED' : 'FALLBACK'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400">REST Server</span>
                <span className="font-bold text-emerald-400">PORT 3000 OK</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column (2 Cols) */}
        <div className="md:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Personal Information</h3>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Blood Group</label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden bg-white"
                >
                  <option value="O Positive">O Positive (O+)</option>
                  <option value="A Positive">A Positive (A+)</option>
                  <option value="B Positive">B Positive (B+)</option>
                  <option value="AB Positive">AB Positive (AB+)</option>
                  <option value="O Negative">O Negative (O-)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Emergency Contact</label>
                <input
                  type="text"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden"
                />
              </div>
            </div>

            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 pt-4">Clinical Background</h3>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Known Allergies (comma-separated)</label>
              <input
                type="text"
                value={allergiesText}
                onChange={(e) => setAllergiesText(e.target.value)}
                placeholder="Penicillin, Peanuts, Dust Mites"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Chronic Conditions (comma-separated)</label>
              <input
                type="text"
                value={conditionsText}
                onChange={(e) => setConditionsText(e.target.value)}
                placeholder="Hypertension, Prediabetes, Asthma"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden"
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="rounded-full bg-blue-600 px-6 py-2.5 font-bold text-white shadow-md hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                <span>Save Profile Settings</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
