'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { monthlyData } from '@/data/mock';

export default function MonthlyBarChart() {
  return (
    <div className="card">
      <h3 className="font-semibold text-slate-800 mb-4">Monthly Comparison</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={14}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,.08)', fontSize: 12 }}
            cursor={{ fill: '#f8fafc' }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="complaints" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Complaints" />
          <Bar dataKey="resolved"   fill="#22c55e" radius={[4, 4, 0, 0]} name="Resolved" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
