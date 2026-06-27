'use client';

import AppShell from '@/components/layout/AppShell';
import { FileText, Download, Eye, Calendar } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';
import { Toaster } from 'react-hot-toast';

type ReportPeriod = 'daily' | 'weekly' | 'monthly';

const reports = [
  { id: 'r1', title: 'Daily Summary Report',           period: 'daily',   date: 'Jun 26, 2025', size: '1.2 MB', status: 'ready' },
  { id: 'r2', title: 'Weekly Analytics Report',        period: 'weekly',  date: 'Jun 22, 2025', size: '3.8 MB', status: 'ready' },
  { id: 'r3', title: 'Monthly Complaint Report — Jun', period: 'monthly', date: 'Jun 01, 2025', size: '8.4 MB', status: 'ready' },
  { id: 'r4', title: 'Department Performance Report',  period: 'monthly', date: 'May 31, 2025', size: '5.1 MB', status: 'ready' },
  { id: 'r5', title: 'AI Insights Report',             period: 'weekly',  date: 'Jun 15, 2025', size: '2.2 MB', status: 'ready' },
  { id: 'r6', title: 'Emergency Response Report',      period: 'monthly', date: 'May 01, 2025', size: '4.7 MB', status: 'ready' },
];

const periodBadge: Record<ReportPeriod, string> = {
  daily:   'bg-blue-50 text-blue-600',
  weekly:  'bg-purple-50 text-purple-600',
  monthly: 'bg-green-50 text-green-600',
};

export default function ReportsPage() {
  const [period, setPeriod] = useState<ReportPeriod | 'all'>('all');
  const filtered = period === 'all' ? reports : reports.filter(r => r.period === period);

  return (
    <AppShell>
      <Toaster position="top-right" />
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <FileText size={20} className="text-primary-600" /> Reports
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">Download and preview city reports</p>
          </div>
          <button onClick={() => toast.success('Generating new report…')} className="btn-primary">
            + Generate Report
          </button>
        </div>

        {/* Period tabs */}
        <div className="flex gap-2 flex-wrap">
          {(['all','daily','weekly','monthly'] as const).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all',
                period === p ? 'bg-primary-600 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-200'
              )}
            >
              {p === 'all' ? 'All Reports' : p}
            </button>
          ))}
        </div>

        {/* Reports grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="card hover:shadow-card-hover transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                  <FileText size={18} className="text-primary-600" />
                </div>
                <span className={cn('badge capitalize text-xs', periodBadge[r.period as ReportPeriod])}>{r.period}</span>
              </div>
              <h3 className="font-semibold text-slate-800 text-sm">{r.title}</h3>
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Calendar size={11} />{r.date}</span>
                <span>{r.size}</span>
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => toast.success('Opening preview…')} className="btn-secondary flex-1 justify-center text-xs py-2">
                  <Eye size={13} /> Preview
                </button>
                <button onClick={() => toast.success('Downloading PDF…')} className="btn-primary flex-1 justify-center text-xs py-2">
                  <Download size={13} /> PDF
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
