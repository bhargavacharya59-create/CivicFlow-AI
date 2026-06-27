import AppShell from '@/components/layout/AppShell';
import { emergencyAlerts, resources } from '@/data/mock';
import { AlertTriangle, Waves, Flame, Droplets, CloudRain, Siren } from 'lucide-react';
import { cn } from '@/lib/utils';
import SmartMap from '@/components/maps/SmartMap';

const typeConfig: Record<string, { icon: React.ElementType; bg: string; text: string }> = {
  flood:    { icon: Waves,     bg: 'bg-blue-50',   text: 'text-blue-600' },
  fire:     { icon: Flame,     bg: 'bg-red-50',    text: 'text-red-600' },
  pipeline: { icon: Droplets,  bg: 'bg-cyan-50',   text: 'text-cyan-600' },
  rainfall: { icon: CloudRain, bg: 'bg-indigo-50', text: 'text-indigo-600' },
  other:    { icon: Siren,     bg: 'bg-slate-50',  text: 'text-slate-600' },
};

const severityBorder: Record<string, string> = {
  critical: 'border-red-200',
  high:     'border-orange-200',
  medium:   'border-amber-200',
  low:      'border-slate-200',
};

const deployedResources = resources.filter(r => r.status === 'deployed' || r.status === 'available');

export default function DisasterCommandPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
            <AlertTriangle size={18} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Disaster Command Center</h2>
            <p className="text-sm text-slate-400">Real-time emergency monitoring and response coordination</p>
          </div>
          <div className="ml-auto flex items-center gap-2 bg-red-50 border border-red-100 px-4 py-2 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm font-semibold text-red-600">ALERT MODE ACTIVE</span>
          </div>
        </div>

        {/* Status overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Alerts',  value: emergencyAlerts.length, color: 'text-red-600',    bg: 'bg-red-50' },
            { label: 'Critical',       value: emergencyAlerts.filter(e=>e.severity==='critical').length, color:'text-red-600', bg:'bg-red-50' },
            { label: 'Teams Deployed', value: resources.filter(r=>r.status==='deployed').length, color:'text-blue-600', bg:'bg-blue-50' },
            { label: 'Zones Affected', value: 3, color: 'text-amber-600', bg: 'bg-amber-50' },
          ].map(s => (
            <div key={s.label} className={cn('card', s.bg, 'border-0')}>
              <p className={cn('text-3xl font-bold', s.color)}>{s.value}</p>
              <p className="text-sm text-slate-600 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Map */}
          <div className="xl:col-span-2">
            <SmartMap height="420px" />
          </div>

          {/* Emergency alerts */}
          <div className="card overflow-y-auto max-h-[420px]">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Siren size={16} className="text-red-500" /> Active Emergencies
            </h3>
            <div className="space-y-3">
              {emergencyAlerts.map(alert => {
                const cfg = typeConfig[alert.type];
                const DIcon = cfg.icon;
                return (
                  <div key={alert.id} className={cn('p-3 rounded-xl border', cfg.bg, severityBorder[alert.severity])}>
                    <div className="flex items-start gap-2">
                      <div className={cn('w-8 h-8 rounded-lg bg-white/70 flex items-center justify-center shrink-0')}>
                        <DIcon size={15} className={cfg.text} />
                      </div>
                      <div className="flex-1">
                        <p className={cn('text-sm font-semibold', cfg.text)}>{alert.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{alert.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[10px] text-slate-400">{alert.ward} · {alert.timestamp}</span>
                          <button className="text-xs font-medium text-primary-600 hover:text-primary-700">Deploy →</button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Resource deployment */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Resource Deployment Status</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50/60">
                  {['Resource','Type','Status','Location','ETA','Action'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {deployedResources.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50/60 transition">
                    <td className="px-4 py-3 font-medium text-slate-700">{r.name}</td>
                    <td className="px-4 py-3 text-slate-500 capitalize">{r.type}</td>
                    <td className="px-4 py-3">
                      <span className={cn('badge capitalize',
                        r.status === 'deployed'  ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                      )}>{r.status}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{r.location}</td>
                    <td className="px-4 py-3 text-slate-500">{r.eta ?? '—'}</td>
                    <td className="px-4 py-3">
                      <button className="btn-secondary text-xs py-1 px-3">Reassign</button>
                    </td>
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
