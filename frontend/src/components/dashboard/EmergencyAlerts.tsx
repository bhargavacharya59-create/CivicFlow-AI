'use client';

import { Waves, Flame, Droplets, CloudRain } from 'lucide-react';
import { motion } from 'framer-motion';
import { emergencyAlerts } from '@/data/mock';
import { cn } from '@/lib/utils';

const typeConfig: Record<string, { icon: React.ElementType; bg: string; text: string; border: string }> = {
  flood:    { icon: Waves,      bg: 'bg-blue-50',   text: 'text-blue-600',  border: 'border-blue-100' },
  fire:     { icon: Flame,      bg: 'bg-red-50',    text: 'text-red-600',   border: 'border-red-100' },
  pipeline: { icon: Droplets,   bg: 'bg-cyan-50',   text: 'text-cyan-600',  border: 'border-cyan-100' },
  rainfall: { icon: CloudRain,  bg: 'bg-indigo-50', text: 'text-indigo-600',border: 'border-indigo-100' },
  other:    { icon: Waves,      bg: 'bg-slate-50',  text: 'text-slate-600', border: 'border-slate-100' },
};

const severityDot: Record<string, string> = {
  critical: 'bg-red-500',
  high:     'bg-orange-400',
  medium:   'bg-yellow-400',
  low:      'bg-green-400',
};

export default function EmergencyAlerts() {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">Emergency Alerts</h3>
        <span className="badge bg-red-50 text-red-600">{emergencyAlerts.length} active</span>
      </div>
      <div className="space-y-3">
        {emergencyAlerts.map((alert, i) => {
          const cfg = typeConfig[alert.type];
          const DIcon = cfg.icon;
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className={cn('flex gap-3 p-3 rounded-xl border', cfg.bg, cfg.border)}
            >
              <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-white/60')}>
                <DIcon size={16} className={cfg.text} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={cn('text-sm font-semibold', cfg.text)}>{alert.title}</p>
                  <span className={cn('w-2 h-2 rounded-full shrink-0', severityDot[alert.severity])} />
                </div>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed line-clamp-2">{alert.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-slate-400">{alert.ward}</span>
                  <span className="text-[10px] text-slate-300">·</span>
                  <span className="text-[10px] text-slate-400">{alert.timestamp}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
