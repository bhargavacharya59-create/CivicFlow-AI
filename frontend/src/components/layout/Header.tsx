'use client';

import { Bell, Search, ChevronDown, Bot, MapPin } from 'lucide-react';
import { useState } from 'react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { notifications } from '@/data/mock';
import { cn } from '@/lib/utils';
import DarkModeToggle from '@/components/common/DarkModeToggle';

const cities = ['Mumbai', 'Pune', 'Nagpur', 'Nashik'];

export default function Header() {
  const [city, setCity] = useState('Mumbai');
  const [showNotifs, setShowNotifs] = useState(false);
  const [showCity, setShowCity] = useState(false);

  const unread = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-700 px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Left */}
        <div>
          <h1 className="text-lg font-semibold text-slate-800 dark:text-white">
            Welcome back, <span className="text-primary-600 dark:text-primary-400">Commissioner</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </p>
        </div>

        {/* Center — search */}
        <div className="flex-1 max-w-xl hidden md:block">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="input pl-9 pr-4 bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-sm"
              placeholder="Search complaints, wards, officers…"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1
                            bg-primary-50 dark:bg-primary-900/40 px-2 py-0.5 rounded-md cursor-pointer hover:bg-primary-100 dark:hover:bg-primary-900/60 transition">
              <Bot size={12} className="text-primary-600" />
              <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">AI Search</span>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* City selector */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setShowCity(v => !v)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600
                         bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 hover:border-primary-300 transition"
            >
              <MapPin size={14} className="text-primary-500" />
              <span>{city}</span>
              <ChevronDown size={13} className="text-slate-400" />
            </button>
            <AnimatePresence>
              {showCity && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 mt-1 w-36 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 py-1 z-50"
                >
                  {cities.map(c => (
                    <button
                      key={c}
                      onClick={() => { setCity(c); setShowCity(false); }}
                      className={cn(
                        'w-full text-left px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition',
                        c === city ? 'text-primary-600 font-medium' : 'text-slate-700 dark:text-slate-300'
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dark mode toggle */}
          <DarkModeToggle />

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifs(v => !v)}
              className="relative w-9 h-9 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center
                         border border-slate-100 dark:border-slate-700 hover:border-primary-200 transition"
            >
              <Bell size={16} className="text-slate-600 dark:text-slate-300" />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full
                                 text-white text-[9px] font-bold flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>
            <AnimatePresence>
              {showNotifs && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 z-50 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-800 dark:text-white">Notifications</span>
                    <span className="badge bg-primary-50 text-primary-600">{unread} new</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-50 dark:divide-slate-700">
                    {notifications.map(n => (
                      <div key={n.id} className={cn('px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition cursor-pointer', !n.read && 'bg-blue-50/40 dark:bg-blue-900/20')}>
                        <p className={cn('text-sm font-medium', !n.read ? 'text-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-400')}>{n.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{n.message}</p>
                        <p className="text-[10px] text-slate-300 mt-1">{n.timestamp}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Avatar */}
          <button className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700
                            flex items-center justify-center text-white text-xs font-bold">
              CM
            </div>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200 hidden sm:block">Commissioner</span>
            <ChevronDown size={13} className="text-slate-400 dark:text-slate-500 hidden sm:block" />
          </button>
        </div>
      </div>
    </header>
  );
}
