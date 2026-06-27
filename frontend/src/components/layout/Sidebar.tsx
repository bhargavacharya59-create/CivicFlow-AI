'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Map, MessageSquare, Brain,
  Package, Building2, BarChart3, FileText,
  AlertTriangle, Settings, User, LogOut,
  Zap, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import DarkModeToggle from '@/components/common/DarkModeToggle';
import { logout } from '@/lib/firebaseAuth';
import toast from 'react-hot-toast';

const nav = [
  { href: '/gov/dashboard',       label: 'Command Center',     icon: LayoutDashboard },
  { href: '/smart-map',           label: 'Smart City Map',     icon: Map },
  { href: '/complaints',          label: 'Complaints',         icon: MessageSquare },
  { href: '/ai-center',           label: 'AI Decision Center', icon: Brain },
  { href: '/resource-allocation', label: 'Resource Allocation',icon: Package },
  { href: '/departments',         label: 'Departments',        icon: Building2 },
  { href: '/analytics',           label: 'Analytics',          icon: BarChart3 },
  { href: '/reports',             label: 'Reports',            icon: FileText },
  { href: '/disaster-command',    label: 'Disaster Command',   icon: AlertTriangle },
];

export default function Sidebar() {
  const pathname  = usePathname();
  const router    = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    router.push('/login');
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="relative flex flex-col h-screen bg-white dark:bg-slate-900
                 border-r border-slate-100 dark:border-slate-700 shrink-0 overflow-hidden transition-colors"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-100 dark:border-slate-700">
        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-10 }}
              className="font-bold text-slate-800 dark:text-white text-sm tracking-tight whitespace-nowrap"
            >
              CivicFlow AI
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto overflow-x-hidden">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link key={href} href={href}>
              <span className={cn('sidebar-link', active && 'active')}>
                <Icon size={18} className="shrink-0" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                      className="whitespace-nowrap text-sm">
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-4 border-t border-slate-100 dark:border-slate-700 space-y-0.5">
        {/* Dark mode toggle (only when expanded) */}
        {!collapsed && (
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="text-xs text-slate-400 dark:text-slate-500 flex-1">Dark mode</span>
            <DarkModeToggle />
          </div>
        )}
        <Link href="/settings">
          <span className={cn('sidebar-link', pathname === '/settings' && 'active')}>
            <Settings size={18} className="shrink-0" />
            {!collapsed && <span className="whitespace-nowrap text-sm">Settings</span>}
          </span>
        </Link>
        <Link href="/profile">
          <span className={cn('sidebar-link', pathname === '/profile' && 'active')}>
            <User size={18} className="shrink-0" />
            {!collapsed && <span className="whitespace-nowrap text-sm">Profile</span>}
          </span>
        </Link>
        <button onClick={handleLogout}
          className="sidebar-link w-full text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span className="whitespace-nowrap text-sm">Logout</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <button onClick={() => setCollapsed(c => !c)}
        className="absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600
                   rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all z-10">
        {collapsed
          ? <ChevronRight size={12} className="text-slate-500" />
          : <ChevronLeft  size={12} className="text-slate-500" />}
      </button>
    </motion.aside>
  );
}
