import AppShell from '@/components/layout/AppShell';
import SmartMap from '@/components/maps/SmartMap';
import { Map } from 'lucide-react';

export default function SmartMapPage() {
  return (
    <AppShell>
      <div className="space-y-4 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Map size={20} className="text-primary-600" /> Smart City Map
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">Real-time complaint markers, ward boundaries, and incident layers</p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
          <div className="xl:col-span-3">
            <SmartMap height="calc(100vh - 220px)" />
          </div>
          <div className="space-y-4">
            <div className="card">
              <h3 className="font-semibold text-sm text-slate-700 mb-3">Active Incidents</h3>
              {[
                { label: 'Road Issues',  count: 34, color: 'bg-blue-500' },
                { label: 'Water',        count: 18, color: 'bg-cyan-500' },
                { label: 'Garbage',      count: 22, color: 'bg-amber-500' },
                { label: 'Power',        count: 14, color: 'bg-yellow-500' },
                { label: 'Emergency',    count: 7,  color: 'bg-red-500' },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                    <span className="text-sm text-slate-600">{item.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{item.count}</span>
                </div>
              ))}
            </div>
            <div className="card">
              <h3 className="font-semibold text-sm text-slate-700 mb-3">Ward Summary</h3>
              {['Ward 1','Ward 2','Ward 3','Ward 4','Ward 5','Ward 6'].map((w, i) => (
                <div key={w} className="mb-2 last:mb-0">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-0.5">
                    <span>{w}</span>
                    <span>{[142,98,175,61,120,88][i]}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-500 rounded-full" style={{ width: `${[80,55,100,35,68,50][i]}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
