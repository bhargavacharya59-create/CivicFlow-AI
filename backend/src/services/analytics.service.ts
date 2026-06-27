import { incidents, departments, resources } from '../data/mockStore';
import type { IAnalyticsService } from './interfaces';
import type { AnalyticsSummary } from '../types';

export class AnalyticsService implements IAnalyticsService {
  async getSummary(): Promise<AnalyticsSummary> {
    const total      = incidents.length;
    const pending    = incidents.filter(i => i.status === 'pending').length;
    const resolved   = incidents.filter(i => i.status === 'resolved').length;
    const emergency  = incidents.filter(i => i.priority === 'critical' && i.status !== 'resolved').length;
    const deployed   = resources.filter(r => r.status === 'deployed').length;
    const avgScore   = departments.reduce((s, d) => s + d.performance, 0) / departments.length;

    return {
      totalIncidents:    total,
      pendingIncidents:  pending,
      resolvedToday:     resolved,
      emergencyActive:   emergency,
      avgResolutionTime: '2.4h',
      satisfactionScore: Math.round(avgScore),
      teamsDeployed:     deployed,
      resolutionRate:    total > 0 ? Math.round((resolved / total) * 100) : 0,
    };
  }

  async getTrend(days = 7): Promise<Array<{ day: string; reports: number; resolved: number }>> {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today    = new Date();
    return Array.from({ length: days }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (days - 1 - i));
      const reports  = 35 + Math.floor(Math.random() * 60);
      const resolved = Math.floor(reports * (0.6 + Math.random() * 0.35));
      return { day: dayNames[d.getDay()], reports, resolved };
    });
  }

  async getByCategory(): Promise<Array<{ name: string; value: number; color: string }>> {
    const palette: Record<string, string> = {
      flood: '#3b82f6', fire: '#ef4444', 'road-accident': '#f97316',
      landslide: '#84cc16', 'water-leakage': '#06b6d4',
      'power-outage': '#f59e0b', 'garbage-overflow': '#22c55e',
      'tree-fall': '#8b5cf6', other: '#6b7280',
    };
    const counts: Record<string, number> = {};
    incidents.forEach(i => { counts[i.issueType] = (counts[i.issueType] ?? 0) + 1; });
    // pad with realistic mock numbers
    const baseline: Record<string, number> = {
      flood: 34, fire: 12, 'road-accident': 48, landslide: 9,
      'water-leakage': 29, 'power-outage': 31, 'garbage-overflow': 55, 'tree-fall': 18, other: 6,
    };
    return Object.entries(baseline).map(([name, base]) => ({
      name, value: (counts[name] ?? 0) + base, color: palette[name] ?? '#6b7280',
    }));
  }

  async getByWard(): Promise<Array<{ ward: string; reports: number }>> {
    const counts: Record<string, number> = {};
    incidents.forEach(i => { counts[i.ward] = (counts[i.ward] ?? 0) + 1; });
    const baseline: Record<string, number> = {
      'Ward 1': 142, 'Ward 2': 98, 'Ward 3': 175,
      'Ward 4': 61, 'Ward 5': 120, 'Ward 6': 88,
    };
    return Object.entries(baseline).map(([ward, base]) => ({
      ward, reports: (counts[ward] ?? 0) + base,
    }));
  }

  async getDepartmentPerformance(): Promise<Array<{ dept: string; score: number }>> {
    return departments.map(d => ({ dept: d.name.split(' ')[0], score: d.performance }));
  }
}

export const analyticsService = new AnalyticsService();
