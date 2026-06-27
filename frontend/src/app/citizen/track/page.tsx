'use client';

import CitizenShell from '@/components/layout/CitizenShell';
import { useState } from 'react';
import { Search, MapPin, Clock, CheckCircle, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import type { Status } from '@/types';
import { useReportStore } from '@/store/reportStore';

const statusConfig: Record<Status, { bg: string; text: string; icon: React.ElementType; label: string }> = {
  pending:       { bg:'bg-amber-50', text:'text-amber-600', icon:Clock,         label:'Pending' },
  'in-progress': { bg:'bg-blue-50',  text:'text-blue-600',  icon:AlertTriangle, label:'In Progress' },
  resolved:      { bg:'bg-green-50', text:'text-green-600', icon:CheckCircle,   label:'Resolved' },
  closed:        { bg:'bg-slate-50', text:'text-slate-500', icon:CheckCircle,   label:'Closed' },
};

const issueEmoji: Record<string, string> = {
  flood:'🌊',fire:'🔥','road-accident':'🚗',landslide:'⛰️',
  'water-leakage':'💧','power-outage':'⚡','garbage-overflow':'🗑️','tree-fall':'🌳',other:'📋',
};

export default function TrackPage() {
  // 🔴 READ LIVE from store — includes reports submitted in this session
  const reports = useReportStore(s => s.reports);

  const [search, setSearch]     = useState('');
  const [expandedId, setExpanded] = useState<string | null>(reports[0]?.id ?? null);

  const filtered = reports.filter(r =>
    !search
    || r.id.toLowerCase().includes(search.toLowerCase())
    || r.issueType.includes(search.toLowerCase())
    || r.citizenName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <CitizenShell>
      <div className="space-y-5 animate-fade-in">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Track My Reports</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {reports.length} total reports · live status updates
          </p>
        </div>

        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="input pl-8" placeholder="Search by ID, issue type, or citizen…" />
        </div>

        <div className="space-y-3">
          {filtered.map(report => {
            const sc     = statusConfig[report.status as Status];
            const SIcon  = sc.icon;
            const isOpen = expandedId === report.id;

            const timeline = [
              { event:'Report submitted',               time:report.submittedAt, done:true },
              { event:'AI categorised & prioritised',   time:report.submittedAt + ' (auto)', done:true },
              ...(report.status === 'in-progress' || report.status === 'resolved'
                ? [{ event:`Team assigned: ${report.assignedTeam ?? 'TBD'}`, time:'15 min later', done:true }]
                : [{ event:'Awaiting team assignment', time:'Pending…', done:false }]),
              ...(report.status === 'resolved'
                ? [{ event:'Issue resolved & closed', time:'Resolved', done:true }]
                : [{ event:'Issue resolution', time:'Pending…', done:false }]),
            ];

            return (
              <motion.div key={report.id} layout className="card cursor-pointer"
                onClick={() => setExpanded(isOpen ? null : report.id)}>
                {/* Header */}
                <div className="flex items-start gap-3">
                  <span className="text-2xl shrink-0 mt-0.5">{issueEmoji[report.issueType] ?? '📋'}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-slate-800 capitalize text-sm">
                          {report.issueType.replace(/-/g,' ')}
                        </p>
                        <span className="font-mono text-[10px] text-slate-400">{report.id}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn('badge capitalize flex items-center gap-1', sc.bg, sc.text)}>
                          <SIcon size={11} /> {sc.label}
                        </span>
                        {isOpen ? <ChevronUp size={15} className="text-slate-400"/> : <ChevronDown size={15} className="text-slate-400"/>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                      <MapPin size={10} /> {report.location}
                    </div>
                  </div>
                </div>

                {/* Expandable timeline */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height:0, opacity:0 }}
                      animate={{ height:'auto', opacity:1 }}
                      exit={{ height:0, opacity:0 }}
                      transition={{ duration:0.25 }}
                      className="overflow-hidden">
                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <p className="text-xs text-slate-500 leading-relaxed mb-4">{report.description}</p>

                        {report.assignedTeam && (
                          <div className="bg-primary-50 rounded-xl px-3 py-2.5 mb-4 flex items-center gap-2">
                            <span className="text-base">👷</span>
                            <div>
                              <p className="text-xs font-semibold text-primary-700">{report.assignedTeam}</p>
                              <p className="text-[10px] text-primary-500">Assigned response team</p>
                            </div>
                          </div>
                        )}

                        {/* Image if uploaded */}
                        {report.imageUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={report.imageUrl} alt="" className="w-full h-32 object-cover rounded-xl mb-4 border border-slate-100" />
                        )}

                        <h4 className="text-xs font-semibold text-slate-600 mb-3 uppercase tracking-wide">Progress Timeline</h4>
                        <div className="relative border-l-2 border-slate-100 pl-5 space-y-3">
                          {timeline.map((t, i) => (
                            <div key={i} className="relative">
                              <div className={cn(
                                'absolute -left-6 top-1 w-3 h-3 rounded-full border-2 border-white',
                                t.done ? 'bg-green-500' : 'bg-slate-200'
                              )} />
                              <p className={cn('text-xs font-medium', t.done ? 'text-slate-700' : 'text-slate-400')}>
                                {t.event}
                              </p>
                              <p className="text-[10px] text-slate-400">{t.time}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}

          {filtered.length === 0 && (
            <p className="text-center text-slate-400 py-8 text-sm">No reports found.</p>
          )}
        </div>
      </div>
    </CitizenShell>
  );
}
