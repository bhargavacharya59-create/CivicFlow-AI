'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { complaintTrend } from '@/data/mock';

export default function ComplaintTrendChart() {
  return (
    <div className="card">
      <h3 className="font-semibold text-slate-800 mb-4">Complaint Trend (7 Days)</h3>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={complaintTrend} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradComplaints" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradResolved" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,.08)', fontSize: 12 }}
            cursor={{ stroke: '#e2e8f0', strokeWidth: 1 }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Area type="monotone" dataKey="complaints" stroke="#3b82f6" strokeWidth={2} fill="url(#gradComplaints)" name="Complaints" />
          <Area type="monotone" dataKey="resolved"   stroke="#22c55e" strokeWidth={2} fill="url(#gradResolved)"   name="Resolved" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
