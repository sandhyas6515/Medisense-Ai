import React from 'react';
import { MedicalParameter } from '../types';
import { CheckCircle, AlertTriangle, ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

export const ParameterCard: React.FC<{ parameter: MedicalParameter }> = ({ parameter }) => {
  const isNormal = parameter.status === 'normal';
  const isHigh = parameter.status === 'high';
  const isLow = parameter.status === 'low';

  const getStatusBadge = () => {
    if (isNormal) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
          <CheckCircle className="h-3 w-3 text-emerald-600" />
          Optimal
        </span>
      );
    }
    if (isHigh) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 border border-amber-200">
          <ArrowUpRight className="h-3 w-3 text-amber-600" />
          Elevated
        </span>
      );
    }
    if (isLow) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 border border-blue-200">
          <ArrowDownRight className="h-3 w-3 text-blue-600" />
          Low
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 border border-slate-200">
        <Info className="h-3 w-3 text-slate-600" />
        {parameter.status}
      </span>
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            {parameter.category}
          </span>
          <h4 className="text-xs font-bold text-slate-800">{parameter.name}</h4>
        </div>
        {getStatusBadge()}
      </div>

      <div className="my-2 flex items-baseline gap-1.5">
        <span className="text-xl font-extrabold text-slate-900 tracking-tight">
          {parameter.value}
        </span>
        <span className="text-xs font-medium text-slate-500">{parameter.unit}</span>
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span>Reference: <strong className="text-slate-700 font-medium">{parameter.referenceRange}</strong></span>
      </div>

      {parameter.description && (
        <p className="mt-2 text-[11px] text-slate-500 leading-snug bg-slate-50 p-2 rounded-xl border border-slate-100">
          {parameter.description}
        </p>
      )}
    </div>
  );
};
