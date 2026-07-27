import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Bot,
  FileSpreadsheet,
  Pill,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Activity,
  CheckCircle2,
  Lock,
  Cpu,
  Zap,
  Users
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-teal-500 to-emerald-400 text-white shadow-md">
              <HeartPulse className="h-6 w-6" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              MediSense <span className="text-emerald-600 font-extrabold text-sm px-1.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">AI</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How It Works</a>
            <a href="#ai-benefits" className="hover:text-blue-600 transition-colors">AI Engine</a>
            <a href="#security" className="hover:text-blue-600 transition-colors">Security</a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-blue-600 px-5 py-1.5 text-xs font-semibold text-white shadow-md hover:bg-blue-700 transition-colors flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 bg-gradient-to-b from-white via-blue-50/30 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold text-blue-700 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span>Next-Generation Clinical Decision Support Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
            AI-Powered Medical Report Analysis & Clinical Intelligence
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Extract medical lab parameters instantly, receive evidence-backed health insights, track medication schedules, and consult with our Groq-powered AI clinical assistant.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/register"
              className="w-full sm:w-auto rounded-full bg-blue-600 px-8 py-3 text-sm font-bold text-white shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            >
              <span>Launch Demo Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all"
            >
              View How It Works
            </a>
          </div>

          {/* Hero Feature Badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Groq Llama 3.3 Clinical Model
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" /> OCR Lab Parameter Extraction
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" /> HIPAA Compliant Architecture
            </span>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Platform Core Modules</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Complete Medical Intelligence Ecosystem
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Designed for patients and healthcare professionals seeking structured clinical insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-3xl border border-slate-200/80 bg-slate-50/50 p-6 hover:shadow-lg transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white mb-4 shadow-md">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">OCR Report Extraction</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Upload PDF lab reports or images. Automatically extract Glucose, Hemoglobin, BP, Cholesterol, and HbA1c values with reference range indicators.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-slate-50/50 p-6 hover:shadow-lg transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white mb-4 shadow-md">
                <Bot className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">AI Medical Assistant</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Conversational ChatGPT-style interface powered by Groq Llama 3.3 for immediate clinical explanations, symptom triage, and medical sources.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-slate-50/50 p-6 hover:shadow-lg transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white mb-4 shadow-md">
                <Pill className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Medication Management</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Log prescriptions, track daily adherence, trigger dosage reminders, and manage active vs completed medication histories.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-slate-50/50 p-6 hover:shadow-lg transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white mb-4 shadow-md">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Health Analytics Index</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Overall health score algorithm evaluating cardiovascular risk, metabolic baseline, and chronic condition profiles in real time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Privacy Section */}
      <section id="security" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400 mb-4">
                <ShieldCheck className="h-4 w-4" />
                <span>Enterprise Data Security</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Privacy First. End-to-End Encryption & Compliance.
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-4 leading-relaxed">
                MediSense AI safeguards sensitive health information using zero-trust token authentication, isolated server-side API processing, and strict HIPAA compliance standards.
              </p>

              <div className="mt-6 space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Lock className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Server-Side Groq / Gemini API key protection (Never exposed to browser)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Secure JWT Session tokens & encrypted local persistence</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Docker containerized REST architecture ready for Cloud deployment</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-2xl relative">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold text-white">Data Privacy Protection</p>
                      <p className="text-[10px] text-slate-400">256-bit AES Encryption</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800">ACTIVE</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <Cpu className="h-5 w-5 text-blue-400" />
                    <div>
                      <p className="text-xs font-bold text-white">AI Engine Gateway</p>
                      <p className="text-[10px] text-slate-400">Groq REST Proxy Endpoint</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-blue-400 bg-blue-950 px-2 py-0.5 rounded-full border border-blue-800">VERIFIED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-teal-600 to-emerald-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to Test MediSense AI?</h2>
          <p className="mt-3 text-xs sm:text-sm text-blue-100 max-w-xl mx-auto">
            Experience complete medical report parameter extraction and Groq AI clinical assistance in action.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/register"
              className="rounded-full bg-white px-8 py-3 text-xs font-bold text-blue-700 shadow-lg hover:bg-slate-100 transition-all"
            >
              Start Free Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
