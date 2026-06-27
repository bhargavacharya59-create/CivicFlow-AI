'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { wardData } from '@/data/mock';

const colors = ['#3b82f6','#8b5cf6','#06b6d4','#f59e0b','#22c55e','#ef4444'];

export default function WardBarChart() {
  return (
    <div className="card">
      <h3 className="font-semibold text-slate-800 mb-4">Ward-wise Complaints</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={wardData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={20}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="ward" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,.08)', fontSize: 12 }}
            cursor={{ fill: '#f8fafc' }}
          />
          <Bar dataKey="complaints" radius={[6, 6, 0, 0]} name="Complaints">
            {wardData.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
