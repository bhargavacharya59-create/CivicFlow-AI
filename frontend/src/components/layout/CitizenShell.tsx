'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Zap, LayoutDashboard, PlusCircle, ListChecks, User, LogOut, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import DarkModeToggle from '@/components/common/DarkModeToggle';
import { useAuthStore } from '@/store/authStore';
import { logout } from '@/lib/firebaseAuth';

const nav = [
  { href: '/citizen/dashboard', label: 'My Dashboard', icon: LayoutDashboard },
  { href: '/citizen/report',    label: 'Report Issue',  icon: PlusCircle },
  { href: '/citizen/track',     label: 'Track Reports', icon: ListChecks },
  { href: '/citizen/profile',   label: 'Profile',       icon: User },
];

export default function CitizenShell({ children }: { children: React.ReactNode }) {
  const pathname   = usePathname();
  const router     = useRouter();
  const user       = useAuthStore(s => s.user);
  const clearAuth  = useAuthStore(s => s.clear);

  // Derive initials from the real user name
  const initials = (user?.name ?? 'CU')
    .split(' ').map((w: string) => w[0]).join('').toUpperCase().slice(0, 2);

  const handleLogout = async () => {
    try { await logout(); } catch { /* already signed out */ }
    clearAuth();
    toast.success('Logged out');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-surface dark:bg-slate-900 flex flex-col transition-colors">
      {/* Top nav */}
      <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700 px-4 py-3 transition-colors">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-slate-800 dark:text-white text-sm">CivicFlow AI</span>
              <span className="ml-2 badge bg-green-50 text-green-600 text-[10px]">Citizen Portal</span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {nav.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}>
                <span className={cn(
                  'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all',
                  pathname === href || pathname.startsWith(href + '/')
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                )}>
                  <Icon size={15} />
                  {label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <DarkModeToggle />
            <button className="relative w-9 h-9 bg-slate-50 dark:bg-slate-700 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-600">
              <Bell size={15} className="text-slate-500" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center">2</span>
            </button>
            {/* Real user avatar */}
            <Link href="/citizen/profile">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700
                              flex items-center justify-center text-white text-xs font-bold cursor-pointer
                              hover:opacity-90 transition" title={user?.name ?? 'Profile'}>
                {initials}
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-700 flex md:hidden">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="flex-1">
            <span className={cn(
              'flex flex-col items-center gap-1 py-3 text-[10px] font-medium transition-all',
              pathname === href ? 'text-primary-600' : 'text-slate-400'
            )}>
              <Icon size={18} />
              {label.split(' ')[0]}
            </span>
          </Link>
        ))}
        {/* Working mobile logout */}
        <button onClick={handleLogout}
          className="flex-1 flex flex-col items-center gap-1 py-3 text-[10px] font-medium text-red-400 hover:text-red-500">
          <LogOut size={18} />
          Logout
        </button>
      </nav>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 pb-24 md:pb-6">
        {children}
      </main>

      <Toaster position="top-center" />
    </div>
  );
}
