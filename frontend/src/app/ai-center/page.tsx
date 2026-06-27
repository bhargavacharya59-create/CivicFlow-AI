'use client';

import AppShell from '@/components/layout/AppShell';
import AiInsightsPanel from '@/components/ai/AiInsightsPanel';
import { useState, useRef, useEffect } from 'react';
import { Brain, Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ChatMessage } from '@/types';

const suggestedPrompts = [
  'Summarise today\'s complaints',
  'Which ward needs urgent attention?',
  'Generate resource allocation report',
  'Predict next week\'s complaint volume',
  'Which department is underperforming?',
  'Show flood risk areas',
];

const MOCK_RESPONSES: Record<string, string> = {
  default: "Based on current data, Ward 3 has the highest complaint density with 175 active cases — predominantly road and water issues. I recommend deploying Road Repair Team A and pre-positioning Water Supply Crew B for immediate action.",
};

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0,1,2].map(i => (
        <motion.span
          key={i} className="w-2 h-2 bg-primary-400 rounded-full"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

export default function AiCenterPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'assistant', content: 'Hello Commissioner! I\'m your CivicFlow AI assistant powered by Gemini. I can analyse complaint trends, predict issues, optimise resources, and generate reports. How can I help you today?', timestamp: 'Just now' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: text, timestamp: 'Just now' };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    const reply: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: MOCK_RESPONSES[text] ?? MOCK_RESPONSES.default,
      timestamp: 'Just now',
    };
    setMessages(m => [...m, reply]);
    setLoading(false);
  };

  return (
    <AppShell>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 animate-fade-in h-[calc(100vh-160px)]">

        {/* Chat */}
        <div className="xl:col-span-2 card flex flex-col p-0 overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
              <Brain size={17} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">AI Decision Center</h3>
              <div className="flex items-center gap-1.5 text-xs text-green-600">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Gemini AI · Online
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            <AnimatePresence>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-primary-100' : 'bg-slate-100'}`}>
                    {msg.role === 'assistant'
                      ? <Bot size={15} className="text-primary-600" />
                      : <User size={15} className="text-slate-600" />}
                  </div>
                  <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'assistant'
                      ? 'bg-slate-50 text-slate-700 rounded-tl-none'
                      : 'bg-primary-600 text-white rounded-tr-none'
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                  <Bot size={15} className="text-primary-600" />
                </div>
                <div className="bg-slate-50 rounded-2xl rounded-tl-none">
                  <TypingDots />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="px-5 py-4 border-t border-slate-100">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
                className="input flex-1"
                placeholder="Ask anything about your city…"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                className="btn-primary px-4 disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-4 overflow-y-auto">
          {/* Suggested prompts */}
          <div className="card">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={15} className="text-amber-500" />
              <h3 className="font-semibold text-sm text-slate-700">Suggested Prompts</h3>
            </div>
            <div className="space-y-2">
              {suggestedPrompts.map(p => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="w-full text-left px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-primary-50
                             text-sm text-slate-600 hover:text-primary-700 transition border border-transparent
                             hover:border-primary-100"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <AiInsightsPanel />
        </div>
      </div>
    </AppShell>
  );
}
