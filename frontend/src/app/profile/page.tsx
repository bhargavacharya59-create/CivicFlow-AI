'use client';

import AppShell from '@/components/layout/AppShell';
import { User, Mail, Phone, Building2, Shield, Edit3, Camera } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const activityLog = [
  { action: 'Escalated complaint CF-003',     time: '10 min ago' },
  { action: 'Assigned CF-001 to Raj Kumar',   time: '1 hr ago' },
  { action: 'Downloaded Monthly Report',       time: '3 hr ago' },
  { action: 'Updated Ward 3 alert settings',  time: '1 day ago' },
  { action: 'Logged in from Mumbai',          time: '1 day ago' },
];

export default function ProfilePage() {
  return (
    <AppShell>
      <Toaster position="top-right" />
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <User size={20} className="text-primary-600" /> Profile
        </h2>

        {/* Avatar + name */}
        <div className="card">
          <div className="flex items-start gap-5">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700
                              flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                CM
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full border border-slate-200
                                 flex items-center justify-center shadow-sm hover:bg-slate-50 transition">
                <Camera size={12} className="text-slate-500" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-slate-800">Commissioner Sharma</h3>
                <span className="badge bg-primary-50 text-primary-600">Admin</span>
              </div>
              <p className="text-slate-500 text-sm mt-0.5">Municipal Commissioner · Mumbai</p>
              <p className="text-xs text-slate-400 mt-1">Member since January 2024 · Last login 2 hours ago</p>
            </div>
            <button onClick={() => toast.success('Edit profile coming soon')} className="btn-secondary text-sm">
              <Edit3 size={14} /> Edit
            </button>
          </div>
        </div>

        {/* Info grid */}
        <div className="card">
          <h3 className="font-semibold text-slate-700 mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: User,      label: 'Full Name',    value: 'Rajesh Sharma' },
              { icon: Mail,      label: 'Email',        value: 'r.sharma@mcm.gov.in' },
              { icon: Phone,     label: 'Phone',        value: '+91 98765 43210' },
              { icon: Building2, label: 'Organisation', value: 'Municipal Corp. of Mumbai' },
              { icon: Shield,    label: 'Department',   value: 'Administration' },
              { icon: User,      label: 'Role',         value: 'Commissioner (Admin)' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shrink-0 shadow-sm">
                  <Icon size={14} className="text-primary-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="text-sm font-medium text-slate-700">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity log */}
        <div className="card">
          <h3 className="font-semibold text-slate-700 mb-4">Recent Activity</h3>
          <div className="relative border-l-2 border-slate-100 pl-5 space-y-4">
            {activityLog.map((a, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-7 top-1.5 w-2.5 h-2.5 rounded-full bg-primary-500 ring-2 ring-white" />
                <p className="text-sm text-slate-700">{a.action}</p>
                <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Complaints Managed', value: '1,204' },
            { label: 'Reports Generated',  value: '87' },
            { label: 'Days Active',         value: '182' },
          ].map(s => (
            <div key={s.label} className="card text-center">
              <p className="text-2xl font-bold text-primary-600">{s.value}</p>
              <p className="text-xs text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
