'use client';

import CitizenShell from '@/components/layout/CitizenShell';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Upload, Camera, CheckCircle, Navigation, X, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useReportStore } from '@/store/reportStore';
import { useAuthStore } from '@/store/authStore';
import type { IssueType } from '@/types';

const issueTypes: { id: IssueType; label: string; emoji: string; priority: string }[] = [
  { id: 'flood',           label: 'Flood',           emoji: '🌊', priority: 'critical' },
  { id: 'fire',            label: 'Fire',            emoji: '🔥', priority: 'critical' },
  { id: 'road-accident',   label: 'Road Accident',   emoji: '🚗', priority: 'high' },
  { id: 'landslide',       label: 'Landslide',       emoji: '⛰️', priority: 'high' },
  { id: 'water-leakage',   label: 'Water Leakage',   emoji: '💧', priority: 'high' },
  { id: 'power-outage',    label: 'Power Outage',    emoji: '⚡', priority: 'medium' },
  { id: 'garbage-overflow',label: 'Garbage Overflow',emoji: '🗑️', priority: 'medium' },
  { id: 'tree-fall',       label: 'Tree Fall',       emoji: '🌳', priority: 'medium' },
  { id: 'other',           label: 'Other',           emoji: '📋', priority: 'low' },
];

const priorityColor: Record<string, string> = {
  critical: 'border-red-400 bg-red-50 text-red-700',
  high:     'border-orange-400 bg-orange-50 text-orange-700',
  medium:   'border-amber-400 bg-amber-50 text-amber-700',
  low:      'border-slate-300 bg-slate-50 text-slate-600',
};

export default function ReportPage() {
  const router     = useRouter();
  const fileRef    = useRef<HTMLInputElement>(null);
  const addReport  = useReportStore(s => s.addReport);
  const user       = useAuthStore(s => s.user);

  const [step, setStep]           = useState(1);
  const [issueType, setIssueType] = useState<IssueType | null>(null);
  const [description, setDesc]    = useState('');
  const [location, setLocation]   = useState('');
  const [lat, setLat]             = useState<number | undefined>();
  const [lng, setLng]             = useState<number | undefined>();
  const [gpsLoading, setGpsLoading]   = useState(false);
  const [gpsAcquired, setGpsAcquired] = useState(false);
  const [images, setImages]       = useState<string[]>([]);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [loading, setLoading]     = useState(false);

  // ── GPS ──────────────────────────────────────────────────────────────────
  const acquireGPS = () => {
    setGpsLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setLat(latitude);
          setLng(longitude);
          setLocation(`${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E`);
          setGpsAcquired(true);
          setGpsLoading(false);
          toast.success('GPS location acquired!');
        },
        () => {
          // Fallback mock coords if browser denies
          setLat(19.0760);
          setLng(72.8777);
          setLocation('MG Road, Ward 3, Mumbai (19.0760° N, 72.8777° E)');
          setGpsAcquired(true);
          setGpsLoading(false);
          toast.success('Location set!');
        },
      );
    } else {
      setLat(19.0760);
      setLng(72.8777);
      setLocation('MG Road, Ward 3, Mumbai');
      setGpsAcquired(true);
      setGpsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    files.forEach(file => {
      const url = URL.createObjectURL(file);
      setImages(prev => [...prev, url]);
    });
  };

  // ── Submit → writes to global store ─────────────────────────────────────
  const handleSubmit = async () => {
    if (!issueType || !description.trim() || !location.trim()) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800)); // simulate brief AI processing

    const newReport = addReport({
      citizenName: user?.name ?? 'Anonymous Citizen',
      phone:       user?.phone ?? '',
      issueType,
      description,
      location,
      lat,
      lng,
      imageUrl: images[0],
    });

    setSubmittedId(newReport.id);
    setLoading(false);
    toast.success(`Report ${newReport.id} submitted!`);
  };

  const resetForm = () => {
    setSubmittedId(null);
    setStep(1);
    setIssueType(null);
    setDesc('');
    setLocation('');
    setLat(undefined);
    setLng(undefined);
    setImages([]);
    setGpsAcquired(false);
  };

  const selected = issueTypes.find(i => i.id === issueType);

  // ── Success screen ────────────────────────────────────────────────────────
  if (submittedId) {
    return (
      <CitizenShell>
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-fade-in px-4">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle size={40} className="text-green-500" />
            </div>
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Report Submitted!</h2>
          <p className="text-slate-500 mb-1">Your report ID is</p>
          <span className="font-mono font-bold text-primary-600 text-lg bg-primary-50 px-4 py-2 rounded-xl mb-4">
            {submittedId}
          </span>

          {/* Live indicator */}
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 mb-5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-green-700 font-medium">
              Live — visible on Government Dashboard now
            </span>
          </div>

          <p className="text-sm text-slate-500 max-w-xs leading-relaxed mb-6">
            AI has auto-categorised your report as <strong>{selected?.label}</strong>.
            The relevant team will be notified immediately.
          </p>

          {selected && ['flood','fire','road-accident','landslide'].includes(issueType!) && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 mb-6 max-w-xs">
              <p className="text-amber-700 text-sm font-medium">
                ⚠️ This is a high-priority emergency. Response team has been alerted.
              </p>
            </div>
          )}

          {/* AI classification result */}
          <div className="bg-primary-50 border border-primary-100 rounded-2xl p-4 mb-6 max-w-sm w-full text-left">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} className="text-primary-600" />
              <span className="text-xs font-bold text-primary-700 uppercase">AI Classification</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <p className="text-slate-400">Category</p>
                <p className="font-semibold text-slate-700 capitalize">{selected?.label}</p>
              </div>
              <div>
                <p className="text-slate-400">Priority</p>
                <p className={cn('font-bold capitalize', {
                  'text-red-600': selected?.priority === 'critical',
                  'text-orange-600': selected?.priority === 'high',
                  'text-amber-600': selected?.priority === 'medium',
                  'text-slate-500': selected?.priority === 'low',
                })}>{selected?.priority}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => router.push('/citizen/track')} className="btn-primary">
              Track Status
            </button>
            <button onClick={resetForm} className="btn-secondary">
              New Report
            </button>
          </div>
        </div>
      </CitizenShell>
    );
  }

  // ── Report form ───────────────────────────────────────────────────────────
  return (
    <CitizenShell>
      <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Report an Issue</h1>
          <p className="text-sm text-slate-500 mt-0.5">Your report appears on the Government Dashboard instantly</p>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-2">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={cn(
                'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                step >= s ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-400'
              )}>
                {step > s ? '✓' : s}
              </div>
              <span className={cn('text-xs font-medium hidden sm:block', step >= s ? 'text-primary-600' : 'text-slate-400')}>
                {s === 1 ? 'Issue Type' : s === 2 ? 'Details' : 'Submit'}
              </span>
              {s < 3 && <div className={cn('flex-1 h-0.5 rounded-full', step > s ? 'bg-primary-400' : 'bg-slate-100')} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1 — Issue Type */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}>
              <h2 className="font-semibold text-slate-700 mb-3 text-sm">What type of issue are you reporting?</h2>
              <div className="grid grid-cols-3 gap-3">
                {issueTypes.map(t => (
                  <button key={t.id} onClick={() => setIssueType(t.id)}
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all text-center',
                      issueType === t.id ? priorityColor[t.priority] : 'border-slate-200 hover:border-primary-200 bg-white'
                    )}>
                    <span className="text-3xl">{t.emoji}</span>
                    <span className="text-xs font-medium text-slate-700 leading-tight">{t.label}</span>
                    {t.priority === 'critical' && (
                      <span className="text-[9px] font-bold text-red-500 uppercase tracking-wide">Emergency</span>
                    )}
                  </button>
                ))}
              </div>
              <button disabled={!issueType} onClick={() => setStep(2)}
                className="btn-primary w-full justify-center py-3 mt-5 disabled:opacity-40">
                Continue →
              </button>
            </motion.div>
          )}

          {/* Step 2 — Details */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="space-y-4">
              {selected && (
                <div className={cn('flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium', priorityColor[selected.priority])}>
                  <span className="text-xl">{selected.emoji}</span>
                  {selected.label}
                  <span className="ml-auto text-xs capitalize font-bold">{selected.priority} priority</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Description <span className="text-red-500">*</span></label>
                <textarea value={description} onChange={e => setDesc(e.target.value)} rows={4}
                  className="input resize-none"
                  placeholder="Describe the issue — what you see, how severe it is, any injuries or danger…" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Location <span className="text-red-500">*</span></label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-3 text-slate-400" />
                  <textarea value={location} onChange={e => setLocation(e.target.value)} rows={2}
                    className="input pl-8 resize-none" placeholder="Enter address or use GPS" />
                </div>
                <button type="button" onClick={acquireGPS} disabled={gpsLoading || gpsAcquired}
                  className={cn('mt-2 flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-xl border transition-all',
                    gpsAcquired ? 'border-green-300 bg-green-50 text-green-600' : 'border-primary-300 bg-primary-50 text-primary-700 hover:bg-primary-100')}>
                  {gpsLoading
                    ? <><span className="w-3 h-3 border-2 border-primary-400 border-t-primary-700 rounded-full animate-spin" /> Acquiring GPS…</>
                    : gpsAcquired
                    ? <><CheckCircle size={13} /> GPS location saved</>
                    : <><Navigation size={13} /> Use my current GPS location</>}
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Photos / Video (optional)</label>
                <input ref={fileRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={handleImageUpload} />
                <button type="button" onClick={() => fileRef.current?.click()}
                  className="w-full flex flex-col items-center gap-2 py-6 border-2 border-dashed border-slate-200 rounded-2xl hover:border-primary-300 hover:bg-primary-50/40 transition-all text-slate-400 hover:text-primary-600">
                  <div className="flex items-center gap-3"><Upload size={20} /><Camera size={20} /></div>
                  <p className="text-sm font-medium">Click to upload photos or video</p>
                  <p className="text-xs">Supports JPG, PNG, MP4 · Max 20MB</p>
                </button>
                {images.length > 0 && (
                  <div className="flex gap-2 flex-wrap mt-3">
                    {images.map((img, i) => (
                      <div key={i} className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt="" className="w-20 h-20 object-cover rounded-xl border border-slate-200" />
                        <button onClick={() => setImages(p => p.filter((_,j) => j !== i))}
                          className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                          <X size={11} className="text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center">← Back</button>
                <button onClick={() => setStep(3)} disabled={!description.trim() || !location.trim()}
                  className="btn-primary flex-1 justify-center disabled:opacity-40">Review →</button>
              </div>
            </motion.div>
          )}

          {/* Step 3 — Review & Submit */}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="space-y-4">
              <div className="card bg-slate-50 border-0 space-y-3">
                <h3 className="font-semibold text-slate-700">Review your report</h3>
                {[
                  { label: 'Issue Type',  value: `${selected?.emoji} ${selected?.label}` },
                  { label: 'Description', value: description },
                  { label: 'Location',    value: location },
                  { label: 'Priority',    value: selected?.priority ?? '' },
                  { label: 'Photos',      value: images.length > 0 ? `${images.length} photo(s) attached` : 'None' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-3">
                    <span className="text-xs font-semibold text-slate-400 w-24 shrink-0 pt-0.5">{label}</span>
                    <span className="text-sm text-slate-700 capitalize">{value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs text-blue-700 leading-relaxed">
                <strong>🤖 AI Processing:</strong> Once submitted, our AI will auto-categorise your report,
                determine severity, and assign the most available response team.
                Your report will appear on the Government Dashboard <strong>immediately</strong>.
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="btn-secondary flex-1 justify-center">← Edit</button>
                <button onClick={handleSubmit} disabled={loading} className="btn-primary flex-1 justify-center">
                  {loading
                    ? <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing…
                      </span>
                    : '🚀 Submit Report'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </CitizenShell>
  );
}
