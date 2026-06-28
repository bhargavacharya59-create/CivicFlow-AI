'use client';

import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts';
import { complaintTrend, monthlyData, categoryData, wardData, deptPerformance, issueTypeBreakdown } from '@/data/mock';
import { Download, TrendingUp, TrendingDown } from 'lucide-react';
import toast from 'react-hot-toast';

const tooltipStyle = {
  contentStyle: { borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,.08)', fontSize: 12 },
  cursor: { fill: '#f8fafc' },
};

function SummaryCard({ label, value, sub, color, up }: { label: string; value: string; sub: string; color: string; up: boolean }) {
  return (
    <div className="card">
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-sm text-slate-600 dark:text-slate-300 font-medium mt-0.5">{label}</p>
      <p className={`text-xs flex items-center gap-1 mt-1 ${up ? 'text-green-600' : 'text-red-500'}`}>
        {up ? <TrendingUp size={11}/> : <TrendingDown size={11}/>} {sub}
      </p>
    </div>
  );
}

export default function AnalyticsSection() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">City Analytics Dashboard</h2>
          <p className="text-sm text-slate-400 mt-0.5">Real-time performance metrics · Jun 2025</p>
        </div>
        <button onClick={() => toast.success('Exporting report PDF…')} className="btn-primary text-sm">
          <Download size={14} /> Export PDF
        </button>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <SummaryCard label="Reports This Month" value="540"  sub="+8% vs last month"   color="text-primary-600" up={true} />
        <SummaryCard label="Resolution Rate"    value="92.6%" sub="+2.1% improvement"  color="text-green-600"   up={true} />
        <SummaryCard label="Avg Response Time"  value="2.4h" sub="-0.3h faster"        color="text-cyan-600"    up={false}/>
        <SummaryCard label="Citizen Satisfaction" value="87%" sub="+5pts this month"   color="text-purple-600"  up={true} />
      </div>

      {/* Row 1 — trend + monthly */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="card">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Report Trend (7 Days)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={complaintTrend} margin={{ top:4, right:4, left:-20, bottom:0 }}>
              <defs>
                <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gRes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} cursor={{ stroke:'#e2e8f0', strokeWidth:1 }} />
              <Legend wrapperStyle={{ fontSize:12 }} />
              <Area type="monotone" dataKey="reports"  stroke="#3b82f6" strokeWidth={2} fill="url(#gR)"   name="Reports" />
              <Area type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} fill="url(#gRes)" name="Resolved" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Monthly Comparison</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} margin={{ top:4, right:4, left:-20, bottom:0 }} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Legend wrapperStyle={{ fontSize:12 }} />
              <Bar dataKey="reports"  fill="#3b82f6" radius={[4,4,0,0]} name="Reports" />
              <Bar dataKey="resolved" fill="#22c55e" radius={[4,4,0,0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2 — category pie + ward bar + radar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Issue Categories</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={52} outerRadius={82} paddingAngle={3} dataKey="value">
                {categoryData.map((e,i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle.contentStyle} formatter={(v:number) => [`${v}%`,'']} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize:11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Ward-wise Reports</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={wardData} margin={{ top:4, right:4, left:-20, bottom:0 }} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="ward" tick={{ fontSize:10, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="reports" name="Reports" radius={[6,6,0,0]}>
                {wardData.map((_,i) => <Cell key={i} fill={['#3b82f6','#8b5cf6','#06b6d4','#f59e0b','#22c55e','#ef4444'][i%6]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Department Performance</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={deptPerformance}>
              <PolarGrid stroke="#f1f5f9" />
              <PolarAngleAxis dataKey="dept" tick={{ fontSize:11, fill:'#94a3b8' }} />
              <Radar name="Score" dataKey="score" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} strokeWidth={2} />
              <Tooltip contentStyle={tooltipStyle.contentStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3 — issue type breakdown table */}
      <div className="card">
        <h3 className="font-semibold text-slate-800 mb-4">Issue Type Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50/60 dark:bg-slate-700/50">
                {['Issue Type','Total','Resolved','Pending','Resolution %'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
              {issueTypeBreakdown.map(row => {
                const pct = Math.round((row.resolved / row.total) * 100);
                return (
                  <tr key={row.type} className="hover:bg-slate-50/60 dark:hover:bg-slate-700/40 transition">
                    <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{row.type}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.total}</td>
                    <td className="px-4 py-3 text-green-600 font-medium">{row.resolved}</td>
                    <td className="px-4 py-3 text-amber-600 font-medium">{row.pending}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-primary-500" style={{ width:`${pct}%` }} />
                        </div>
                        <span className={`text-sm font-medium ${pct >= 85 ? 'text-green-600' : pct >= 70 ? 'text-primary-600' : 'text-amber-600'}`}>{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
