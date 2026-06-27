import AppShell from '@/components/layout/AppShell';
import ComplaintTrendChart from '@/components/charts/ComplaintTrendChart';
import MonthlyBarChart from '@/components/charts/MonthlyBarChart';
import CategoryPieChart from '@/components/charts/CategoryPieChart';
import WardBarChart from '@/components/charts/WardBarChart';
import DeptRadarChart from '@/components/charts/DeptRadarChart';
import { BarChart3, Download, Filter } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 size={20} className="text-primary-600" /> Analytics
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">City-wide complaint analytics and insights</p>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary text-sm">
              <Filter size={14} /> Filter
            </button>
            <button className="btn-primary text-sm">
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total this month', value: '540',  sub: '+8% vs last month',  color: 'text-primary-600' },
            { label: 'Resolution rate',  value: '92.6%',sub: '+2.1% vs last month',color: 'text-green-600' },
            { label: 'Avg response',     value: '2.4h', sub: '-0.3h improvement',  color: 'text-cyan-600' },
            { label: 'Satisfaction',     value: '87%',  sub: '+5pts this month',   color: 'text-purple-600' },
          ].map(s => (
            <div key={s.label} className="card">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-sm text-slate-600 mt-0.5 font-medium">{s.label}</p>
              <p className="text-xs text-slate-400 mt-1">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ComplaintTrendChart />
          <MonthlyBarChart />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <CategoryPieChart />
          <WardBarChart />
          <DeptRadarChart />
        </div>

        {/* Resolution Rate table */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Department Resolution Rate</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50/60">
                  {['Department','Total','Resolved','Pending','Rate','Trend'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { dept:'Roads',       total:342, resolved:246, pending:96,  rate:71.9, trend:'+3%' },
                  { dept:'Water',       total:198, resolved:175, pending:23,  rate:88.4, trend:'+5%' },
                  { dept:'Electricity', total:154, resolved:100, pending:54,  rate:64.9, trend:'-2%' },
                  { dept:'Sanitation',  total:410, resolved:374, pending:36,  rate:91.2, trend:'+7%' },
                  { dept:'Police',      total:87,  resolved:68,  pending:19,  rate:78.2, trend:'+1%' },
                ].map(r => (
                  <tr key={r.dept} className="hover:bg-slate-50/60 transition">
                    <td className="px-4 py-3 font-medium text-slate-700">{r.dept}</td>
                    <td className="px-4 py-3 text-slate-600">{r.total}</td>
                    <td className="px-4 py-3 text-green-600 font-medium">{r.resolved}</td>
                    <td className="px-4 py-3 text-amber-600 font-medium">{r.pending}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full">
                          <div className="h-full bg-primary-500 rounded-full" style={{ width: `${r.rate}%` }} />
                        </div>
                        <span className="text-slate-600">{r.rate}%</span>
                      </div>
                    </td>
                    <td className={`px-4 py-3 font-medium ${r.trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>{r.trend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
