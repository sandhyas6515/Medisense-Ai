import React, { useState } from 'react';
import { Pill, X } from 'lucide-react';
import { Medication } from '../types';

export const MedicationModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (medData: Partial<Medication>) => void;
  initialData?: Medication | null;
}> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [medicineName, setMedicineName] = useState(initialData?.medicineName || '');
  const [dosage, setDosage] = useState(initialData?.dosage || '');
  const [frequency, setFrequency] = useState(initialData?.frequency || 'Once daily in the morning');
  const [duration, setDuration] = useState(initialData?.duration || '30 days');
  const [reminderTime, setReminderTime] = useState(initialData?.reminderTime || '08:00 AM');
  const [notes, setNotes] = useState(initialData?.notes || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicineName || !dosage) {
      alert('Please fill in medicine name and dosage.');
      return;
    }
    onSubmit({
      medicineName,
      dosage,
      frequency,
      duration,
      reminderTime,
      notes
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Pill className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {initialData ? 'Edit Medication' : 'Add New Medication'}
              </h3>
              <p className="text-[11px] text-slate-500">Configure dosage schedule and reminders</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Medicine Name *</label>
            <input
              type="text"
              placeholder="e.g. Metformin, Amoxicillin, Lisinopril"
              value={medicineName}
              onChange={(e) => setMedicineName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Dosage *</label>
              <input
                type="text"
                placeholder="e.g. 500 mg, 10 mg, 2 puffs"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Duration</label>
              <input
                type="text"
                placeholder="e.g. 14 days, 30 days"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Frequency</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden bg-white"
            >
              <option value="Once daily in the morning">Once daily in the morning</option>
              <option value="Once daily at bedtime">Once daily at bedtime</option>
              <option value="Twice daily after meals">Twice daily after meals</option>
              <option value="Three times daily">Three times daily</option>
              <option value="Every 8 hours as needed">Every 8 hours as needed</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Reminder Schedule</label>
            <input
              type="text"
              placeholder="e.g. 08:00 AM, 08:00 PM"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Instructions / Notes</label>
            <textarea
              placeholder="e.g. Take with food or glass of water."
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-2.5 text-slate-800 focus:border-blue-500 focus:outline-hidden resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-1.5 text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-blue-600 px-5 py-1.5 font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
            >
              {initialData ? 'Update Medication' : 'Save Medication'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
