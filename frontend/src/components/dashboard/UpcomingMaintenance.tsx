'use client';

import { Wrench, CalendarClock } from 'lucide-react';
import { motion } from 'framer-motion';
import { maintenance } from '@/data/mock';

const deptColor: Record<string, string> = {
  Roads: 'bg-blue-50 text-blue-600',
  Water: 'bg-cyan-50 text-cyan-600',
  Electricity: 'bg-yellow-50 text-yellow-600',
};

export default function UpcomingMaintenance() {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">Upcoming Maintenance</h3>
        <Wrench size={16} className="text-slate-400" />
      </div>
      <div className="space-y-3">
        {maintenance.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition"
          >
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
              <CalendarClock size={16} className="text-primary-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-700">{item.title}</p>
              <p className="text-xs text-slate-400 mt-0.5">{item.date} · {item.time} · {item.duration}</p>
            </div>
            <span className={`badge text-xs ${deptColor[item.dept] ?? 'bg-slate-100 text-slate-500'}`}>
              {item.dept}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
