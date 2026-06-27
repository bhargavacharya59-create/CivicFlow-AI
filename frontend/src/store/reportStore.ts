/**
 * Global shared report store using Zustand.
 * Both Citizen portal (writes) and Government portal (reads) use this.
 * When Firebase is integrated, replace the in-memory array with Firestore
 * listeners and this store becomes the local cache.
 */

import { create } from 'zustand';
import { citizenReports as seedData } from '@/data/mock';
import type { CitizenReport, Priority, Status, IssueType } from '@/types';

// ─── AI priority auto-assignment ─────────────────────────────────────────
const PRIORITY_MAP: Record<string, Priority> = {
  flood: 'critical', fire: 'critical',
  'road-accident': 'high', landslide: 'high', 'water-leakage': 'high',
  'power-outage': 'medium', 'garbage-overflow': 'medium', 'tree-fall': 'medium',
  other: 'low',
};

// ─── Ward guesser from location text ─────────────────────────────────────
function guessWard(location: string): string {
  const match = location.match(/ward\s*(\d+)/i);
  if (match) return `Ward ${match[1]}`;
  const map: Record<string, string> = {
    'ward 1': 'Ward 1', 'ward 2': 'Ward 2', 'ward 3': 'Ward 3',
    'ward 4': 'Ward 4', 'ward 5': 'Ward 5', 'ward 6': 'Ward 6',
    'mg road': 'Ward 3', 'market lane': 'Ward 3', 'gandhi park': 'Ward 1',
    'sector 5': 'Ward 2', 'park street': 'Ward 4', 'nh 48': 'Ward 6',
    'civil lines': 'Ward 5', 'industrial': 'Ward 5',
  };
  const lower = location.toLowerCase();
  for (const [key, ward] of Object.entries(map)) {
    if (lower.includes(key)) return ward;
  }
  return 'Ward 3'; // default
}

// ─── Counter for new IDs ──────────────────────────────────────────────────
let idCounter = seedData.length + 1;
function nextId(): string {
  return `CR-${String(idCounter++).padStart(3, '0')}`;
}

// ─── Store shape ──────────────────────────────────────────────────────────
export interface NewReportInput {
  citizenName: string;
  phone:       string;
  issueType:   IssueType;
  description: string;
  location:    string;
  lat?:        number;
  lng?:        number;
  imageUrl?:   string;
}

interface ReportStore {
  reports:       CitizenReport[];
  lastUpdated:   number; // timestamp — used to trigger re-renders

  // Actions
  addReport:     (input: NewReportInput) => CitizenReport;
  updateStatus:  (id: string, status: Status, assignedTeam?: string) => void;
  getByStatus:   (status: Status) => CitizenReport[];
  getById:       (id: string) => CitizenReport | undefined;
  getCounts:     () => { total: number; pending: number; inProgress: number; resolved: number; critical: number };
}

export const useReportStore = create<ReportStore>((set, get) => ({
  reports:     [...seedData],
  lastUpdated: Date.now(),

  addReport: (input) => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const ts  = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

    const newReport: CitizenReport = {
      id:           nextId(),
      citizenName:  input.citizenName,
      phone:        input.phone,
      issueType:    input.issueType,
      description:  input.description,
      location:     input.location,
      lat:          input.lat  ?? 19.076 + (Math.random() - 0.5) * 0.04,
      lng:          input.lng  ?? 72.877 + (Math.random() - 0.5) * 0.04,
      ward:         guessWard(input.location),
      status:       'pending',
      priority:     PRIORITY_MAP[input.issueType] ?? 'medium',
      submittedAt:  ts,
      imageUrl:     input.imageUrl,
    };

    set(state => ({
      reports:     [newReport, ...state.reports],
      lastUpdated: Date.now(),
    }));

    return newReport;
  },

  updateStatus: (id, status, assignedTeam) => {
    set(state => ({
      reports: state.reports.map(r =>
        r.id === id
          ? { ...r, status, ...(assignedTeam ? { assignedTeam } : {}), }
          : r
      ),
      lastUpdated: Date.now(),
    }));
  },

  getByStatus: (status) => get().reports.filter(r => r.status === status),

  getById: (id) => get().reports.find(r => r.id === id),

  getCounts: () => {
    const reports = get().reports;
    return {
      total:      reports.length,
      pending:    reports.filter(r => r.status === 'pending').length,
      inProgress: reports.filter(r => r.status === 'in-progress').length,
      resolved:   reports.filter(r => r.status === 'resolved').length,
      critical:   reports.filter(r => r.priority === 'critical').length,
    };
  },
}));
