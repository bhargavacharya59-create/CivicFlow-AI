'use client';

import AppShell from '@/components/layout/AppShell';
import { resources } from '@/data/mock';
import { Package, Users, Truck, Wrench, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  available:   { bg: 'bg-green-50',  text: 'text-green-600',  dot: 'bg-green-500' },
  deployed:    { bg: 'bg-blue-50',   text: 'text-blue-600',   dot: 'bg-blue-500' },
  maintenance: { bg: 'bg-amber-50',  text: 'text-amber-600',  dot: 'bg-amber-500' },
};

const typeIcon: Record<string, React.ElementType> = {
  team: Users, vehicle: Truck, equipment: Wrench,
};

const typeColor: Record<string, string> = {
  team: 'bg-purple-50 text-purple-600',
  vehicle: 'bg-blue-50 text-blue-600',
  equipment: 'bg-amber-50 text-amber-600',
};

const stats = [
  { label: 'Available', value: resources.filter(r => r.status === 'available').length,   icon: '✅', color: 'text-green-600' },
  { label: 'Deployed',  value: resources.filter(r => r.status === 'deployed').length,    icon: '🚀', color: 'text-blue-600' },
  { label: 'Maintenance',value:resources.filter(r => r.status === 'maintenance').length, icon: '🔧', color: 'text-amber-600' },
  { label: 'Total',     value: resources.length,                                          icon: '📦', color: 'text-slate-700' },
];

export default function ResourceAllocationPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Package size={20} className="text-primary-600" /> Resource Allocation
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">Teams, vehicles, and equipment status</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="card text-center">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-slate-500 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Resource grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {resources.map((r, i) => {
            const sc = statusConfig[r.status];
            const TIcon = typeIcon[r.type];
            return (
              <motion.div key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="card hover:shadow-card-hover transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', typeColor[r.type])}>
                    <TIcon size={18} />
                  </div>
                  <span className={cn('badge capitalize', sc.bg, sc.text)}>
                    <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />
                    {r.status}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-800 text-sm">{r.name}</h3>
                <p className="text-xs text-slate-400 capitalize mt-0.5">{r.type}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><MapPin size={11} />{r.location}</span>
                  {r.eta && <span className="flex items-center gap-1"><Clock size={11} />ETA {r.eta}</span>}
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="btn-secondary text-xs py-1.5 px-3">Details</button>
                  {r.status === 'available' && (
                    <button className="btn-primary text-xs py-1.5 px-3">Deploy</button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
