'use client';

import { useState } from 'react';
import { Search, Filter, Eye, UserPlus, Clock, CheckCircle, AlertTriangle,
         TrendingUp, TrendingDown, FileText, Users, Timer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Priority, Status, CitizenReport } from '@/types';
import toast from 'react-hot-toast';
import { useReportStore } from '@/store/reportStore';

// ─── KPI icons ────────────────────────────────────────────────────────────
const kpiIconMap: Record<string, React.ElementType> = {
  FileText, Clock, CheckCircle, AlertTriangle, Users, Timer,
};

const priorityBadge: Record<Priority, string> = {
  critical:'bg-red-50 text-red-600', high:'bg-orange-50 text-orange-600',
  medium:'bg-amber-50 text-amber-600', low:'bg-slate-50 text-slate-500',
};
const statusBadge: Record<Status, string> = {
  pending:'bg-yellow-50 text-yellow-600','in-progress':'bg-blue-50 text-blue-600',
  resolved:'bg-green-50 text-green-600', closed:'bg-slate-50 text-slate-500',
};
const issueEmoji: Record<string, string> = {
  flood:'🌊',fire:'🔥','road-accident':'🚗',landslide:'⛰️',
  'water-leakage':'💧','power-outage':'⚡','garbage-overflow':'🗑️','tree-fall':'🌳',other:'📋',
};

// ─── Detail + assign modal ────────────────────────────────────────────────
function DetailModal({ report, onClose }: { report: CitizenReport; onClose: () => void }) {
  const [team, setTeam] = useState(report.assignedTeam ?? '');
  const updateStatus    = useReportStore(s => s.updateStatus);
  const teams = [
    'Flood Relief Team A','Road Repair Team B','Electrical Crew C',
    'Sanitation Crew D','NDRF Response Unit','Water Supply Crew B',
    'Fire Engine #02','Fire Engine #03',
  ];

  const handleAssign = () => {
    if (!team) { toast.error('Select a team first'); return; }
    updateStatus(report.id, 'in-progress', team);
    toast.success(`${team} assigned to ${report.id}`);
    onClose();
  };

  const handleResolve = () => {
    updateStatus(report.id, 'resolved');
    toast.success(`${report.id} marked as resolved`);
    onClose();
  };

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}>
      <motion.div initial={{ scale:0.95, opacity:0 }} animate={{ scale:1, opacity:1 }}
        className="bg-white rounded-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{issueEmoji[report.issueType] ?? '📋'}</span>
            <div>
              <p className="font-mono text-xs text-primary-600 font-bold">{report.id}</p>
              <h3 className="font-bold text-slate-800 capitalize">{report.issueType.replace(/-/g,' ')}</h3>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
        </div>

        {/* Details */}
        <div className="space-y-2 mb-4">
          {[
            ['Citizen',   report.citizenName],
            ['Phone',     report.phone],
            ['Location',  report.location],
            ['Ward',      report.ward],
            ['Submitted', report.submittedAt],
          ].map(([k,v]) => (
            <div key={k} className="flex gap-3 items-start">
              <span className="text-xs font-semibold text-slate-400 w-20 shrink-0 pt-0.5">{k}</span>
              <span className="text-sm text-slate-700">{v}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-4">
          <span className={cn('badge capitalize', priorityBadge[report.priority])}>{report.priority}</span>
          <span className={cn('badge capitalize', statusBadge[report.status as Status])}>
            {report.status.replace('-',' ')}
          </span>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">{report.description}</p>

        {/* Image preview */}
        {report.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={report.imageUrl} alt="Incident" className="w-full h-40 object-cover rounded-xl mb-4 border border-slate-100" />
        )}

        {/* Assign team */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Assign / Reassign Team</label>
          <select value={team} onChange={e => setTeam(e.target.value)} className="input">
            <option value="">Select team…</option>
            {teams.map(t => <option key={t}>{t}</option>)}
          </select>
          <div className="flex gap-2">
            <button onClick={handleAssign} className="btn-primary flex-1 justify-center">
              <UserPlus size={14} /> Assign Team
            </button>
            {report.status !== 'resolved' && (
              <button onClick={handleResolve}
                className="flex-1 justify-center border border-green-300 text-green-700 bg-green-50 hover:bg-green-100 rounded-xl text-sm font-medium px-3 py-2.5 flex items-center gap-1.5 transition">
                <CheckCircle size={14} /> Mark Resolved
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────
export default function ReportsSection() {
  // 🔴 READ LIVE from Zustand store — updates whenever a citizen submits
  const reports     = useReportStore(s => s.reports);
  const lastUpdated = useReportStore(s => s.lastUpdated);
  const counts      = useReportStore(s => s.getCounts());

  const [search, setSearch]     = useState('');
  const [priority, setPriority] = useState<Priority | 'all'>('all');
  const [status, setStatus]     = useState<Status | 'all'>('all');
  const [selected, setSelected] = useState<CitizenReport | null>(null);

  // Build live KPI cards from store
  const kpis = [
    { label:'Total Reports',  value: counts.total,      icon:'FileText',     color:'bg-blue-50',   iconColor:'text-blue-500',   trend:12,  trendUp:true  },
    { label:'Pending',        value: counts.pending,    icon:'Clock',        color:'bg-amber-50',  iconColor:'text-amber-500',  trend:-8,  trendUp:false },
    { label:'In Progress',    value: counts.inProgress, icon:'AlertTriangle',color:'bg-orange-50', iconColor:'text-orange-500', trend:5,   trendUp:true  },
    { label:'Resolved',       value: counts.resolved,   icon:'CheckCircle',  color:'bg-green-50',  iconColor:'text-green-500',  trend:24,  trendUp:true  },
    { label:'Critical',       value: counts.critical,   icon:'AlertTriangle',color:'bg-red-50',    iconColor:'text-red-500',    trend:-15, trendUp:false },
    { label:'Teams Available',value: 5,                 icon:'Users',        color:'bg-purple-50', iconColor:'text-purple-500', trend:0,   trendUp:true  },
  ];

  const filtered = reports.filter(r => {
    const ms  = !search || r.id.toLowerCase().includes(search.toLowerCase())
                        || r.citizenName.toLowerCase().includes(search.toLowerCase())
                        || r.issueType.includes(search.toLowerCase());
    const mp  = priority === 'all' || r.priority === priority;
    const mst = status   === 'all' || r.status   === status;
    return ms && mp && mst;
  });

  return (
    <div className="space-y-5">
      {/* Live indicator */}
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-xs text-green-600 font-medium">
          Live — {counts.total} reports · last updated {new Date(lastUpdated).toLocaleTimeString()}
        </span>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {kpis.map((k, i) => {
          const Icon = kpiIconMap[k.icon] ?? FileText;
          return (
            <motion.div key={k.label}
              initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
              transition={{ delay: i * 0.05 }}
              className="card text-center p-3">
              <div className={cn('w-8 h-8 rounded-xl mx-auto flex items-center justify-center mb-2', k.color)}>
                <Icon size={15} className={k.iconColor} />
              </div>
              <p className="text-xl font-bold text-slate-800 dark:text-white">{k.value}</p>
              <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{k.label}</p>
              <p className={cn('text-[10px] font-medium mt-1 flex items-center justify-center gap-0.5',
                k.trendUp ? 'text-green-600' : 'text-red-500')}>
                {k.trendUp ? <TrendingUp size={9}/> : <TrendingDown size={9}/>}
                {Math.abs(k.trend)}%
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="card flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="input pl-8" placeholder="Search by ID, citizen, or issue…" />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-slate-400" />
          <select value={priority} onChange={e => setPriority(e.target.value as Priority | 'all')} className="input py-2 w-36">
            {(['all','critical','high','medium','low'] as const).map(p => (
              <option key={p} value={p}>{p === 'all' ? 'All Priorities' : p}</option>
            ))}
          </select>
          <select value={status} onChange={e => setStatus(e.target.value as Status | 'all')} className="input py-2 w-36">
            {(['all','pending','in-progress','resolved','closed'] as const).map(s => (
              <option key={s} value={s}>{s === 'all' ? 'All Statuses' : s}</option>
            ))}
          </select>
        </div>
        <span className="badge bg-primary-50 text-primary-600 self-center">{filtered.length} reports</span>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50/80 dark:bg-slate-700/50">
                {['ID','Citizen','Issue','Ward','Priority','Status','Assigned Team','Submitted','Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
              <AnimatePresence initial={false}>
                {filtered.map((r, i) => (
                  <motion.tr key={r.id}
                    initial={{ opacity:0, backgroundColor:'#dbeafe' }}
                    animate={{ opacity:1, backgroundColor:'transparent' }}
                    transition={{ delay: i < 3 ? 0 : i * 0.02, duration: 0.5 }}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-700/40 transition">
                    <td className="px-4 py-3 font-mono text-xs text-primary-600 font-bold">{r.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-primary-600
                                        flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                          {r.citizenName.slice(0,2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-slate-700 dark:text-slate-200 text-xs font-medium">{r.citizenName}</p>
                          <p className="text-slate-400 text-[10px]">{r.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5">
                        <span>{issueEmoji[r.issueType]}</span>
                        <span className="capitalize text-slate-600 dark:text-slate-300 text-xs">{r.issueType.replace(/-/g,' ')}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">{r.ward}</td>
                    <td className="px-4 py-3">
                      <span className={cn('badge capitalize', priorityBadge[r.priority])}>{r.priority}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('badge capitalize', statusBadge[r.status as Status])}>
                        {r.status.replace('-',' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">
                      {r.assignedTeam ?? <span className="text-amber-500 font-medium">Unassigned</span>}
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-[10px] whitespace-nowrap">{r.submittedAt}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setSelected(r)}
                        className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition">
                        <Eye size={14} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center text-slate-400 py-10 text-sm">No reports match your filters.</p>
          )}
        </div>
      </div>

      {selected && <DetailModal report={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
