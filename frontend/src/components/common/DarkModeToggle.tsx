'use client';

import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';
import { motion } from 'framer-motion';

export default function DarkModeToggle() {
  const { dark, toggle } = useThemeStore();

  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700
                 bg-white dark:bg-slate-800 flex items-center justify-center
                 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-200
                 shadow-sm"
    >
      <motion.div
        key={dark ? 'moon' : 'sun'}
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0,   opacity: 1 }}
        exit={{ rotate: 30, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {dark
          ? <Sun  size={15} className="text-amber-400" />
          : <Moon size={15} className="text-slate-500" />}
      </motion.div>
    </motion.button>
  );
}
