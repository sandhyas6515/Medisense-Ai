import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Loader2, Sparkles, X } from 'lucide-react';
import { reportsApi } from '../services/api';
import { MedicalReport } from '../types';

export const ReportUploader: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (report: MedicalReport) => void;
}> = ({ isOpen, onClose, onSuccess }) => {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const processUpload = async (customFileName?: string) => {
    setIsUploading(true);
    setProgress(15);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 25;
      });
    }, 300);

    try {
      const fileName = customFileName || (file ? file.name : 'Blood_Metabolic_Report.pdf');
      const newReport = await reportsApi.uploadReport(fileName);
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => {
        setIsUploading(false);
        onSuccess(newReport);
        onClose();
      }, 400);
    } catch (err) {
      clearInterval(interval);
      setIsUploading(false);
      alert('Upload failed. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <UploadCloud className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Upload Medical Report</h3>
              <p className="text-[11px] text-slate-500">Extract lab values via OCR & Groq AI engine</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drag & Drop Area */}
        <div className="mt-4">
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
              dragActive
                ? 'border-blue-500 bg-blue-50/50'
                : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/60'
            }`}
          >
            <UploadCloud className="h-10 w-10 text-blue-500 mb-2 animate-bounce" />
            <p className="text-xs font-semibold text-slate-800">
              Drag & drop your medical PDF or image here
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">Supports PDF, PNG, JPG (up to 15MB)</p>

            <label className="mt-3 cursor-pointer rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-colors">
              Browse Files
              <input type="file" accept=".pdf,image/*" className="hidden" onChange={handleChange} />
            </label>
          </div>

          {/* Selected File Card */}
          {file && (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/80 p-3">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-blue-600 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-800 truncate max-w-[200px]">
                    {file.name}
                  </p>
                  <p className="text-[10px] text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button
                onClick={() => setFile(null)}
                className="text-xs font-medium text-rose-600 hover:underline"
              >
                Remove
              </button>
            </div>
          )}

          {/* Quick Demo Sample Button */}
          <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-100 p-2.5">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>Or try with sample test report:</span>
            </div>
            <button
              onClick={() => processUpload('Sample_Comprehensive_Metabolic_Panel.pdf')}
              disabled={isUploading}
              className="rounded-lg bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700 transition-colors disabled:opacity-50"
            >
              Load Sample Report
            </button>
          </div>

          {/* Upload Progress Bar */}
          {isUploading && (
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1.5 font-medium">
                  <Loader2 className="h-3.5 w-3.5 text-blue-600 animate-spin" />
                  Analyzing parameters via OCR & Groq...
                </span>
                <span className="font-bold text-blue-600">{progress}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-teal-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="mt-6 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
          <button
            onClick={onClose}
            disabled={isUploading}
            className="rounded-full px-4 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => processUpload()}
            disabled={isUploading}
            className="rounded-full bg-blue-600 px-5 py-1.5 text-xs font-semibold text-white shadow-md hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            Analyze & Extract
          </button>
        </div>
      </div>
    </div>
  );
};
