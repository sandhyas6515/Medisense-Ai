import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { chatApi } from '../services/api';
import { ChatSession, ChatMessage } from '../types';
import {
  Bot,
  User,
  Send,
  Plus,
  Loader2,
  Sparkles,
  ShieldCheck,
  Copy,
  Check,
  Cpu,
  Trash2,
  AlertCircle,
  MessageSquare
} from 'lucide-react';

export const ChatPage: React.FC = () => {
  const location = useLocation();
  const initialPromptFromNav = (location.state as any)?.initialPrompt;

  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchSessions = async () => {
    try {
      const data = await chatApi.getSessions();
      setSessions(data);
      if (data.length > 0 && !currentSession) {
        setCurrentSession(data[0]);
      } else if (data.length === 0) {
        handleCreateNewChat();
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [currentSession?.messages, loading]);

  useEffect(() => {
    if (initialPromptFromNav && currentSession) {
      handleSendMessage(initialPromptFromNav);
    }
  }, [initialPromptFromNav]);

  const handleCreateNewChat = async () => {
    try {
      const newSession = await chatApi.createSession('Medical Consultation');
      setSessions((prev) => [newSession, ...prev]);
      setCurrentSession(newSession);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = textToSend || inputMessage;
    if (!messageText.trim() || !currentSession || loading) return;

    setInputMessage('');
    setLoading(true);

    // Optimistic user message update
    const tempUserMsg: ChatMessage = {
      id: `temp_${Date.now()}`,
      chatId: currentSession.id,
      sender: 'user',
      content: messageText,
      timestamp: new Date().toISOString()
    };

    const updatedSession = {
      ...currentSession,
      messages: [...currentSession.messages, tempUserMsg]
    };
    setCurrentSession(updatedSession);

    try {
      const result = await chatApi.sendMessage(currentSession.id, messageText);
      
      const assistantMsg: ChatMessage = {
        id: result.message.id || `msg_${Date.now()}`,
        chatId: currentSession.id,
        sender: 'assistant',
        content: result.answer,
        timestamp: new Date().toISOString(),
        sources: result.sources || ['Groq Llama-3.3 Medical Intelligence']
      };

      setCurrentSession((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          messages: prev.messages.map((m) => (m.id === tempUserMsg.id ? tempUserMsg : m)).concat(assistantMsg)
        };
      });
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        chatId: currentSession.id,
        sender: 'assistant',
        content: 'I encountered an issue connecting to the clinical API. Please try again or check your backend keys.',
        timestamp: new Date().toISOString()
      };
      setCurrentSession((prev) => (prev ? { ...prev, messages: [...prev.messages, errorMsg] } : null));
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const promptChips = [
    'What does a fasting glucose of 118 mg/dL mean?',
    'Is Metformin 500mg safe to take with Atorvastatin?',
    'Explain pre-hypertension blood pressure 128/82 mmHg',
    'How can I lower my HbA1c from 5.8% naturally?'
  ];

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col lg:flex-row gap-4 overflow-hidden">
      {/* Left Chat Sessions Drawer (1/4 width) */}
      <div className="lg:w-72 bg-white rounded-3xl border border-slate-200/80 p-4 flex flex-col justify-between shrink-0 shadow-xs">
        <div>
          <button
            onClick={handleCreateNewChat}
            className="w-full rounded-2xl bg-blue-600 py-2.5 px-4 text-xs font-bold text-white shadow-md hover:bg-blue-700 transition-all flex items-center justify-center gap-2 mb-4"
          >
            <Plus className="h-4 w-4" />
            <span>New Medical Session</span>
          </button>

          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
            Chat History
          </h4>

          <div className="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1">
            {sessions.map((sess) => {
              const isActive = currentSession?.id === sess.id;
              return (
                <button
                  key={sess.id}
                  onClick={() => setCurrentSession(sess)}
                  className={`w-full text-left rounded-xl p-2.5 text-xs font-medium transition-all flex items-center gap-2.5 ${
                    isActive
                      ? 'bg-blue-50 text-blue-900 font-bold border border-blue-200'
                      : 'text-slate-600 hover:bg-slate-100/80'
                  }`}
                >
                  <MessageSquare className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  <span className="truncate">{sess.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Engine Badge */}
        <div className="p-3 rounded-2xl bg-slate-900 text-slate-300 text-[11px] space-y-1 border border-slate-800">
          <div className="flex items-center gap-1.5 font-bold text-emerald-400">
            <Cpu className="h-3.5 w-3.5" />
            <span>Groq Llama 3.3 Engine</span>
          </div>
          <p className="text-[10px] text-slate-400">Server-Side Proxy Connected</p>
        </div>
      </div>

      {/* Right Chat Messaging Workspace */}
      <div className="flex-1 bg-white rounded-3xl border border-slate-200/80 flex flex-col overflow-hidden shadow-xs">
        {/* Top Chat Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-teal-500 to-emerald-400 text-white shadow-xs">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                MediSense AI Clinical Assistant
                <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[9px] font-bold border border-emerald-200">
                  ONLINE
                </span>
              </h3>
              <p className="text-[10px] text-slate-500">
                Evidence-Based Consultation • NCBI & WHO Guidelines
              </p>
            </div>
          </div>
        </div>

        {/* Messages Stream Container */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
          {currentSession?.messages?.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-bold text-xs shadow-xs ${
                    isUser
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 text-emerald-400'
                  }`}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`rounded-2xl p-4 text-xs leading-relaxed shadow-xs ${
                    isUser
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-slate-50 border border-slate-200/80 text-slate-800 rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>

                  {/* Assistant Message Extra Info */}
                  {!isUser && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-500">
                      <span className="flex items-center gap-1 font-medium">
                        <ShieldCheck className="h-3 w-3 text-emerald-600" />
                        Sources: {msg.sources.join(', ')}
                      </span>

                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="flex items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing Loading State */}
          {loading && (
            <div className="flex items-center gap-3 mr-auto">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-emerald-400">
                <Bot className="h-4 w-4" />
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-500 flex items-center gap-2">
                <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                <span>Consulting clinical evidence database...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompt Chips */}
        <div className="px-4 py-2 bg-slate-50/80 border-t border-slate-100 overflow-x-auto flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 shrink-0 uppercase tracking-wider">Suggested:</span>
          {promptChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip)}
              disabled={loading}
              className="shrink-0 rounded-full bg-white border border-slate-200 px-3 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600 transition-all shadow-2xs"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Bottom Input Box */}
        <div className="p-4 bg-white border-t border-slate-100">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask a medical question, inquire about lab values or medication safety..."
              className="flex-1 rounded-full border border-slate-200 px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:outline-hidden"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || loading}
              className="rounded-full bg-blue-600 p-2.5 text-white shadow-md hover:bg-blue-700 transition-colors disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-2 text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
            <AlertCircle className="h-3 w-3 text-amber-500 shrink-0" />
            <span>MediSense AI provides clinical information for educational reference. Always consult a physician for official medical advice.</span>
          </p>
        </div>
      </div>
    </div>
  );
};
