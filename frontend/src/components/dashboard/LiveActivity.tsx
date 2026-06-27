'use client';

import { FileText, User, Bot, CheckCircle, Siren } from 'lucide-react';
import { motion } from 'framer-motion';
import { liveActivity } from '@/data/mock';
import { cn } from '@/lib/utils';

const typeConfig: Record<string, { icon: React.ElementType; color: string }> = {
  submit:    { icon: FileText,     color: 'bg-blue-100 text-blue-600' },
  assign:    { icon: User,         color: 'bg-purple-100 text-purple-600' },
  ai:        { icon: Bot,          color: 'bg-indigo-100 text-indigo-600' },
  resolve:   { icon: CheckCircle,  color: 'bg-green-100 text-green-600' },
  emergency: { icon: Siren,        color: 'bg-red-100 text-red-600' },
};

export default function LiveActivity() {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">Live Activity</h3>
        <span className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Live
        </span>
      </div>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-100" />
        <div className="space-y-4">
          {liveActivity.map((item, i) => {
            const cfg = typeConfig[item.type];
            const Icon = cfg.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 pl-1"
              >
                <div className={cn('w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10', cfg.color)}>
                  <Icon size={13} />
                </div>
                <div>
                  <p className="text-sm text-slate-700">{item.event}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{item.time}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
