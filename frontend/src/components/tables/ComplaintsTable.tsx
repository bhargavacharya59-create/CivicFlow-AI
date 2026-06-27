'use client';

import { Eye, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { complaints } from '@/data/mock';
import { cn } from '@/lib/utils';
import type { Priority, Status } from '@/types';

const priorityBadge: Record<Priority, string> = {
  critical: 'bg-red-50 text-red-600',
  high:     'bg-orange-50 text-orange-600',
  medium:   'bg-amber-50 text-amber-600',
  low:      'bg-slate-50 text-slate-500',
};

const statusBadge: Record<Status, string> = {
  pending:     'bg-yellow-50 text-yellow-600',
  'in-progress':'bg-blue-50 text-blue-600',
  resolved:    'bg-green-50 text-green-600',
  closed:      'bg-slate-50 text-slate-500',
};

interface Props { limit?: number; }

export default function ComplaintsTable({ limit }: Props) {
  const rows = limit ? complaints.slice(0, limit) : complaints;

  return (
    <div className="card p-0 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <h3 className="font-semibold text-slate-800">Recent Complaints</h3>
        <span className="badge bg-primary-50 text-primary-600">{rows.length} records</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/60">
              {['ID','Citizen','Issue','Department','Priority','Status','Officer','Date','Action'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((c, i) => (
              <motion.tr
                key={c.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="hover:bg-slate-50/60 transition"
              >
                <td className="px-4 py-3 font-mono text-xs text-primary-600 font-semibold">{c.id}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-primary-600
                                    flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                      {c.citizen.slice(0,2).toUpperCase()}
                    </div>
                    <span className="text-slate-700 whitespace-nowrap">{c.citizen}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 max-w-[160px] truncate">{c.issue}</td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{c.department}</td>
                <td className="px-4 py-3">
                  <span className={cn('badge capitalize', priorityBadge[c.priority])}>{c.priority}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={cn('badge capitalize', statusBadge[c.status])}>{c.status}</span>
                </td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{c.officer}</td>
                <td className="px-4 py-3 text-slate-500 whitespace-nowrap text-xs">{c.date}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition">
                      <Eye size={14} />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 transition">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
