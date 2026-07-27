export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  bloodGroup?: string;
  allergies?: string[];
  chronicConditions?: string[];
  emergencyContact?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type ParameterStatus = 'normal' | 'high' | 'low' | 'warning' | 'critical';

export interface MedicalParameter {
  id: string;
  name: string;
  value: number | string;
  unit: string;
  referenceRange: string;
  status: ParameterStatus;
  category: 'Hematology' | 'Metabolic' | 'Lipid' | 'Cardiovascular' | 'Hormonal' | 'General';
  description?: string;
}

export interface MedicalEntity {
  name: string;
  category: string;
  confidence: number;
}

export interface HealthInsight {
  title: string;
  type: 'positive' | 'warning' | 'info' | 'critical';
  summary: string;
  recommendation: string;
}

export interface MedicalReport {
  id: string;
  userId: string;
  filename: string;
  fileSize?: string;
  fileType: string;
  extractedText: string;
  parameters: MedicalParameter[];
  entities: MedicalEntity[];
  insights: HealthInsight[];
  summary: string;
  riskScore: number; // 0 - 100
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: string[];
  flaggedCondition?: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  lastUpdated: string;
  messages: ChatMessage[];
}

export interface Medication {
  id: string;
  userId: string;
  medicineName: string;
  dosage: string;
  frequency: string; // e.g. "Twice daily after meals"
  duration: string; // e.g. "14 days"
  reminderTime?: string; // e.g. "08:00 AM, 08:00 PM"
  notes?: string;
  status: 'active' | 'completed' | 'paused';
  takenToday?: boolean;
  lastTakenAt?: string;
  createdAt: string;
}

export interface DashboardSummary {
  user: User;
  totalReports: number;
  recentAnalysisCount: number;
  activeMedicinesCount: number;
  healthScore: number; // 0 - 100
  healthStatusText: string;
  recentReports: MedicalReport[];
  upcomingMedications: Medication[];
  keyMetrics: {
    bloodPressure: { value: string; status: ParameterStatus; date: string };
    glucose: { value: string; status: ParameterStatus; date: string };
    heartRate: { value: string; status: ParameterStatus; date: string };
    cholesterol: { value: string; status: ParameterStatus; date: string };
  };
}
