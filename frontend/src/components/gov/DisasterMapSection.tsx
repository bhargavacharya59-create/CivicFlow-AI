'use client';

import { useState } from 'react';
import {
  APIProvider, Map, AdvancedMarker,
  InfoWindow, useMap,
} from '@vis.gl/react-google-maps';
import { emergencyAlerts } from '@/data/mock';
import { useReportStore }  from '@/store/reportStore';
import { Layers, ZoomIn, ZoomOut, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const MAP_API_KEY = process.env.NEXT_PUBLIC_MAPS_API_KEY ?? '';

const issueColor: Record<string, string> = {
  flood:'#3b82f6', fire:'#ef4444', 'road-accident':'#f97316',
  landslide:'#84cc16', 'water-leakage':'#06b6d4', 'power-outage':'#f59e0b',
  'garbage-overflow':'#22c55e', 'tree-fall':'#8b5cf6', other:'#6b7280',
};

const issueEmoji: Record<string, string> = {
  flood:'🌊', fire:'🔥', 'road-accident':'🚗', landslide:'⛰️',
  'water-leakage':'💧', 'power-outage':'⚡', 'garbage-overflow':'🗑️',
  'tree-fall':'🌳', other:'📋',
};

const LAYERS = ['Flood','Fire','Road','Water','Power','Garbage','All Incidents','Wards'];

function ZoomControls() {
  const map = useMap();
  return (
    <div className="absolute top-16 right-4 z-10 flex flex-col gap-2">
      <button onClick={() => map?.setZoom((map.getZoom() ?? 13) + 1)}
        className="w-9 h-9 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center hover:bg-slate-50 transition">
        <ZoomIn size={14} className="text-slate-600" />
      </button>
      <button onClick={() => map?.setZoom((map.getZoom() ?? 13) - 1)}
        className="w-9 h-9 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center hover:bg-slate-50 transition">
        <ZoomOut size={14} className="text-slate-600" />
      </button>
    </div>
  );
}

export default function DisasterMapSection() {
  const reports     = useReportStore(s => s.reports);
  const [selected, setSelected]         = useState<string | null>(null);
  const [showFilters, setShowFilters]   = useState(false);
  const [activeLayers, setActiveLayers] = useState(['All Incidents','Wards']);

  const selectedReport = reports.find(r => r.id === selected);

  return (
    <div className="space-y-4">
      {/* Alert strip */}
      <div className="flex gap-3 overflow-x-auto pb-1">
        {emergencyAlerts.map(a => {
          const colors: Record<string,string> = {
            critical:'bg-red-50 border-red-200 text-red-700',
            high:'bg-orange-50 border-orange-200 text-orange-700',
            medium:'bg-amber-50 border-amber-200 text-amber-700',
          };
          return (
            <div key={a.id} className={cn('flex items-center gap-2 px-3 py-2 rounded-xl border shrink-0 text-sm font-medium', colors[a.severity] ?? colors.medium)}>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              {a.title} · {a.ward}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        {/* Map */}
        <div className="xl:col-span-3 relative rounded-2xl overflow-hidden shadow-card" style={{ height:'500px' }}>
          {!MAP_API_KEY ? (
            <div className="w-full h-full bg-slate-100 flex items-center justify-center">
              <p className="text-slate-400 text-sm">Google Maps API key missing in .env.local</p>
            </div>
          ) : (
            <APIProvider apiKey={MAP_API_KEY}>
              <Map
                defaultCenter={{ lat:19.076, lng:72.877 }}
                defaultZoom={13}
                disableDefaultUI
                mapId="civicflow-gov-map"
                style={{ width:'100%', height:'100%' }}
              >
                {/* Incident markers from live store */}
                {reports.map(r => {
                  const color = issueColor[r.issueType] ?? '#6b7280';
                  const size  = r.priority === 'critical' ? 28 : r.priority === 'high' ? 24 : 20;
                  return (
                    <AdvancedMarker
                      key={r.id}
                      position={{ lat:r.lat, lng:r.lng }}
                      onClick={() => setSelected(r.id)}
                    >
                      <div style={{
                        width:size, height:size, borderRadius:'50%',
                        background:color, border:'2.5px solid white',
                        boxShadow:`0 2px 8px ${color}80`,
                        display:'flex', alignItems:'center', justifyContent:'center',
                        fontSize:size*0.5, cursor:'pointer',
                      }}>
                        {issueEmoji[r.issueType]}
                      </div>
                    </AdvancedMarker>
                  );
                })}

                {/* Emergency zone markers */}
                {emergencyAlerts.filter(a => a.lat && a.lng).map(a => (
                  <AdvancedMarker key={a.id} position={{ lat:a.lat!, lng:a.lng! }}>
                    <div style={{
                      width:48, height:48, borderRadius:'50%',
                      background:a.severity==='critical' ? '#ef444415' : '#f9731615',
                      border:`2px dashed ${a.severity==='critical' ? '#ef4444' : '#f97316'}`,
                      display:'flex', alignItems:'center', justifyContent:'center', fontSize:20,
                    }}>
                      {a.type==='flood'?'🌊':a.type==='fire'?'🔥':'⚠️'}
                    </div>
                  </AdvancedMarker>
                ))}

                {/* Info window */}
                {selected && selectedReport && (
                  <InfoWindow
                    position={{ lat:selectedReport.lat, lng:selectedReport.lng }}
                    onCloseClick={() => setSelected(null)}
                    maxWidth={240}
                  >
                    <div style={{ fontFamily:'Inter,sans-serif', padding:'4px 2px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:8 }}>
                        <span style={{ fontSize:18 }}>{issueEmoji[selectedReport.issueType]}</span>
                        <div>
                          <p style={{ fontWeight:700, fontSize:13, margin:0, color:'#1e293b' }}>{selectedReport.id}</p>
                          <p style={{ fontSize:11, color:'#64748b', margin:0, textTransform:'capitalize' }}>
                            {selectedReport.issueType.replace(/-/g,' ')}
                          </p>
                        </div>
                      </div>
                      <p style={{ fontSize:11, color:'#475569', margin:'0 0 3px' }}><strong>👤</strong> {selectedReport.citizenName}</p>
                      <p style={{ fontSize:11, color:'#475569', margin:'0 0 3px' }}><strong>📍</strong> {selectedReport.location}</p>
                      <p style={{ fontSize:11, color:'#475569', margin:'0 0 8px' }}><strong>🕐</strong> {selectedReport.submittedAt}</p>
                      <div style={{ display:'flex', gap:6 }}>
                        <span style={{ background:`${issueColor[selectedReport.issueType]}20`, color:issueColor[selectedReport.issueType], padding:'2px 8px', borderRadius:999, fontSize:10, fontWeight:700, textTransform:'capitalize' }}>{selectedReport.priority}</span>
                        <span style={{ background:'#e2e8f0', color:'#475569', padding:'2px 8px', borderRadius:999, fontSize:10, textTransform:'capitalize' }}>{selectedReport.status.replace('-',' ')}</span>
                      </div>
                      {selectedReport.assignedTeam && (
                        <p style={{ marginTop:6, fontSize:10, color:'#2563eb', fontWeight:600 }}>👷 {selectedReport.assignedTeam}</p>
                      )}
                    </div>
                  </InfoWindow>
                )}

                <ZoomControls />
              </Map>
            </APIProvider>
          )}

          {/* Filter button */}
          <div className="absolute top-4 right-4 z-10">
            <button onClick={() => setShowFilters(v => !v)}
              className="w-9 h-9 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center hover:bg-primary-50 transition">
              <Filter size={14} className="text-slate-600" />
            </button>
          </div>

          {/* Layer panel */}
          {showFilters && (
            <motion.div initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }}
              className="absolute top-16 right-14 z-10 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 w-40">
              <div className="flex items-center gap-1.5 mb-2">
                <Layers size={12} className="text-primary-600" />
                <span className="text-xs font-semibold text-slate-700">Layers</span>
              </div>
              {LAYERS.map(l => (
                <label key={l} className="flex items-center gap-2 py-1 cursor-pointer">
                  <input type="checkbox" checked={activeLayers.includes(l)}
                    onChange={() => setActiveLayers(p => p.includes(l) ? p.filter(x=>x!==l) : [...p,l])}
                    className="w-3.5 h-3.5 accent-primary-600" />
                  <span className="text-xs text-slate-600">{l}</span>
                </label>
              ))}
            </motion.div>
          )}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 z-10 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-100 p-3">
            <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Issue Types</p>
            {Object.entries(issueColor).slice(0,6).map(([type, color]) => (
              <div key={type} className="flex items-center gap-1.5 mb-1 last:mb-0">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background:color }} />
                <span className="text-[10px] text-slate-600 capitalize">{type.replace(/-/g,' ')}</span>
              </div>
            ))}
          </div>

          {/* Live count */}
          <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-100 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-700">{reports.length} incidents live</span>
            </div>
          </div>
        </div>

        {/* Sidebar — live from store */}
        <div className="space-y-3">
          <div className="card">
            <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-200 mb-3">Incident Summary</h3>
            {[
              { label:'Critical', count:reports.filter(r=>r.priority==='critical').length, color:'bg-red-500' },
              { label:'High',     count:reports.filter(r=>r.priority==='high').length,     color:'bg-orange-400' },
              { label:'Medium',   count:reports.filter(r=>r.priority==='medium').length,   color:'bg-amber-400' },
              { label:'Low',      count:reports.filter(r=>r.priority==='low').length,      color:'bg-green-400' },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-700 last:border-0">
                <div className="flex items-center gap-2">
                  <span className={cn('w-2.5 h-2.5 rounded-full', s.color)} />
                  <span className="text-sm text-slate-600 dark:text-slate-300">{s.label}</span>
                </div>
                <span className="text-sm font-bold text-slate-700 dark:text-white">{s.count}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-200 mb-3">By Issue Type</h3>
            {Object.entries(issueColor).map(([type, color]) => {
              const count = reports.filter(r => r.issueType === type).length;
              if (count === 0) return null;
              return (
                <div key={type} className="flex items-center justify-between py-1.5">
                  <div className="flex items-center gap-2">
                    <span>{issueEmoji[type]}</span>
                    <span className="text-xs text-slate-600 dark:text-slate-300 capitalize">{type.replace(/-/g,' ')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width:`${(count/Math.max(reports.length,1))*100}%`, background:color }} />
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-white w-4 text-right">{count}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
