'use client';

import { TrendingUp, TrendingDown,
         FileText, Clock, CheckCircle, AlertTriangle,
         Brain, Timer, Smile } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SparklineChart } from '@/components/charts/SparklineChart';

const iconMap: Record<string, React.ElementType> = {
  FileText, Clock, CheckCircle, AlertTriangle, Brain, Timer, Smile,
};

interface Props {
  label: string;
  value: string | number;
  trend: number;
  trendUp: boolean;
  icon: string;
  color: string;
  iconColor: string;
  index: number;
}

export default function KpiCard({ label, value, trend, trendUp, icon, color, iconColor, index }: Props) {
  const Icon = iconMap[icon] ?? FileText;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="card hover:shadow-card-hover transition-shadow group cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', color)}>
          <Icon size={20} className={iconColor} />
        </div>
        <span className={cn(
          'flex items-center gap-0.5 text-xs font-medium',
          trendUp ? 'text-green-600' : 'text-red-500'
        )}>
          {trendUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {Math.abs(trend)}%
        </span>
      </div>
      <div className="mt-3">
        <p className="text-2xl font-bold text-slate-800">{value}</p>
        <p className="text-xs text-slate-500 mt-0.5 font-medium">{label}</p>
      </div>
      <div className="mt-3 h-10">
        <SparklineChart trendUp={trendUp} />
      </div>
    </motion.div>
  );
}
