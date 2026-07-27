import React, { useState, useEffect } from 'react';
import { medicationsApi } from '../services/api';
import { Medication } from '../types';
import { MedicationModal } from '../components/MedicationModal';
import {
  Pill,
  Plus,
  CheckCircle2,
  Clock,
  Trash2,
  Edit2,
  Search,
  Filter,
  Grid,
  List as ListIcon,
  AlertCircle,
  Bell
} from 'lucide-react';

export const MedicationsPage: React.FC = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editingMed, setEditingMed] = useState<Medication | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const fetchMeds = () => {
    setLoading(true);
    medicationsApi.getMedications()
      .then((data) => setMedications(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMeds();
  }, []);

  const handleToggleTaken = async (id: string) => {
    try {
      await medicationsApi.toggleTaken(id);
      fetchMeds();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this medication prescription?')) return;
    try {
      await medicationsApi.deleteMedication(id);
      fetchMeds();
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddOrUpdate = async (formData: Partial<Medication>) => {
    try {
      if (editingMed) {
        await medicationsApi.updateMedication(editingMed.id, formData);
      } else {
        await medicationsApi.addMedication(formData);
      }
      fetchMeds();
      setEditingMed(null);
    } catch (e) {
      console.error(e);
    }
  };

  const filteredMeds = medications.filter((m) => {
    const matchesSearch = m.medicineName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || m.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <Pill className="h-6 w-6 text-emerald-600" />
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Medication Management</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Track daily dosages, prescription durations, and automated reminder schedules
          </p>
        </div>

        <button
          onClick={() => {
            setEditingMed(null);
            setShowModal(true);
          }}
          className="rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md hover:bg-blue-700 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Medication</span>
        </button>
      </div>

      {/* Filter & Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search medication name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-slate-200 pl-8 pr-3 py-1.5 text-xs focus:border-blue-500 focus:outline-hidden"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-700 bg-white focus:outline-hidden"
          >
            <option value="all">All Prescriptions</option>
            <option value="active">Active Only</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex items-center gap-1 border border-slate-200 rounded-full p-1 bg-slate-50 self-start sm:self-auto">
          <button
            onClick={() => setViewMode('cards')}
            className={`rounded-full p-1.5 text-xs font-medium transition-all ${
              viewMode === 'cards' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'
            }`}
          >
            <Grid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`rounded-full p-1.5 text-xs font-medium transition-all ${
              viewMode === 'table' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'
            }`}
          >
            <ListIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Cards View */}
      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMeds.map((med) => (
            <div
              key={med.id}
              className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 font-bold shrink-0 border border-emerald-100">
                      <Pill className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{med.medicineName}</h3>
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                        {med.dosage}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingMed(med);
                        setShowModal(true);
                      }}
                      className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(med.id)}
                      className="rounded-full p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span><strong>Frequency:</strong> {med.frequency}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Bell className="h-3.5 w-3.5 text-slate-400" />
                    <span><strong>Reminder:</strong> {med.reminderTime || '08:00 AM'}</span>
                  </p>
                </div>

                {med.notes && (
                  <p className="mt-3 text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    💡 {med.notes}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Duration: {med.duration}
                </span>

                <button
                  onClick={() => handleToggleTaken(med.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all flex items-center gap-1.5 ${
                    med.takenToday
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-blue-600 text-white shadow-xs hover:bg-blue-700'
                  }`}
                >
                  <CheckCircle2 className={`h-3.5 w-3.5 ${med.takenToday ? 'text-emerald-600' : 'text-white'}`} />
                  <span>{med.takenToday ? 'Dose Taken Today' : 'Mark as Taken'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="p-4">Medicine Name</th>
                <th className="p-4">Dosage</th>
                <th className="p-4">Frequency</th>
                <th className="p-4">Reminder Time</th>
                <th className="p-4">Duration</th>
                <th className="p-4 text-right">Status / Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMeds.map((med) => (
                <tr key={med.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-4 font-bold text-slate-900">{med.medicineName}</td>
                  <td className="p-4 font-medium text-blue-600">{med.dosage}</td>
                  <td className="p-4">{med.frequency}</td>
                  <td className="p-4">{med.reminderTime || '08:00 AM'}</td>
                  <td className="p-4 text-slate-500">{med.duration}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleToggleTaken(med.id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold mr-2 ${
                        med.takenToday ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-600 text-white'
                      }`}
                    >
                      {med.takenToday ? 'Taken' : 'Mark Taken'}
                    </button>
                    <button onClick={() => handleDelete(med.id)} className="text-rose-600 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Medication Form Modal */}
      <MedicationModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingMed(null);
        }}
        onSubmit={handleAddOrUpdate}
        initialData={editingMed}
      />
    </div>
  );
};
