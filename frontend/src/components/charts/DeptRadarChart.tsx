'use client';

import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, Tooltip,
} from 'recharts';
import { deptPerformance } from '@/data/mock';

export default function DeptRadarChart() {
  return (
    <div className="card">
      <h3 className="font-semibold text-slate-800 mb-4">Department Performance</h3>
      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={deptPerformance}>
          <PolarGrid stroke="#f1f5f9" />
          <PolarAngleAxis dataKey="dept" tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <Radar name="Score" dataKey="score" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} strokeWidth={2} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,.08)', fontSize: 12 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
