'use client';

import CitizenShell from '@/components/layout/CitizenShell';
import { User, Phone, MapPin, Shield, LogOut, Mail } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useReportStore } from '@/store/reportStore';
import { logout } from '@/lib/firebaseAuth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function CitizenProfilePage() {
  const router  = useRouter();
  const user    = useAuthStore(s => s.user);
  const clearAuth = useAuthStore(s => s.clear);
  const counts  = useReportStore(s => s.getCounts());

  // Initials from name
  const initials = (user?.name ?? 'CU')
    .split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  const handleLogout = async () => {
    try {
      await logout();
    } catch { /* already signed out */ }
    clearAuth();
    toast.success('Logged out successfully');
    router.push('/login');
  };

  return (
    <CitizenShell>
      <div className="max-w-md mx-auto space-y-5 animate-fade-in">
        <h1 className="text-xl font-bold text-slate-800 dark:text-white">My Profile</h1>

        {/* Avatar card */}
        <div className="card text-center dark:bg-slate-800">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700
                          flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
            {initials}
          </div>
          <h2 className="font-bold text-slate-800 dark:text-white text-lg">
            {user?.name ?? 'Citizen User'}
          </h2>
          <p className="text-slate-500 text-sm">
            Verified Citizen · {user?.city ?? 'Mumbai'}
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs text-green-600 font-medium">Firebase Verified</span>
          </div>
        </div>

        {/* Info fields */}
        <div className="card space-y-3 dark:bg-slate-800">
          {[
            { icon: User,   label: 'Full Name', value: user?.name  ?? '—' },
            { icon: Mail,   label: 'Email',     value: user?.email ?? '—' },
            { icon: Phone,  label: 'Phone',     value: user?.phone ? `+91 ${user.phone}` : '—' },
            { icon: MapPin, label: 'City',       value: user?.city  ?? 'Mumbai' },
            { icon: Shield, label: 'Role',       value: 'Citizen Portal User' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-xl">
              <div className="w-8 h-8 bg-white dark:bg-slate-600 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
                <Icon size={14} className="text-primary-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{label}</p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats from store */}
        <div className="grid grid-cols-3 gap-3">
          {[
            ['Total',    counts.total,      'text-primary-600', 'bg-primary-50'],
            ['Resolved', counts.resolved,   'text-green-600',   'bg-green-50'],
            ['Pending',  counts.pending,    'text-amber-600',   'bg-amber-50'],
          ].map(([l, v, tc, bg]) => (
            <div key={String(l)} className={`card text-center border-0 ${bg}`}>
              <p className={`text-2xl font-bold ${tc}`}>{v}</p>
              <p className={`text-xs mt-0.5 ${tc} opacity-70`}>{l}</p>
            </div>
          ))}
        </div>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border
                     border-red-200 text-red-500 font-medium text-sm
                     hover:bg-red-50 dark:hover:bg-red-900/20 transition-all active:scale-95"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </CitizenShell>
  );
}
