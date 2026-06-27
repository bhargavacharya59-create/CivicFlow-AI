import CitizenShell from '@/components/layout/CitizenShell';
import Link from 'next/link';
import { PlusCircle, MapPin, Clock, CheckCircle, AlertTriangle, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import CitizenDashboardClient from '@/components/layout/CitizenDashboardClient';

export default function CitizenDashboardPage() {
  return (
    <CitizenShell>
      <CitizenDashboardClient />
    </CitizenShell>
  );
}
