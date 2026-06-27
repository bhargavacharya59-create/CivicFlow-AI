'use client';

import Link from 'next/link';
import { PlusCircle, MapPin, Clock, CheckCircle, AlertTriangle, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useReportStore } from '@/store/reportStore';
import { useAuthStore } from '@/store/authStore';
import type { Status } from '@/types';
import { motion } from 'framer-motion';

const statusConfig: Record<Status, { bg: string; text: string; icon: React.ElementType }> = {
  pending:       { bg:'bg-amber-50',  text:'text-amber-600',  icon:Clock },
  'in-progress': { bg:'bg-blue-50',   text:'text-blue-600',   icon:AlertTriangle },
  resolved:      { bg:'bg-green-50',  text:'text-green-600',  icon:CheckCircle },
  closed:        { bg:'bg-slate-50',  text:'text-slate-500',  icon:CheckCircle },
};

const issueEmoji: Record<string, string> = {
  flood:'🌊',fire:'🔥','road-accident':'🚗',landslide:'⛰️',
  'water-leakage':'💧','power-outage':'⚡','garbage-overflow':'🗑️','tree-fall':'🌳',other:'📋',
};

export default function CitizenDashboardClient() {
  const reports  = useReportStore(s => s.reports);
  const counts   = useReportStore(s => s.getCounts());
  const user     = useAuthStore(s => s.user);

  // First name only for greeting
  const firstName = (user?.name ?? 'there').split(' ')[0];
  const city      = user?.city ?? 'Mumbai';

  // Show only top 3 as "my reports" (first 3 in the list)
  const myReports = reports.slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome — real user name */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Hello, {firstName} 👋
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">{city}</p>
        </div>
        <Link href="/citizen/report">
          <span className="btn-primary"><PlusCircle size={15} /> Report Issue</span>
        </Link>
      </div>

      {/* Status summary — live from store */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:'Pending',     value:counts.pending,    color:'text-amber-600', bg:'bg-amber-50' },
          { label:'In Progress', value:counts.inProgress, color:'text-blue-600',  bg:'bg-blue-50' },
          { label:'Resolved',    value:counts.resolved,   color:'text-green-600', bg:'bg-green-50' },
        ].map(s => (
          <motion.div key={s.label} layout className={cn('card text-center border-0', s.bg)}>
            <p className={cn('text-3xl font-bold', s.color)}>{s.value}</p>
            <p className="text-xs text-slate-500 mt-1 font-medium">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Emergency CTA */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-5 flex items-center justify-between">
        <div>
          <p className="text-white font-bold text-lg">Emergency? Report Now</p>
          <p className="text-red-100 text-sm mt-0.5">Flood, Fire, Accident — instant response</p>
        </div>
        <Link href="/citizen/report?type=emergency">
          <span className="bg-white text-red-600 font-bold px-4 py-2.5 rounded-xl text-sm hover:bg-red-50 transition flex items-center gap-1.5">
            🚨 SOS Report
          </span>
        </Link>
      </div>

      {/* My Reports — live */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-slate-800">Recent Reports</h2>
          <Link href="/citizen/track" className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
            View all <ChevronRight size={14} />
          </Link>
        </div>

        <div className="space-y-3">
          {myReports.map(report => {
            const sc    = statusConfig[report.status as Status];
            const SIcon = sc.icon;
            return (
              <motion.div key={report.id} layout className="card hover:shadow-card-hover transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="text-2xl shrink-0 mt-0.5">{issueEmoji[report.issueType] ?? '📋'}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-slate-800 capitalize text-sm">
                          {report.issueType.replace(/-/g,' ')}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                          <MapPin size={11} /> {report.location}
                        </div>
                      </div>
                      <span className={cn('badge capitalize shrink-0 flex items-center gap-1', sc.bg, sc.text)}>
                        <SIcon size={11} />
                        {report.status.replace('-',' ')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">
                      {report.description}
                    </p>
                    {report.assignedTeam && (
                      <p className="text-xs text-primary-600 font-medium mt-1.5">👷 {report.assignedTeam}</p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Clock size={10} /> {report.submittedAt}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{report.id}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {myReports.length === 0 && (
            <div className="card text-center py-8 text-slate-400">
              <p className="text-sm">No reports yet.</p>
              <Link href="/citizen/report" className="text-primary-600 text-sm font-medium mt-1 inline-block">
                Submit your first report →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="card bg-blue-50 border-blue-100">
        <p className="text-sm font-semibold text-blue-800 mb-2">💡 Quick Tips</p>
        <ul className="space-y-1.5 text-xs text-blue-700">
          <li>• Add photos for faster resolution of your report</li>
          <li>• Share your GPS location for accurate mapping</li>
          <li>• Your report appears on the Government Dashboard instantly</li>
        </ul>
      </div>
    </div>
  );
}
