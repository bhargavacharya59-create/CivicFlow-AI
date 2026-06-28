'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { chatKnowledge } from '@/data/mock';
import type { ChatMessage } from '@/types';

const suggestedPrompts = [
  { label: '🌊 Flood status',           query: 'flood' },
  { label: '🔥 Fire alerts',            query: 'fire' },
  { label: '👷 Team availability',      query: 'team' },
  { label: '📦 Resources',             query: 'resource' },
  { label: '💧 Water issues',          query: 'water' },
  { label: '⚡ Power outages',         query: 'power' },
  { label: '📊 Analytics overview',    query: 'analytics' },
  { label: '📋 Pending reports',       query: 'pending' },
  { label: '🔄 System status',         query: 'status' },
  { label: '⛰️ Landslide report',      query: 'landslide' },
  { label: '🗑️ Garbage complaints',    query: 'garbage' },
];

// Match a user message to knowledge base key
function matchQuery(msg: string): string {
  const lower = msg.toLowerCase();
  const keywords: [string, string][] = [
    ['flood', 'flood'], ['inundation','flood'], ['water logging','flood'],
    ['fire','fire'], ['burn','fire'], ['flame','fire'],
    ['team','team'], ['crew','team'], ['staff','team'],
    ['resource','resource'], ['vehicle','resource'], ['equipment','resource'],
    ['water','water'], ['pipeline','water'], ['leakage','water'], ['supply','water'],
    ['power','power'], ['electricity','power'], ['outage','power'], ['light','power'],
    ['analytic','analytics'], ['statistics','analytics'], ['report','analytics'], ['graph','analytics'],
    ['pending','pending'], ['unresolved','pending'], ['backlog','pending'],
    ['status','status'], ['system','status'], ['live','status'],
    ['landslide','landslide'], ['slide','landslide'],
    ['garbage','garbage'], ['trash','garbage'], ['waste','garbage'], ['sanitation','garbage'],
  ];
  for (const [kw, key] of keywords) {
    if (lower.includes(kw)) return key;
  }
  return 'default';
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0,1,2].map(i => (
        <motion.span key={i} className="w-2 h-2 bg-primary-400 rounded-full"
          animate={{ y: [0,-5,0] }} transition={{ duration: 0.55, repeat: Infinity, delay: i * 0.15 }} />
      ))}
    </div>
  );
}

export default function ChatbotSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0', role: 'assistant', timestamp: 'Now',
      content: "Hello Commissioner! I'm your **CivicFlow AI Assistant** powered by Gemini AI.\n\nI have real-time access to:\n• Citizen reports and their status\n• Team availability and deployment\n• Weather and flood predictions\n• Resource inventory\n• City analytics\n\nWhat would you like to know?",
    },
  ]);
  const [input, setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: text, timestamp: 'Now' };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setLoading(true);

    // Simulate AI thinking time (varies by query complexity)
    const delay = 800 + Math.random() * 800;
    await new Promise(r => setTimeout(r, delay));

    const key   = matchQuery(text);
    const reply = chatKnowledge[key] ?? chatKnowledge.default;

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: reply,
      timestamp: 'Now',
    };
    setMessages(m => [...m, aiMsg]);
    setLoading(false);
  };

  // Simple markdown-like renderer for bold **text**
  function renderContent(text: string) {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((p, i) => i % 2 === 1 ? <strong key={i}>{p}</strong> : p);
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5" style={{ height: 'calc(100vh - 280px)', minHeight: '520px' }}>

      {/* Chat window */}
      <div className="xl:col-span-2 card flex flex-col p-0 overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-700 bg-gradient-to-r from-primary-50 dark:from-primary-900/30 to-white dark:to-slate-800">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
            <Brain size={18} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-white">CivicFlow AI Assistant</h3>
            <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Gemini AI · Real-time city data
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <AnimatePresence>
            {messages.map(msg => (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={cn(
                  'w-8 h-8 rounded-xl flex items-center justify-center shrink-0',
                  msg.role === 'assistant' ? 'bg-primary-100 dark:bg-primary-900/40' : 'bg-slate-100 dark:bg-slate-700'
                )}>
                  {msg.role === 'assistant' ? <Bot size={15} className="text-primary-600" /> : <User size={15} className="text-slate-600" />}
                </div>
                <div className={cn(
                  'max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line',
                  msg.role === 'assistant' ? 'bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-tl-none' : 'bg-primary-600 text-white rounded-tr-none'
                )}>
                  {msg.role === 'assistant' ? renderContent(msg.content) : msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                <Bot size={15} className="text-primary-600" />
              </div>
              <div className="bg-slate-50 dark:bg-slate-700 rounded-2xl rounded-tl-none">
                <TypingDots />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-700">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
              className="input flex-1"
              placeholder="Ask about flood status, teams, resources, analytics…"
              disabled={loading}
            />
            <button onClick={() => sendMessage(input)} disabled={!input.trim() || loading}
              className="btn-primary px-4 disabled:opacity-40">
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Right panel — suggested prompts */}
      <div className="space-y-4 overflow-y-auto">
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={15} className="text-amber-500" />
            <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-200">Quick Questions</h3>
          </div>
          <div className="space-y-2">
            {suggestedPrompts.map(p => (
              <button key={p.query} onClick={() => sendMessage(p.label.replace(/^[^\s]+\s/, ''))}
                className="w-full text-left px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 hover:bg-primary-50 dark:hover:bg-primary-900/30 text-sm text-slate-600 dark:text-slate-300 hover:text-primary-700 dark:hover:text-primary-300 transition border border-transparent hover:border-primary-100 dark:hover:border-primary-800">
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card bg-primary-50 dark:bg-primary-900/30 border-primary-100 dark:border-primary-800">
          <p className="text-xs font-semibold text-primary-800 dark:text-primary-300 mb-2">🤖 AI Capabilities</p>
          <ul className="space-y-1.5 text-xs text-primary-700 dark:text-primary-400">
            <li>• Real-time report status queries</li>
            <li>• Team and resource availability</li>
            <li>• Flood, fire & disaster briefings</li>
            <li>• Analytics and trend summaries</li>
            <li>• Deployment recommendations</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function cn(...args: (string | undefined | false | null)[]): string {
  return args.filter(Boolean).join(' ');
}
