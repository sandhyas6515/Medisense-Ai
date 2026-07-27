import axios from 'axios';
import {
  AuthResponse,
  User,
  MedicalReport,
  ChatSession,
  ChatMessage,
  Medication,
  DashboardSummary
} from '../types';

const API_BASE_URL = '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Intercept requests to add Auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('medisense_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  register: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const res = await api.post<AuthResponse>('/auth/register', { name, email, password });
    return res.data;
  },
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const res = await api.post<AuthResponse>('/auth/login', { email, password });
    return res.data;
  },
  getCurrentUser: async (): Promise<User> => {
    const res = await api.get<User>('/auth/me');
    return res.data;
  }
};

export const reportsApi = {
  getReports: async (): Promise<MedicalReport[]> => {
    const res = await api.get<MedicalReport[]>('/reports');
    return res.data;
  },
  getReportById: async (id: string): Promise<MedicalReport> => {
    const res = await api.get<MedicalReport>(`/reports/${id}`);
    return res.data;
  },
  uploadReport: async (filename: string, extractedTextCustom?: string): Promise<MedicalReport> => {
    const res = await api.post<MedicalReport>('/reports/upload', {
      filename,
      extractedTextCustom
    });
    return res.data;
  }
};

export const chatApi = {
  createSession: async (title?: string): Promise<ChatSession> => {
    const res = await api.post<ChatSession>('/chat/session', { title });
    return res.data;
  },
  getSessions: async (): Promise<ChatSession[]> => {
    const res = await api.get<ChatSession[]>('/chat/sessions');
    return res.data;
  },
  getSessionById: async (id: string): Promise<ChatSession> => {
    const res = await api.get<ChatSession>(`/chat/${id}`);
    return res.data;
  },
  sendMessage: async (chat_id: string, message: string): Promise<{ answer: string; sources?: string[]; message: ChatMessage; sessionId: string }> => {
    const res = await api.post('/chat/message', { chat_id, message });
    return res.data;
  }
};

export const medicationsApi = {
  getMedications: async (): Promise<Medication[]> => {
    const res = await api.get<Medication[]>('/medications');
    return res.data;
  },
  addMedication: async (medication: Partial<Medication>): Promise<Medication> => {
    const res = await api.post<Medication>('/medications', medication);
    return res.data;
  },
  updateMedication: async (id: string, medication: Partial<Medication>): Promise<Medication> => {
    const res = await api.put<Medication>(`/medications/${id}`, medication);
    return res.data;
  },
  toggleTaken: async (id: string): Promise<Medication> => {
    const res = await api.post<Medication>(`/medications/${id}/take`);
    return res.data;
  },
  deleteMedication: async (id: string): Promise<{ message: string }> => {
    const res = await api.delete(`/medications/${id}`);
    return res.data;
  }
};

export const dashboardApi = {
  getSummary: async (): Promise<DashboardSummary> => {
    const res = await api.get<DashboardSummary>('/dashboard');
    return res.data;
  },
  getHealthStatus: async (): Promise<{ status: string; groq_configured: boolean; gemini_configured: boolean; timestamp: string }> => {
    const res = await api.get('/health');
    return res.data;
  }
};
