'use client';

import { useState } from 'react';
import { Users, Truck, Wrench, MapPin, Clock, UserCheck, CheckCircle, Siren, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';
import { useReportStore } from '@/store/reportStore';
import type { Resource, CitizenReport } from '@/types';

// ── Static resource list (mutated via local state) ────────────────────────
import { resources as seedResources } from '@/data/mock';

// ── Issue → specialty mapping ─────────────────────────────────────────────
const ISSUE_SPECIALTY: Record<string, string[]> = {
  'flood':           ['Flood & Water', 'Disaster Response'],
  'fire':            ['Fire', 'Disaster Response'],
  'road-accident':   ['Roads & Infrastructure', 'Disaster Response'],
  'landslide':       ['Disaster Response', 'Roads & Infrastructure'],
  'water-leakage':   ['Water & Pipeline', 'Flood & Water'],
  'power-outage':    ['Power & Electrical'],
  'garbage-overflow':['Garbage & Sanitation'],
  'tree-fall':       ['Roads & Infrastructure'],
  'other':           [],
};

function isTeamCompatible(resource: Resource, issueType: string): boolean {
  if (resource.type !== 'team') return true; // vehicles/equipment are universal
  const allowed = ISSUE_SPECIALTY[issueType] ?? [];
  if (allowed.length === 0) return true;
  return allowed.some(s => resource.specialty?.includes(s));
}

// ── Icons / colours ────────────────────────────────────────────────────────
const typeIcon: Record<string, React.ElementType> = { team:Users, vehicle:Truck, equipment:Wrench };
const typeColor: Record<string, string> = {
  team:      'bg-purple-50 text-purple-600',
  vehicle:   'bg-blue-50   text-blue-600',
  equipment: 'bg-amber-50  text-amber-600',
};
const statusConfig: Record<string, { bg:string; text:string; dot:string }> = {
  available:   { bg:'bg-green-50',  text:'text-green-600',  dot:'bg-green-500' },
  deployed:    { bg:'bg-blue-50',   text:'text-blue-600',   dot:'bg-blue-500'  },
  maintenance: { bg:'bg-amber-50',  text:'text-amber-600',  dot:'bg-amber-400' },
};

// ── Assign modal ───────────────────────────────────────────────────────────
function AssignModal({
  resource, reports, onAssign, onClose,
}: {
  resource:  Resource;
  reports:   CitizenReport[];
  onAssign:  (reportId: string) => void;
  onClose:   () => void;
}) {
  const [selected, setSelected] = useState('');

  // Only show reports whose issue type is compatible with this resource's specialty
  const compatible = reports.filter(r =>
    !r.assignedTeam && isTeamCompatible(resource, r.issueType)
  );
  // Incompatible unassigned (can still assign in emergency)
  const incompatible = reports.filter(r =>
    !r.assignedTeam && !isTeamCompatible(resource, r.issueType)
  );

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}>
      <motion.div initial={{ scale:0.95, opacity:0 }} animate={{ scale:1, opacity:1 }}
        className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}>

        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-slate-800 dark:text-white">Assign: {resource.name}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
        </div>
        {resource.specialty && (
          <p className="text-xs text-primary-600 mb-3 font-medium">🎯 Speciality: {resource.specialty}</p>
        )}

        {/* Compatible reports */}
        {compatible.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-1 rounded-lg mb-2 inline-block">
              ✅ Compatible reports ({compatible.length})
            </p>
            <div className="space-y-2">
              {compatible.map(r => (
                <label key={r.id} className={cn(
                  'flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all',
                  selected === r.id ? 'border-primary-400 bg-primary-50' : 'border-slate-200 hover:border-primary-200'
                )}>
                  <input type="radio" name="report" value={r.id} checked={selected === r.id}
                    onChange={() => setSelected(r.id)} className="mt-1 accent-primary-600"/>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {r.id} — {r.issueType.replace(/-/g,' ')}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500">{r.location} · {r.citizenName}</p>
                    <span className={cn('inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase',
                      r.priority === 'critical' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600')}>
                      {r.priority}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Incompatible — emergency only */}
        {incompatible.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-lg mb-2 inline-flex items-center gap-1">
              <Siren size={11}/> Emergency assignment — outside speciality ({incompatible.length})
            </p>
            <div className="space-y-2">
              {incompatible.map(r => (
                <label key={r.id} className={cn(
                  'flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all border-dashed',
                  selected === r.id ? 'border-amber-400 bg-amber-50' : 'border-slate-200 hover:border-amber-200'
                )}>
                  <input type="radio" name="report" value={r.id} checked={selected === r.id}
                    onChange={() => setSelected(r.id)} className="mt-1 accent-amber-500"/>
                  <div>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {r.id} — {r.issueType.replace(/-/g,' ')}
                    </p>
                    <p className="text-xs text-slate-500">{r.location}</p>
                    <span className="inline-block mt-1 text-[10px] font-bold bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full uppercase">
                      ⚠ Emergency cross-assignment
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {compatible.length === 0 && incompatible.length === 0 && (
          <p className="text-sm text-slate-400 text-center py-6">All reports are assigned ✅</p>
        )}

        <div className="flex gap-2 mt-4">
          <button onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
          <button disabled={!selected} onClick={() => onAssign(selected)}
            className="btn-primary flex-1 justify-center disabled:opacity-40">
            <UserCheck size={14}/> Assign Now
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Emergency Request Modal ────────────────────────────────────────────────
function EmergencyModal({ report, onClose }: { report: CitizenReport; onClose: () => void }) {
  const handleRequest = () => {
    toast.success(`🚨 Emergency request sent for ${report.id} — nearest available team will be dispatched`, { duration: 4000 });
    onClose();
  };
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}>
      <motion.div initial={{ scale:0.95 }} animate={{ scale:1 }}
        className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center"
        onClick={e => e.stopPropagation()}>
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Siren size={32} className="text-red-500"/>
        </div>
        <h3 className="font-bold text-slate-800 dark:text-white text-lg mb-1">Request Emergency Dispatch</h3>
        <p className="text-sm text-slate-500 mb-2">
          No compatible team is currently free for <strong>{report.id}</strong>.
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300 bg-amber-50 rounded-xl p-3 mb-5">
          This will dispatch the <strong>nearest available team</strong> regardless of speciality.
          Use only when no other option is available.
        </p>
        <div className="flex gap-2">
          <button onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
          <button onClick={handleRequest}
            className="flex-1 justify-center bg-red-500 hover:bg-red-600 text-white text-sm font-medium
                       rounded-xl px-4 py-2.5 flex items-center gap-2 transition active:scale-95">
            <Siren size={14}/> Send Emergency Request
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main section ───────────────────────────────────────────────────────────
export default function ResourcesSection() {
  const reports       = useReportStore(s => s.reports);
  const updateStatus  = useReportStore(s => s.updateStatus);

  // Local resource state (so assign/recall updates live without page refresh)
  const [resourceList, setResourceList] = useState<Resource[]>(() =>
    seedResources.map(r => ({ ...r }))
  );

  const [typeFilter,   setTypeFilter]   = useState<'all'|'team'|'vehicle'|'equipment'>('all');
  const [statusFilter, setStatusFilter] = useState<'all'|'available'|'deployed'|'maintenance'>('all');
  const [assignTarget, setAssignTarget] = useState<Resource | null>(null);
  const [emergencyTarget, setEmergency] = useState<CitizenReport | null>(null);

  // Unassigned reports needing a team
  const needsTeam = reports.filter(r => !r.assignedTeam && (r.priority === 'critical' || r.priority === 'high'));

  // Reports that have NO compatible available team
  const noTeamAvailable = needsTeam.filter(r => {
    return !resourceList.some(res =>
      res.status === 'available' && isTeamCompatible(res, r.issueType)
    );
  });

  const filtered = resourceList.filter(r =>
    (typeFilter   === 'all' || r.type   === typeFilter) &&
    (statusFilter === 'all' || r.status === statusFilter)
  );

  const available   = resourceList.filter(r => r.status === 'available').length;
  const deployed    = resourceList.filter(r => r.status === 'deployed').length;
  const maintenance = resourceList.filter(r => r.status === 'maintenance').length;

  // ── Assign: update resource + report ──────────────────────────────────
  const handleAssign = (resource: Resource, reportId: string) => {
    setResourceList(prev =>
      prev.map(r => r.id === resource.id
        ? { ...r, status: 'deployed' as const, assignedTo: reportId }
        : r)
    );
    updateStatus(reportId, 'in-progress', resource.name);
    toast.success(`✅ ${resource.name} assigned to ${reportId}`);
    setAssignTarget(null);
  };

  // ── Recall: free up a resource ─────────────────────────────────────────
  const handleRecall = (resource: Resource) => {
    const prevIncident = resource.assignedTo;
    setResourceList(prev =>
      prev.map(r => r.id === resource.id
        ? { ...r, status: 'available' as const, assignedTo: undefined, eta: undefined }
        : r)
    );
    if (prevIncident) updateStatus(prevIncident, 'pending', undefined);
    toast.success(`${resource.name} recalled — now available`);
  };

  return (
    <div className="space-y-5">
      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:'Available',  value:available,        color:'text-green-600', bg:'bg-green-50',  dot:'bg-green-500' },
          { label:'Deployed',   value:deployed,          color:'text-blue-600',  bg:'bg-blue-50',   dot:'bg-blue-500'  },
          { label:'Maintenance',value:maintenance,       color:'text-amber-600', bg:'bg-amber-50',  dot:'bg-amber-400' },
          { label:'Needs Team', value:needsTeam.length,  color:'text-red-600',   bg:'bg-red-50',    dot:'bg-red-500'   },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.07 }}
            className={cn('card border-0 text-center', s.bg)}>
            <div className="flex justify-center mb-1">
              <span className={cn('w-2.5 h-2.5 rounded-full', s.dot)}/>
            </div>
            <p className={cn('text-3xl font-bold', s.color)}>{s.value}</p>
            <p className="text-xs text-slate-500 mt-1 font-medium">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Unassigned alerts */}
      {needsTeam.length > 0 && (
        <div className="card bg-red-50 border-red-100 flex items-start gap-3">
          <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5"/>
          <div className="flex-1">
            <p className="text-sm font-bold text-red-700">
              {needsTeam.length} report{needsTeam.length > 1 ? 's' : ''} need team assignment
            </p>
            <p className="text-xs text-red-600 mt-0.5">
              {needsTeam.map(r => r.id).join(', ')}
            </p>
          </div>
        </div>
      )}

      {/* Emergency buttons for reports with no compatible team */}
      {noTeamAvailable.length > 0 && (
        <div className="card bg-amber-50 border-amber-100 space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Siren size={15} className="text-amber-600"/>
            <p className="text-sm font-bold text-amber-700">No compatible team available — request emergency?</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {noTeamAvailable.map(r => (
              <button key={r.id} onClick={() => setEmergency(r)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200
                           text-amber-700 text-xs font-semibold transition">
                <Siren size={12}/> {r.id} — {r.issueType.replace(/-/g,' ')}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Filter bar */}
      <div className="flex flex-wrap gap-2">
        <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {(['all','team','vehicle','equipment'] as const).map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all',
                typeFilter === t ? 'bg-white dark:bg-slate-700 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
              {t}
            </button>
          ))}
        </div>
        <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {(['all','available','deployed','maintenance'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all',
                statusFilter === s ? 'bg-white dark:bg-slate-700 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
              {s}
            </button>
          ))}
        </div>
        <span className="badge bg-primary-50 text-primary-600 self-center">{filtered.length} resources</span>
      </div>

      {/* Resource cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((r, i) => {
          const TIcon = typeIcon[r.type] ?? Users;
          const sc    = statusConfig[r.status];

          // How many unassigned reports are compatible with this resource?
          const compatibleCount = needsTeam.filter(rep =>
            isTeamCompatible(r, rep.issueType)
          ).length;

          return (
            <motion.div key={r.id} layout
              initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.04 }}
              className="card hover:shadow-card-hover transition-shadow dark:bg-slate-800">
              <div className="flex items-start justify-between mb-3">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', typeColor[r.type])}>
                  <TIcon size={18}/>
                </div>
                <div className="flex items-center gap-2">
                  {/* Badge: how many compatible reports */}
                  {r.status === 'available' && compatibleCount > 0 && (
                    <span className="text-[10px] bg-red-50 text-red-600 font-bold px-2 py-0.5 rounded-full">
                      {compatibleCount} match
                    </span>
                  )}
                  <span className={cn('badge flex items-center gap-1 capitalize', sc.bg, sc.text)}>
                    <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)}/>
                    {r.status}
                  </span>
                </div>
              </div>

              <h3 className="font-semibold text-slate-800 dark:text-white text-sm">{r.name}</h3>
              <p className="text-xs text-slate-400 capitalize mt-0.5">{r.type}</p>
              {r.specialty && (
                <p className="text-xs text-primary-600 mt-1 font-medium">🎯 {r.specialty}</p>
              )}
              {r.assignedTo && (
                <p className="text-xs text-blue-600 mt-1 font-medium">📋 {r.assignedTo}</p>
              )}

              <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                <span className="flex items-center gap-1"><MapPin size={11}/>{r.location}</span>
                {r.eta && r.eta !== '—' && <span className="flex items-center gap-1"><Clock size={11}/>ETA {r.eta}</span>}
                {r.members != null && <span className="flex items-center gap-1"><Users size={11}/>{r.members} members</span>}
              </div>

              <div className="flex gap-2 mt-4">
                <button className="btn-secondary text-xs py-1.5 flex-1 justify-center">Details</button>

                {r.status === 'available' && (
                  <button onClick={() => setAssignTarget(r)}
                    className="btn-primary text-xs py-1.5 flex-1 justify-center">
                    <UserCheck size={13}/> Assign
                  </button>
                )}

                {r.status === 'deployed' && (
                  <button onClick={() => handleRecall(r)}
                    className="flex-1 justify-center border border-orange-200 text-orange-600
                               rounded-xl hover:bg-orange-50 dark:hover:bg-orange-900/20
                               transition text-xs flex items-center gap-1 py-1.5">
                    <CheckCircle size={13}/> Recall
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {assignTarget && (
          <AssignModal
            resource={assignTarget}
            reports={needsTeam}
            onAssign={(rid) => handleAssign(assignTarget, rid)}
            onClose={() => setAssignTarget(null)}
          />
        )}
        {emergencyTarget && (
          <EmergencyModal
            report={emergencyTarget}
            onClose={() => setEmergency(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
