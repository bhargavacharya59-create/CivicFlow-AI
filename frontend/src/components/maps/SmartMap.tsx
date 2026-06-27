'use client';

import { useState, useCallback } from 'react';
import {
  APIProvider, Map, AdvancedMarker, Pin,
  InfoWindow, useMap,
} from '@vis.gl/react-google-maps';
import { Filter, Layers, ZoomIn, ZoomOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useReportStore } from '@/store/reportStore';
import { emergencyAlerts } from '@/data/mock';

const MAP_API_KEY = process.env.NEXT_PUBLIC_MAPS_API_KEY ?? '';

const LAYERS = ['Roads','Garbage','Water','Electricity','Flood','Construction','Hospitals','Police','Fire'];

const priorityColor: Record<string, string> = {
  critical: '#ef4444',
  high:     '#f97316',
  medium:   '#f59e0b',
  low:      '#22c55e',
};

const issueEmoji: Record<string, string> = {
  flood:'🌊', fire:'🔥', 'road-accident':'🚗', landslide:'⛰️',
  'water-leakage':'💧', 'power-outage':'⚡', 'garbage-overflow':'🗑️',
  'tree-fall':'🌳', other:'📋',
};

function ZoomControls() {
  const map = useMap();
  return (
    <div className="absolute top-4 right-14 z-10 flex flex-col gap-2">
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

export default function SmartMap({ height = '500px' }: { height?: string }) {
  const reports         = useReportStore(s => s.reports);
  const [selected, setSelected]     = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [activeLayers, setActiveLayers] = useState<string[]>(['Roads', 'Water']);

  const toggleLayer = (l: string) =>
    setActiveLayers(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l]);

  const selectedReport = reports.find(r => r.id === selected);

  if (!MAP_API_KEY) {
    return (
      <div className="card flex items-center justify-center bg-slate-50" style={{ height }}>
        <p className="text-slate-400 text-sm">Google Maps API key not configured</p>
      </div>
    );
  }

  return (
    <div className="card p-0 overflow-hidden relative" style={{ height }}>
      <APIProvider apiKey={MAP_API_KEY}>
        <Map
          defaultCenter={{ lat: 19.076, lng: 72.877 }}
          defaultZoom={13}
          disableDefaultUI
          mapId="civicflow-map"
          style={{ width: '100%', height: '100%' }}
        >
          {/* Incident markers */}
          {reports.map(r => (
            <AdvancedMarker
              key={r.id}
              position={{ lat: r.lat, lng: r.lng }}
              onClick={() => setSelected(r.id)}
            >
              <div style={{
                width: r.priority === 'critical' ? 28 : r.priority === 'high' ? 24 : 20,
                height: r.priority === 'critical' ? 28 : r.priority === 'high' ? 24 : 20,
                borderRadius: '50%',
                background: priorityColor[r.priority],
                border: '2.5px solid white',
                boxShadow: `0 2px 8px ${priorityColor[r.priority]}80`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                cursor: 'pointer',
                animation: r.priority === 'critical' ? 'pulse 2s infinite' : 'none',
              }}>
                {issueEmoji[r.issueType]}
              </div>
            </AdvancedMarker>
          ))}

          {/* Emergency zone markers */}
          {emergencyAlerts.filter(a => a.lat && a.lng).map(a => (
            <AdvancedMarker
              key={a.id}
              position={{ lat: a.lat!, lng: a.lng! }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: a.severity === 'critical' ? '#ef444420' : '#f9731620',
                border: `2px dashed ${a.severity === 'critical' ? '#ef4444' : '#f97316'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px',
              }}>
                {a.type === 'flood' ? '🌊' : a.type === 'fire' ? '🔥' : '⚠️'}
              </div>
            </AdvancedMarker>
          ))}

          {/* Info window for selected marker */}
          {selected && selectedReport && (
            <InfoWindow
              position={{ lat: selectedReport.lat, lng: selectedReport.lng }}
              onCloseClick={() => setSelected(null)}
              maxWidth={240}
            >
              <div style={{ fontFamily: 'Inter, sans-serif', padding: '4px 2px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:8 }}>
                  <span style={{ fontSize:18 }}>{issueEmoji[selectedReport.issueType]}</span>
                  <div>
                    <p style={{ fontWeight:700, fontSize:13, margin:0, color:'#1e293b' }}>{selectedReport.id}</p>
                    <p style={{ fontSize:11, color:'#64748b', margin:0, textTransform:'capitalize' }}>
                      {selectedReport.issueType.replace(/-/g,' ')}
                    </p>
                  </div>
                </div>
                <p style={{ fontSize:11, color:'#475569', margin:'0 0 3px' }}>
                  <strong>👤</strong> {selectedReport.citizenName}
                </p>
                <p style={{ fontSize:11, color:'#475569', margin:'0 0 3px' }}>
                  <strong>📍</strong> {selectedReport.location}
                </p>
                <p style={{ fontSize:11, color:'#475569', margin:'0 0 8px' }}>
                  <strong>🕐</strong> {selectedReport.submittedAt}
                </p>
                <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                  <span style={{
                    background:`${priorityColor[selectedReport.priority]}20`,
                    color: priorityColor[selectedReport.priority],
                    padding:'2px 8px', borderRadius:999, fontSize:10, fontWeight:700, textTransform:'capitalize',
                  }}>
                    {selectedReport.priority}
                  </span>
                  <span style={{
                    background:'#e2e8f0', color:'#475569',
                    padding:'2px 8px', borderRadius:999, fontSize:10, textTransform:'capitalize',
                  }}>
                    {selectedReport.status.replace('-',' ')}
                  </span>
                </div>
                {selectedReport.assignedTeam && (
                  <p style={{ marginTop:6, fontSize:10, color:'#2563eb', fontWeight:600 }}>
                    👷 {selectedReport.assignedTeam}
                  </p>
                )}
              </div>
            </InfoWindow>
          )}

          <ZoomControls />
        </Map>
      </APIProvider>

      {/* Filter toggle */}
      <div className="absolute top-4 right-4 z-10">
        <button onClick={() => setShowFilters(v => !v)}
          className="w-9 h-9 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center hover:bg-primary-50 transition">
          <Filter size={14} className="text-slate-600" />
        </button>
      </div>

      {/* Layer panel */}
      {showFilters && (
        <motion.div initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }}
          className="absolute top-16 right-4 z-10 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 w-44">
          <div className="flex items-center gap-1.5 mb-2">
            <Layers size={12} className="text-primary-600" />
            <span className="text-xs font-semibold text-slate-700">Map Layers</span>
          </div>
          {LAYERS.map(l => (
            <label key={l} className="flex items-center gap-2 py-1 cursor-pointer">
              <input type="checkbox" checked={activeLayers.includes(l)}
                onChange={() => toggleLayer(l)} className="w-3.5 h-3.5 accent-primary-600" />
              <span className="text-xs text-slate-600">{l}</span>
            </label>
          ))}
        </motion.div>
      )}

      {/* Priority legend */}
      <div className="absolute bottom-4 left-4 z-10 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-100 p-2.5">
        <p className="text-[10px] font-semibold text-slate-500 uppercase mb-1.5">Priority</p>
        {Object.entries(priorityColor).map(([p, c]) => (
          <div key={p} className="flex items-center gap-1.5 mb-1 last:mb-0">
            <span className="w-3 h-3 rounded-full shrink-0" style={{ background:c }} />
            <span className="text-[10px] text-slate-600 capitalize">{p}</span>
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
  );
}
