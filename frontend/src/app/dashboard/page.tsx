import AppShell from '@/components/layout/AppShell';
import KpiCard from '@/components/dashboard/KpiCard';
import QuickActions from '@/components/dashboard/QuickActions';
import WeatherWidget from '@/components/dashboard/WeatherWidget';
import EmergencyAlerts from '@/components/dashboard/EmergencyAlerts';
import LiveActivity from '@/components/dashboard/LiveActivity';
import UpcomingMaintenance from '@/components/dashboard/UpcomingMaintenance';
import AiInsightsPanel from '@/components/ai/AiInsightsPanel';
import ComplaintTrendChart from '@/components/charts/ComplaintTrendChart';
import CategoryPieChart from '@/components/charts/CategoryPieChart';
import MonthlyBarChart from '@/components/charts/MonthlyBarChart';
import WardBarChart from '@/components/charts/WardBarChart';
import ComplaintsTable from '@/components/tables/ComplaintsTable';
import SmartMap from '@/components/maps/SmartMap';
import { kpiData } from '@/data/mock';

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">

        {/* Quick Actions */}
        <QuickActions />

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-7 gap-4">
          {kpiData.map((kpi, i) => (
            <KpiCard key={kpi.label} {...kpi} index={i} />
          ))}
        </div>

        {/* Row 2 — map + AI insights */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <SmartMap height="400px" />
          </div>
          <AiInsightsPanel />
        </div>

        {/* Row 3 — charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-2"><ComplaintTrendChart /></div>
          <CategoryPieChart />
          <MonthlyBarChart />
        </div>

        {/* Row 4 — ward chart + weather + alerts */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <WardBarChart />
          <WeatherWidget />
          <EmergencyAlerts />
        </div>

        {/* Row 5 — complaints table */}
        <ComplaintsTable limit={6} />

        {/* Row 6 — live activity + maintenance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LiveActivity />
          <UpcomingMaintenance />
        </div>

      </div>
    </AppShell>
  );
}
