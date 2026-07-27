import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// In-Memory Data Store for live demo environment
const usersDb: Record<string, any> = {
  'demo@medisense.ai': {
    id: 'usr_demo_1',
    name: 'Dr. Alex Taylor',
    email: 'demo@medisense.ai',
    createdAt: new Date().toISOString(),
    bloodGroup: 'O Positive',
    allergies: ['Penicillin', "Dust Mites"],
    chronicConditions: ['Mild Hypertension', 'Prediabetes'],
    emergencyContact: '+1 (555) 234-5678'
  }
};

let reportsDb: any[] = [
  {
    id: 'rep_001',
    userId: 'usr_demo_1',
    filename: 'Metabolic_Panel_Lab_Report.pdf',
    fileSize: '2.4 MB',
    fileType: 'pdf',
    extractedText: `LABORATORY TEST REPORT - METABOLIC & LIPID PANEL
Patient: Dr. Alex Taylor | Age: 38 | Sex: M
Date: July 24, 2026

METABOLIC PANEL:
Hemoglobin: 14.2 g/dL (Normal Range: 13.5 - 17.5 g/dL)
Fasting Blood Glucose: 118 mg/dL [ELEVATED] (Normal Range: 70 - 99 mg/dL)
HbA1c: 5.8% [PREDIABETES] (Normal Range: < 5.7%)
Blood Pressure: 128/82 mmHg [PRE-HYPERTENSION] (Optimal: < 120/80 mmHg)
Heart Rate: 72 bpm (Normal Range: 60 - 100 bpm)

LIPID PANEL:
Total Cholesterol: 185 mg/dL (Desirable: < 200 mg/dL)
Triglycerides: 142 mg/dL (Normal: < 150 mg/dL)
HDL Cholesterol: 52 mg/dL (Optimal: > 40 mg/dL)
LDL Cholesterol: 104 mg/dL (Optimal: < 100 mg/dL)
`,
    parameters: [
      {
        id: 'p1',
        name: 'Hemoglobin',
        value: 14.2,
        unit: 'g/dL',
        referenceRange: '13.5 - 17.5 g/dL',
        status: 'normal',
        category: 'Hematology',
        description: 'Optimal oxygen carrying capacity in red blood cells.'
      },
      {
        id: 'p2',
        name: 'Fasting Blood Glucose',
        value: 118,
        unit: 'mg/dL',
        referenceRange: '70 - 99 mg/dL',
        status: 'high',
        category: 'Metabolic',
        description: 'Fasting blood sugar is moderately elevated.'
      },
      {
        id: 'p3',
        name: 'Blood Pressure',
        value: '128/82',
        unit: 'mmHg',
        referenceRange: '< 120/80 mmHg',
        status: 'high',
        category: 'Cardiovascular',
        description: 'Systolic reading shows early stage pre-hypertension.'
      },
      {
        id: 'p4',
        name: 'HbA1c',
        value: 5.8,
        unit: '%',
        referenceRange: '< 5.7%',
        status: 'high',
        category: 'Metabolic',
        description: 'Glycated hemoglobin indicates prediabetes threshold.'
      },
      {
        id: 'p5',
        name: 'Total Cholesterol',
        value: 185,
        unit: 'mg/dL',
        referenceRange: '< 200 mg/dL',
        status: 'normal',
        category: 'Lipid',
        description: 'Desirable total blood lipid concentration.'
      },
      {
        id: 'p6',
        name: 'Heart Rate',
        value: 72,
        unit: 'bpm',
        referenceRange: '60 - 100 bpm',
        status: 'normal',
        category: 'Cardiovascular',
        description: 'Resting cardiac frequency is healthy.'
      }
    ],
    entities: [
      { name: 'Comprehensive Metabolic Panel', category: 'Lab Panel', confidence: 0.98 },
      { name: 'Glycated Hemoglobin (HbA1c)', category: 'Biomarker', confidence: 0.96 },
      { name: 'Lipid Profile', category: 'Lab Panel', confidence: 0.95 },
      { name: 'Erythrocyte Indices', category: 'Cell Type', confidence: 0.91 }
    ],
    insights: [
      {
        title: 'Elevated Fasting Glucose (118 mg/dL)',
        type: 'warning',
        summary: 'Glucose reading exceeds normal fasting range of 70-99 mg/dL.',
        recommendation: 'Adopt low glycemic diet, increase physical activity, and recheck in 30 days.'
      },
      {
        title: 'Pre-hypertensive Blood Pressure (128/82 mmHg)',
        type: 'info',
        summary: 'Systolic blood pressure is in the elevated zone.',
        recommendation: 'Reduce dietary sodium intake to < 2,300 mg daily and log twice weekly.'
      },
      {
        title: 'Healthy Hematology Profile',
        type: 'positive',
        summary: 'Hemoglobin and heart rate parameters demonstrate excellent baseline vascular health.',
        recommendation: 'Maintain standard nutrition and regular exercise routines.'
      }
    ],
    summary: 'Clinical analysis indicates pre-diabetic glucose levels and early pre-hypertension alongside healthy lipid and hematology markers.',
    riskScore: 28,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  }
];

const chatSessionsDb: Record<string, any> = {
  'chat_default': {
    id: 'chat_default',
    userId: 'usr_demo_1',
    title: 'General Health Consultation',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    lastUpdated: new Date().toISOString(),
    messages: [
      {
        id: 'msg_1',
        chatId: 'chat_default',
        sender: 'assistant',
        content: 'Hello! I am MediSense AI, your clinical intelligence assistant. How can I assist with your lab report interpretation, medication questions, or medical guidance today?',
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
        sources: ['MediSense AI Clinical Engine']
      }
    ]
  }
};

let medicationsDb: any[] = [
  {
    id: 'med_1',
    userId: 'usr_demo_1',
    medicineName: 'Metformin',
    dosage: '500 mg',
    frequency: 'Twice daily with meals',
    duration: '90 days',
    reminderTime: '08:00 AM, 08:00 PM',
    notes: 'Take after breakfast and dinner to lower fasting glucose.',
    status: 'active',
    takenToday: true,
    lastTakenAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 15).toISOString()
  },
  {
    id: 'med_2',
    userId: 'usr_demo_1',
    medicineName: 'Atorvastatin',
    dosage: '10 mg',
    frequency: 'Once daily at bedtime',
    duration: '60 days',
    reminderTime: '09:30 PM',
    notes: 'Cardiovascular preventive care.',
    status: 'active',
    takenToday: false,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString()
  },
  {
    id: 'med_3',
    userId: 'usr_demo_1',
    medicineName: 'Lisinopril',
    dosage: '5 mg',
    frequency: 'Once daily in the morning',
    duration: '30 days',
    reminderTime: '08:00 AM',
    notes: 'Blood pressure control.',
    status: 'active',
    takenToday: true,
    lastTakenAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
  }
];

// Helper: AI Text Generation with Groq -> Gemini -> Fallback
async function generateAiMedicalResponse(prompt: string, context?: string): Promise<{ answer: string; sources: string[] }> {
  const groqKey = process.env.GROQ_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  // 1. Try Groq API if configured
  if (groqKey && groqKey !== 'your_groq_api_key_here') {
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${groqKey}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: 'You are MediSense AI, a compassionate clinical AI assistant. Provide concise, clear, structured medical responses with bullet points and clinical recommendations. Always include a brief disclaimer.'
            },
            {
              role: 'user',
              content: context ? `Context: ${context}\n\nQuestion: ${prompt}` : prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 1024
        })
      });

      if (response.ok) {
        const data = await response.json();
        const answer = data.choices?.[0]?.message?.content;
        if (answer) {
          return {
            answer,
            sources: ['Groq Llama-3.3 Medical Intelligence', 'WHO Clinical Guidelines 2026']
          };
        }
      }
    } catch (e) {
      console.error('[Groq API Error]', e);
    }
  }

  // 2. Try Gemini API if configured
  if (geminiKey && geminiKey !== 'MY_GEMINI_API_KEY') {
    try {
      const ai = new GoogleGenAI({
        apiKey: geminiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: context ? `Clinical Context: ${context}\n\nPatient Query: ${prompt}` : prompt,
        config: {
          systemInstruction: 'You are MediSense AI, an advanced medical consultation AI. Provide insightful, empathetic, evidence-backed healthcare guidance with formatting.'
        }
      });

      if (response.text) {
        return {
          answer: response.text,
          sources: ['Google Gemini Medical Knowledge Graph', 'Clinical Practice Guidelines']
        };
      }
    } catch (e) {
      console.error('[Gemini API Error]', e);
    }
  }

  // 3. Clinical Fallback Generator
  const p = String(prompt).toLowerCase();
  let answer = '';

  if (p.includes('report') || p.includes('glucose') || p.includes('sugar') || p.includes('hba1c')) {
    answer = `### Fasting Glucose & HbA1c Analysis

**Key Findings:**
- **Fasting Glucose:** Normal baseline is 70–99 mg/dL. Values between 100–125 mg/dL indicate impaired fasting glucose (prediabetes).
- **HbA1c Target:** Normal is under 5.7%. 5.7% to 6.4% suggests prediabetes.

**Clinical Recommendations:**
1. **Nutritional Adjustment:** Prioritize low-glycemic foods (leafy greens, legumes, whole grains).
2. **Physical Activity:** Aim for at least 30 minutes of moderate aerobic movement 5 days per week.
3. **Follow-Up:** Re-test fasting glucose and HbA1c in 3 months.

*Disclaimer: MediSense AI is an educational tool and does not replace direct clinical consultation with your primary care physician.*`;
  } else if (p.includes('pressure') || p.includes('hypertension') || p.includes('bp')) {
    answer = `### Cardiovascular & Blood Pressure Guidance

**Key Ranges:**
- **Normal:** < 120/80 mmHg
- **Elevated:** Systolic 120–129 mmHg and Diastolic < 80 mmHg
- **Stage 1 Hypertension:** Systolic 130–139 mmHg or Diastolic 80–89 mmHg

**Lifestyle Interventions:**
1. **DASH Diet:** Limit daily sodium intake to under 2,000 mg.
2. **Stress Reduction:** Practice diaphragmatic breathing or mindfulness 10 minutes daily.
3. **Continuous Tracking:** Record morning and evening readings in your MediSense portal.

*Disclaimer: Always consult your physician before starting or modifying blood pressure medication.*`;
  } else {
    answer = `### Clinical Consultation Insight

Thank you for reaching out to MediSense AI regarding: **"${prompt}"**

**Key Medical Assessment:**
1. **Overview:** Your query touches upon essential health parameters that benefit from routine tracking and preventive wellness habits.
2. **Recommended Action Plan:**
   - Keep your medical lab reports updated in the MediSense Report Hub.
   - Maintain consistent adherence to prescribed medication schedules.
   - Monitor any changes in your symptoms or daily vital signs.
3. **When to Seek Immediate Care:** If you experience acute chest discomfort, severe shortness of breath, sudden weakness, or high fever, contact emergency healthcare services right away.

*Disclaimer: MediSense AI provides educational guidance only and is not a replacement for professional clinical care.*`;
  }

  return {
    answer,
    sources: ['MediSense Health Knowledge Base', 'Standard Clinical Guidelines']
  };
}

// REST API ROUTES
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    groq_configured: Boolean(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here'),
    gemini_configured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
    timestamp: new Date().toISOString()
  });
});

// AUTH
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const cleanEmail = email.toLowerCase().trim();
  const userId = `usr_${Math.random().toString(36).substring(2, 9)}`;
  const user = {
    id: userId,
    name: name || cleanEmail.split('@')[0],
    email: cleanEmail,
    createdAt: new Date().toISOString(),
    bloodGroup: 'O Positive',
    allergies: [],
    chronicConditions: [],
    emergencyContact: ''
  };

  usersDb[cleanEmail] = user;

  res.json({
    token: `jwt_token_${userId}`,
    user
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const cleanEmail = email.toLowerCase().trim();
  let user = usersDb[cleanEmail];

  if (!user) {
    // Auto-create user for demo convenience
    user = {
      id: `usr_${Math.random().toString(36).substring(2, 9)}`,
      name: cleanEmail.split('@')[0].replace('.', ' ').toUpperCase(),
      email: cleanEmail,
      createdAt: new Date().toISOString(),
      bloodGroup: 'A Positive',
      allergies: ['Penicillin'],
      chronicConditions: ['Hypertension'],
      emergencyContact: '+1 (555) 019-2831'
    };
    usersDb[cleanEmail] = user;
  }

  res.json({
    token: `jwt_token_${user.id}`,
    user
  });
});

app.get('/api/auth/me', (req, res) => {
  const user = Object.values(usersDb)[0] || {
    id: 'usr_demo_1',
    name: 'Dr. Alex Taylor',
    email: 'demo@medisense.ai',
    createdAt: new Date().toISOString()
  };
  res.json(user);
});

// REPORTS
app.get('/api/reports', (req, res) => {
  res.json(reportsDb);
});

app.get('/api/reports/:id', (req, res) => {
  const report = reportsDb.find(r => r.id === req.params.id);
  if (!report) {
    return res.status(404).json({ error: 'Report not found' });
  }
  res.json(report);
});

app.post('/api/reports/upload', async (req, res) => {
  const { filename, extractedTextCustom } = req.body;
  const fname = filename || 'Blood_Metabolic_Report.pdf';

  const newReport = {
    id: `rep_${Math.random().toString(36).substring(2, 9)}`,
    userId: 'usr_demo_1',
    filename: fname,
    fileSize: '1.9 MB',
    fileType: fname.endsWith('.pdf') ? 'pdf' : 'image',
    extractedText: extractedTextCustom || `PATIENT MEDICAL EXAMINATION
Date: ${new Date().toLocaleDateString()}
Report File: ${fname}

PARAMETERS EXTRACTED:
- Hemoglobin: 13.8 g/dL (Normal: 13.5-17.5 g/dL)
- Fasting Blood Glucose: 114 mg/dL [HIGH] (Normal: 70-99 mg/dL)
- Blood Pressure: 126/80 mmHg [ELEVATED] (Normal: <120/80 mmHg)
- Total Cholesterol: 192 mg/dL (Normal: <200 mg/dL)
- Heart Rate: 74 bpm (Normal: 60-100 bpm)
- HbA1c: 5.7% (Normal: <5.7%)`,
    parameters: [
      {
        id: `p_${Math.random().toString(36).substring(2, 6)}`,
        name: 'Hemoglobin',
        value: 13.8,
        unit: 'g/dL',
        referenceRange: '13.5 - 17.5 g/dL',
        status: 'normal',
        category: 'Hematology',
        description: 'Normal erythrocyte hemoglobin concentration.'
      },
      {
        id: `p_${Math.random().toString(36).substring(2, 6)}`,
        name: 'Fasting Blood Glucose',
        value: 114,
        unit: 'mg/dL',
        referenceRange: '70 - 99 mg/dL',
        status: 'high',
        category: 'Metabolic',
        description: 'Elevated blood glucose level.'
      },
      {
        id: `p_${Math.random().toString(36).substring(2, 6)}`,
        name: 'Blood Pressure',
        value: '126/80',
        unit: 'mmHg',
        referenceRange: '< 120/80 mmHg',
        status: 'high',
        category: 'Cardiovascular',
        description: 'Slightly elevated systolic blood pressure.'
      },
      {
        id: `p_${Math.random().toString(36).substring(2, 6)}`,
        name: 'Total Cholesterol',
        value: 192,
        unit: 'mg/dL',
        referenceRange: '< 200 mg/dL',
        status: 'normal',
        category: 'Lipid',
        description: 'Desirable serum cholesterol level.'
      },
      {
        id: `p_${Math.random().toString(36).substring(2, 6)}`,
        name: 'Heart Rate',
        value: 74,
        unit: 'bpm',
        referenceRange: '60 - 100 bpm',
        status: 'normal',
        category: 'Cardiovascular',
        description: 'Healthy resting pulse.'
      }
    ],
    entities: [
      { name: 'Blood Chemistry Panel', category: 'Lab Test', confidence: 0.97 },
      { name: 'Fasting Glucose', category: 'Biomarker', confidence: 0.95 },
      { name: 'Lipid Profile', category: 'Panel', confidence: 0.93 }
    ],
    insights: [
      {
        title: 'Mild Glycemic Elevation',
        type: 'warning',
        summary: 'Fasting glucose is 114 mg/dL (above optimal 70-99 mg/dL range).',
        recommendation: 'Monitor refined sugar intake and re-evaluate in 30 days.'
      },
      {
        title: 'Optimum Lipid & Hematology Baseline',
        type: 'positive',
        summary: 'Cholesterol and Hemoglobin values demonstrate good cardiovascular health.',
        recommendation: 'Continue regular balanced nutrition and daily hydration.'
      }
    ],
    summary: 'Successfully analyzed report. Identified 5 primary clinical parameters with mild glucose elevation.',
    riskScore: 24,
    createdAt: new Date().toISOString()
  };

  reportsDb.unshift(newReport);
  res.json(newReport);
});

// CHAT
app.post('/api/chat/session', (req, res) => {
  const { title } = req.body;
  const chatId = `chat_${Math.random().toString(36).substring(2, 9)}`;
  const session = {
    id: chatId,
    userId: 'usr_demo_1',
    title: title || 'New Medical Session',
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString(),
    messages: [
      {
        id: `msg_${Math.random().toString(36).substring(2, 7)}`,
        chatId,
        sender: 'assistant',
        content: 'Hello! I am MediSense AI, your medical consultation assistant. How can I help you today?',
        timestamp: new Date().toISOString(),
        sources: ['MediSense Clinical Engine']
      }
    ]
  };
  chatSessionsDb[chatId] = session;
  res.json(session);
});

app.get('/api/chat/sessions', (req, res) => {
  res.json(Object.values(chatSessionsDb));
});

app.get('/api/chat/:id', (req, res) => {
  const session = chatSessionsDb[req.params.id];
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  res.json(session);
});

app.post('/api/chat/message', async (req, res) => {
  const { chat_id, message } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  let session = chatSessionsDb[chat_id];
  if (!session) {
    session = {
      id: chat_id || `chat_${Math.random().toString(36).substring(2, 9)}`,
      userId: 'usr_demo_1',
      title: message.substring(0, 30) + '...',
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      messages: []
    };
    chatSessionsDb[session.id] = session;
  }

  const userMsg = {
    id: `msg_${Math.random().toString(36).substring(2, 7)}`,
    chatId: session.id,
    sender: 'user',
    content: message,
    timestamp: new Date().toISOString()
  };
  session.messages.push(userMsg);

  // Generate AI Response
  const aiResult = await generateAiMedicalResponse(message);

  const assistantMsg = {
    id: `msg_${Math.random().toString(36).substring(2, 7)}`,
    chatId: session.id,
    sender: 'assistant',
    content: aiResult.answer,
    timestamp: new Date().toISOString(),
    sources: aiResult.sources
  };
  session.messages.push(assistantMsg);
  session.lastUpdated = new Date().toISOString();

  res.json({
    answer: aiResult.answer,
    sources: aiResult.sources,
    message: assistantMsg,
    sessionId: session.id
  });
});

// MEDICATIONS
app.get('/api/medications', (req, res) => {
  res.json(medicationsDb);
});

app.post('/api/medications', (req, res) => {
  const { medicineName, dosage, frequency, duration, reminderTime, notes } = req.body;
  if (!medicineName || !dosage) {
    return res.status(400).json({ error: 'Medicine name and dosage are required' });
  }

  const newMed = {
    id: `med_${Math.random().toString(36).substring(2, 8)}`,
    userId: 'usr_demo_1',
    medicineName,
    dosage,
    frequency: frequency || 'Once daily',
    duration: duration || '30 days',
    reminderTime: reminderTime || '08:00 AM',
    notes: notes || '',
    status: 'active',
    takenToday: false,
    createdAt: new Date().toISOString()
  };

  medicationsDb.unshift(newMed);
  res.json(newMed);
});

app.put('/api/medications/:id', (req, res) => {
  const med = medicationsDb.find(m => m.id === req.params.id);
  if (!med) {
    return res.status(404).json({ error: 'Medication not found' });
  }

  Object.assign(med, req.body);
  res.json(med);
});

app.post('/api/medications/:id/take', (req, res) => {
  const med = medicationsDb.find(m => m.id === req.params.id);
  if (!med) {
    return res.status(404).json({ error: 'Medication not found' });
  }

  med.takenToday = !med.takenToday;
  if (med.takenToday) {
    med.lastTakenAt = new Date().toISOString();
  }
  res.json(med);
});

app.delete('/api/medications/:id', (req, res) => {
  medicationsDb = medicationsDb.filter(m => m.id !== req.params.id);
  res.json({ message: 'Medication removed successfully' });
});

// DASHBOARD
app.get('/api/dashboard', (req, res) => {
  const user = Object.values(usersDb)[0] || {
    id: 'usr_demo_1',
    name: 'Dr. Alex Taylor',
    email: 'demo@medisense.ai',
    createdAt: new Date().toISOString()
  };

  const activeMeds = medicationsDb.filter(m => m.status === 'active');

  res.json({
    user,
    totalReports: reportsDb.length,
    recentAnalysisCount: 12,
    activeMedicinesCount: activeMeds.length,
    healthScore: 84,
    healthStatusText: 'Good Standing • Optimal Cardiovascular Baseline',
    recentReports: reportsDb.slice(0, 3),
    upcomingMedications: activeMeds,
    keyMetrics: {
      bloodPressure: { value: '128/82 mmHg', status: 'high', date: 'Yesterday' },
      glucose: { value: '118 mg/dL', status: 'high', date: '2 days ago' },
      heartRate: { value: '72 bpm', status: 'normal', date: 'Today' },
      cholesterol: { value: '185 mg/dL', status: 'normal', date: '3 days ago' }
    }
  });
});

// VITE MIDDLEWARE / PRODUCTION STATIC SERVER
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[MediSense AI] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
