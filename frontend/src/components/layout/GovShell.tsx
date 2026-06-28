'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap, LayoutDashboard, ChevronLeft, ChevronRight, LogOut, Settings, User } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import { Toaster } from 'react-hot-toast';

const nav = [
  { href: '/gov/dashboard', label: 'Command Center', icon: LayoutDashboard },
];

export default function GovShell({ children }: { children: React.ReactNode }) {
  const pathname  = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-surface dark:bg-slate-900 transition-colors">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="relative flex flex-col h-screen bg-white dark:bg-slate-800 border-r border-slate-100 dark:border-slate-700 shrink-0 overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-100 dark:border-slate-700">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <p className="font-bold text-slate-800 dark:text-white text-sm">CivicFlow AI</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500">Government Portal</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + '/');
            return (
              <Link key={href} href={href}>
                <span className={cn('sidebar-link', active && 'active')}>
                  <Icon size={18} className="shrink-0" />
                  {!collapsed && <span className="text-sm whitespace-nowrap">{label}</span>}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="px-2 py-4 border-t border-slate-100 dark:border-slate-700 space-y-0.5">
          <Link href="/gov/settings">
            <span className="sidebar-link"><Settings size={18} className="shrink-0" />{!collapsed && <span className="text-sm">Settings</span>}</span>
          </Link>
          <Link href="/gov/profile">
            <span className="sidebar-link"><User size={18} className="shrink-0" />{!collapsed && <span className="text-sm">Profile</span>}</span>
          </Link>
          <Link href="/login">
            <span className="sidebar-link text-red-500 hover:text-red-600 hover:bg-red-50">
              <LogOut size={18} className="shrink-0" />{!collapsed && <span className="text-sm">Logout</span>}
            </span>
          </Link>
        </div>

        <button
          onClick={() => setCollapsed(c => !c)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition z-10"
        >
          {collapsed ? <ChevronRight size={12} className="text-slate-500 dark:text-slate-300" /> : <ChevronLeft size={12} className="text-slate-500 dark:text-slate-300" />}
        </button>
      </motion.aside>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6">
          {children}
        </main>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}
