'use client';

import AppShell from '@/components/layout/AppShell';
import ComplaintsTable from '@/components/tables/ComplaintsTable';
import { complaints } from '@/data/mock';
import { useState } from 'react';
import { Search, Filter, Plus, Eye, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Priority, Status, Complaint } from '@/types';

const priorities: (Priority | 'all')[] = ['all','critical','high','medium','low'];
const statuses:   (Status   | 'all')[] = ['all','pending','in-progress','resolved','closed'];

const priorityBadge: Record<string, string> = {
  critical:'bg-red-50 text-red-600', high:'bg-orange-50 text-orange-600',
  medium:'bg-amber-50 text-amber-600', low:'bg-slate-50 text-slate-500',
};
const statusBadge: Record<string, string> = {
  pending:'bg-yellow-50 text-yellow-600','in-progress':'bg-blue-50 text-blue-600',
  resolved:'bg-green-50 text-green-600', closed:'bg-slate-50 text-slate-500',
};

function ComplaintDetail({ c, onClose }: { c: Complaint; onClose: () => void }) {
  const timeline = [
    { event: 'Complaint submitted',      time: c.date + ' 09:00', type: 'submit' },
    { event: 'Auto-categorised by AI',   time: c.date + ' 09:01', type: 'ai' },
    { event: 'Assigned to ' + c.officer, time: c.date + ' 10:30', type: 'assign' },
    ...(c.status === 'resolved' ? [{ event: 'Complaint resolved', time: c.date + ' 14:45', type: 'resolve' }] : []),
  ];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="font-mono text-xs text-primary-600 font-bold">{c.id}</span>
            <h2 className="text-lg font-bold text-slate-800 mt-0.5">{c.issue}</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl font-light">✕</button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          {[
            ['Citizen', c.citizen],   ['Department', c.department],
            ['Officer', c.officer],   ['Location', c.location],
          ].map(([k, v]) => (
            <div key={k} className="bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-400 mb-0.5">{k}</p>
              <p className="font-medium text-slate-700">{v}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-4">
          <span className={cn('badge capitalize', priorityBadge[c.priority])}>{c.priority}</span>
          <span className={cn('badge capitalize', statusBadge[c.status])}>{c.status}</span>
        </div>

        <p className="text-sm text-slate-600 mb-4 leading-relaxed">{c.description}</p>

        {/* Image placeholder */}
        <div className="bg-slate-100 rounded-xl h-32 flex items-center justify-center mb-5">
          <span className="text-slate-400 text-sm">📷 Image attachment</span>
        </div>

        {/* Timeline */}
        <h3 className="font-semibold text-sm text-slate-700 mb-3">Timeline</h3>
        <div className="relative border-l-2 border-slate-100 pl-4 space-y-3">
          {timeline.map((t, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-5 top-1 w-2 h-2 rounded-full bg-primary-500" />
              <p className="text-sm text-slate-700">{t.event}</p>
              <p className="text-xs text-slate-400">{t.time}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ComplaintsPage() {
  const [search, setSearch]         = useState('');
  const [priority, setPriority]     = useState<Priority | 'all'>('all');
  const [status, setStatus]         = useState<Status | 'all'>('all');
  const [selected, setSelected]     = useState<Complaint | null>(null);

  const filtered = complaints.filter(c => {
    const matchSearch  = !search  || c.issue.toLowerCase().includes(search.toLowerCase())  || c.citizen.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase());
    const matchPri     = priority === 'all' || c.priority === priority;
    const matchStatus  = status   === 'all' || c.status === status;
    return matchSearch && matchPri && matchStatus;
  });

  return (
    <AppShell>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <MessageSquare size={20} className="text-primary-600" /> Complaints
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">{filtered.length} records found</p>
          </div>
          <button className="btn-primary"><Plus size={15} /> New Complaint</button>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} className="input pl-8" placeholder="Search complaints…" />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-slate-400" />
              <select value={priority} onChange={e => setPriority(e.target.value as Priority | 'all')} className="input py-2 w-36">
                {priorities.map(p => <option key={p} value={p} className="capitalize">{p === 'all' ? 'All Priorities' : p}</option>)}
              </select>
              <select value={status} onChange={e => setStatus(e.target.value as Status | 'all')} className="input py-2 w-36">
                {statuses.map(s => <option key={s} value={s}>{s === 'all' ? 'All Statuses' : s}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50/60">
                  {['ID','Citizen','Issue','Dept','Priority','Status','Officer','Date','Action'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((c, i) => (
                  <motion.tr
                    key={c.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-slate-50/60 transition"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-primary-600 font-semibold">{c.id}</td>
                    <td className="px-4 py-3 text-slate-700">{c.citizen}</td>
                    <td className="px-4 py-3 text-slate-600 max-w-[150px] truncate">{c.issue}</td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{c.department}</td>
                    <td className="px-4 py-3"><span className={cn('badge capitalize', priorityBadge[c.priority])}>{c.priority}</span></td>
                    <td className="px-4 py-3"><span className={cn('badge capitalize', statusBadge[c.status])}>{c.status}</span></td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{c.officer}</td>
                    <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">{c.date}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setSelected(c)} className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition">
                        <Eye size={14} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="text-center text-slate-400 py-12 text-sm">No complaints match your filters.</p>
            )}
          </div>
        </div>
      </div>

      {selected && <ComplaintDetail c={selected} onClose={() => setSelected(null)} />}
    </AppShell>
  );
}
