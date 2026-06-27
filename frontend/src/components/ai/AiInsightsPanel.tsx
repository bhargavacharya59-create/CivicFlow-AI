'use client';

import { Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { aiInsights } from '@/data/mock';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const priorityConfig: Record<string, { bg: string; text: string; dot: string }> = {
  critical: { bg: 'bg-red-50',    text: 'text-red-600',    dot: 'bg-red-500' },
  high:     { bg: 'bg-orange-50', text: 'text-orange-600', dot: 'bg-orange-400' },
  medium:   { bg: 'bg-amber-50',  text: 'text-amber-600',  dot: 'bg-amber-400' },
  low:      { bg: 'bg-slate-50',  text: 'text-slate-600',  dot: 'bg-slate-300' },
};

export default function AiInsightsPanel() {
  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
          <Zap size={15} className="text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800 text-sm">AI Insights</h3>
          <p className="text-[10px] text-slate-400">Powered by Gemini</p>
        </div>
      </div>
      <div className="space-y-3">
        {aiInsights.map((insight, i) => {
          const cfg = priorityConfig[insight.priority];
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className={cn('p-3 rounded-xl border border-transparent', cfg.bg)}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-1.5">
                  <span className={cn('w-2 h-2 rounded-full shrink-0', cfg.dot)} />
                  <p className={cn('text-xs font-semibold', cfg.text)}>{insight.title}</p>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">{insight.timestamp}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed pl-3.5">{insight.description}</p>
              <button
                onClick={() => toast.success('Action triggered for: ' + insight.title)}
                className={cn('mt-2 ml-3.5 text-xs font-medium underline underline-offset-2', cfg.text)}
              >
                Take Action →
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
