'use client';

import AppShell from '@/components/layout/AppShell';
import { Settings, Building2, Palette, Bell, Shield } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import toast, { Toaster } from 'react-hot-toast';

type Tab = 'organisation' | 'theme' | 'notifications' | 'roles';

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'organisation', label: 'Organisation', icon: Building2 },
  { id: 'theme',        label: 'Theme',         icon: Palette },
  { id: 'notifications',label: 'Notifications', icon: Bell },
  { id: 'roles',        label: 'Roles & Access',icon: Shield },
];

function Toggle({ label, sub, defaultOn = false }: { label: string; sub?: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-700">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
      <button
        onClick={() => setOn(v => !v)}
        className={cn('w-10 h-5 rounded-full transition-all duration-200 relative', on ? 'bg-primary-600' : 'bg-slate-200')}
      >
        <span className={cn('absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200', on ? 'left-5' : 'left-0.5')} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>('organisation');
  const [theme, setTheme] = useState('light');

  return (
    <AppShell>
      <Toaster position="top-right" />
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Settings size={20} className="text-primary-600" /> Settings
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">Manage your platform preferences</p>
        </div>

        {/* Tab nav */}
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit flex-wrap">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                tab === t.id ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              )}
            >
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="card">
          {tab === 'organisation' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-700 mb-3">Organisation Details</h3>
              {[
                { label: 'Organisation Name', value: 'Municipal Corporation of Mumbai' },
                { label: 'City',              value: 'Mumbai' },
                { label: 'State',             value: 'Maharashtra' },
                { label: 'Contact Email',     value: 'admin@mcm.gov.in' },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">{f.label}</label>
                  <input className="input" defaultValue={f.value} />
                </div>
              ))}
              <button onClick={() => toast.success('Settings saved!')} className="btn-primary mt-2">Save Changes</button>
            </div>
          )}

          {tab === 'theme' && (
            <div>
              <h3 className="font-semibold text-slate-700 mb-4">Appearance</h3>
              <div className="grid grid-cols-3 gap-3">
                {['light','dark','system'].map(t => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={cn(
                      'border-2 rounded-xl p-4 text-center transition-all capitalize text-sm font-medium',
                      theme === t ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-200 text-slate-600 hover:border-primary-200'
                    )}
                  >
                    {t === 'light' ? '☀️' : t === 'dark' ? '🌙' : '💻'}<br />{t}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-3">Dark mode support coming soon.</p>
            </div>
          )}

          {tab === 'notifications' && (
            <div>
              <h3 className="font-semibold text-slate-700 mb-1">Notification Preferences</h3>
              <Toggle label="Email Notifications"      sub="Receive updates via email"         defaultOn />
              <Toggle label="Complaint Escalations"    sub="Alert on critical priority cases"  defaultOn />
              <Toggle label="AI Insight Alerts"        sub="New AI-generated recommendations"  defaultOn />
              <Toggle label="Emergency Broadcasts"     sub="Immediate emergency notifications" defaultOn />
              <Toggle label="Daily Summary Digest"     sub="Receive end-of-day report" />
              <Toggle label="SMS Notifications"        sub="Requires phone number" />
            </div>
          )}

          {tab === 'roles' && (
            <div>
              <h3 className="font-semibold text-slate-700 mb-4">Role Management</h3>
              <div className="space-y-3">
                {[
                  { role: 'Commissioner',    perms: ['Full Access'], users: 1 },
                  { role: 'Department Head', perms: ['View','Manage dept'], users: 6 },
                  { role: 'Field Officer',   perms: ['View','Update status'], users: 24 },
                  { role: 'Analyst',         perms: ['View','Analytics'], users: 4 },
                  { role: 'Viewer',          perms: ['View only'], users: 12 },
                ].map(r => (
                  <div key={r.role} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div>
                      <p className="text-sm font-semibold text-slate-700">{r.role}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{r.perms.join(' · ')}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="badge bg-primary-50 text-primary-600">{r.users} users</span>
                      <button className="btn-secondary text-xs py-1 px-3">Edit</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
