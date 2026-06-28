'use client';

import GovShell from '@/components/layout/GovShell';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ListChecks, Map, Bot, Users, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

// Section components
import ReportsSection    from '@/components/gov/ReportsSection';
import DisasterMapSection from '@/components/gov/DisasterMapSection';
import ChatbotSection    from '@/components/gov/ChatbotSection';
import ResourcesSection  from '@/components/gov/ResourcesSection';
import AnalyticsSection  from '@/components/gov/AnalyticsSection';

const sections = [
  { id: 'reports',   label: 'Citizen Reports', icon: ListChecks },
  { id: 'map',       label: 'Disaster Map',    icon: Map },
  { id: 'chatbot',   label: 'AI Assistant',    icon: Bot },
  { id: 'resources', label: 'Teams & Resources',icon: Users },
  { id: 'analytics', label: 'Analytics',       icon: BarChart3 },
] as const;

type SectionId = typeof sections[number]['id'];

export default function GovDashboardPage() {
  const [active, setActive] = useState<SectionId>('reports');

  return (
    <GovShell>
      <div className="space-y-5 animate-fade-in">
        {/* Section tab bar */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {sections.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0',
                active === id
                  ? 'bg-primary-600 text-white shadow-sm shadow-primary-200'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-200 hover:text-primary-600'
              )}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Section content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {active === 'reports'   && <ReportsSection />}
            {active === 'map'       && <DisasterMapSection />}
            {active === 'chatbot'   && <ChatbotSection />}
            {active === 'resources' && <ResourcesSection />}
            {active === 'analytics' && <AnalyticsSection />}
          </motion.div>
        </AnimatePresence>
      </div>
    </GovShell>
  );
}
