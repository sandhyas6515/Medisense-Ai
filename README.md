# MediSense AI - Clinical Intelligence Platform

MediSense AI is a full-stack, AI-powered healthcare assistant platform designed for medical report analysis, parameter extraction, medication management, and AI medical consultations.

## Features
- **Medical Report Extraction**: PDF & image lab report analysis, parameters extraction (Hemoglobin, Fasting Blood Glucose, Blood Pressure, Cholesterol, Heart Rate, HbA1c), reference range evaluation.
- **AI Medical Chat Assistant**: Powered by Groq Llama-3.3 / Gemini AI with evidence-based sources and clinical decision guidelines.
- **Medication Management**: Dosage schedules, active medications tracking, daily reminder status, and compliance logging.
- **Health Analytics Dashboard**: Health score index, vital signs summary, risk score, and real-time medical insights.
- **JWT Authentication & Profile Management**: Secure token authentication, health conditions profile, and clinical preferences.

## Architecture & Tech Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, React Router DOM, TanStack Query, Axios, Lucide Icons, Motion.
- **Backend**: Express (Node.js Port 3000 container) + FastAPI Python backend (`backend/app`).
- **AI Engine**: Groq API / Google Gemini API server-side integration.

## Local Execution (Full Stack)
```bash
# Install dependencies
npm install

# Run application (Express REST server + Vite Frontend on Port 3000)
npm run dev
```

## Running Python FastAPI Backend via Docker
```bash
cd backend
docker build -t medisense-backend .
docker run -p 8000:8000 --env-file ../.env medisense-backend
```
Access OpenAPI docs at `http://localhost:8000/docs`.
