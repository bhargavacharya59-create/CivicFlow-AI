'use client';

import { Bot, Plus, Siren, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const actions = [
  { label: 'Generate AI Report', icon: Bot,      color: 'bg-primary-600 hover:bg-primary-700 text-white' },
  { label: 'Create Complaint',   icon: Plus,     color: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200' },
  { label: 'Emergency Mode',     icon: Siren,    color: 'bg-red-500 hover:bg-red-600 text-white' },
  { label: 'Download Report',    icon: Download, color: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200' },
];

export default function QuickActions() {
  return (
    <div className="flex flex-wrap gap-3">
      {actions.map(({ label, icon: Icon, color }, i) => (
        <motion.button
          key={label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => toast.success(`${label} triggered`)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium
                      transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 ${color}`}
        >
          <Icon size={15} />
          {label}
        </motion.button>
      ))}
    </div>
  );
}
