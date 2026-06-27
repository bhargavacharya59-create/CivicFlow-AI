import AppShell from '@/components/layout/AppShell';
import { departments } from '@/data/mock';
import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

function ProgressBar({ value }: { value: number }) {
  const color = value >= 85 ? 'bg-green-500' : value >= 70 ? 'bg-primary-500' : 'bg-amber-500';
  return (
    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
      <div className={cn('h-full rounded-full transition-all duration-500', color)} style={{ width: `${value}%` }} />
    </div>
  );
}

export default function DepartmentsPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Building2 size={20} className="text-primary-600" /> Departments
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">Department performance and case overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {departments.map((dept, i) => (
            <div
              key={dept.id}
              className="card hover:shadow-card-hover transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold', dept.color)}>
                  {dept.name.slice(0, 2).toUpperCase()}
                </div>
                <span className={cn(
                  'badge text-xs',
                  dept.performance >= 85 ? 'bg-green-50 text-green-600' :
                  dept.performance >= 70 ? 'bg-primary-50 text-primary-600' : 'bg-amber-50 text-amber-600'
                )}>
                  {dept.performance}% efficiency
                </span>
              </div>

              <h3 className="font-semibold text-slate-800">{dept.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">Head: {dept.head}</p>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-orange-50 rounded-xl p-3">
                  <p className="text-xl font-bold text-orange-600">{dept.openCases}</p>
                  <p className="text-xs text-orange-400 mt-0.5">Open Cases</p>
                </div>
                <div className="bg-green-50 rounded-xl p-3">
                  <p className="text-xl font-bold text-green-600">{dept.resolved}</p>
                  <p className="text-xs text-green-400 mt-0.5">Resolved</p>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span>Performance Score</span>
                  <span className="font-medium">{dept.performance}/100</span>
                </div>
                <ProgressBar value={dept.performance} />
              </div>

              <button className="btn-secondary w-full mt-4 text-xs justify-center">View Department</button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
