/**
 * In-memory mock data store.
 * All data lives here until Firebase is integrated.
 * Each entity array is mutable so POST/PATCH/DELETE endpoints feel real.
 */

import type { User, Incident, Department, Resource, Notification, Report } from '../types';

// ─── Users ──────────────────────────────────────────────────────────────────
export const users: User[] = [
  { id: 'u-001', name: 'Commissioner Sharma',    email: 'commissioner@mcm.gov.in', phone: '9800000001', role: 'commissioner',    department: 'Administration', ward: undefined,  verified: true,  createdAt: '2025-01-10T09:00:00Z', updatedAt: '2025-06-01T09:00:00Z' },
  { id: 'u-002', name: 'Chief Secretary Mehta',  email: 'cs@maharashtra.gov.in',   phone: '9800000002', role: 'chief-secretary', department: 'Administration', ward: undefined,  verified: true,  createdAt: '2025-01-11T09:00:00Z', updatedAt: '2025-06-01T09:00:00Z' },
  { id: 'u-003', name: 'DMO Reddy',              email: 'dmo@mcm.gov.in',          phone: '9800000003', role: 'disaster-officer',department: 'Disaster Mgmt', ward: undefined,  verified: true,  createdAt: '2025-01-12T09:00:00Z', updatedAt: '2025-06-01T09:00:00Z' },
  { id: 'u-004', name: 'Priya Sharma',           email: 'priya@gmail.com',         phone: '9876543210', role: 'citizen',         department: undefined,        ward: 'Ward 3',   verified: true,  createdAt: '2025-03-15T09:00:00Z', updatedAt: '2025-06-01T09:00:00Z' },
  { id: 'u-005', name: 'Arjun Patel',            email: 'arjun@gmail.com',         phone: '9823456781', role: 'citizen',         department: undefined,        ward: 'Ward 1',   verified: true,  createdAt: '2025-04-01T09:00:00Z', updatedAt: '2025-06-01T09:00:00Z' },
  { id: 'u-006', name: 'Head Roads Dept',        email: 'roads@mcm.gov.in',        phone: '9800000006', role: 'dept-head',       department: 'Roads',          ward: undefined,  verified: true,  createdAt: '2025-01-15T09:00:00Z', updatedAt: '2025-06-01T09:00:00Z' },
];

// ─── Incidents ───────────────────────────────────────────────────────────────
export const incidents: Incident[] = [
  { id: 'CR-001', citizenId: 'u-004', citizenName: 'Priya Sharma',  phone: '9876543210', issueType: 'flood',           description: 'Street flooding knee deep, cars submerged near the junction.', location: 'MG Road, Ward 3',    lat: 19.076, lng: 72.877, ward: 'Ward 3', status: 'in-progress', priority: 'critical', assignedTeam: 'Flood Relief Team A', assignedAt: '2025-06-26T08:30:00Z', imageUrls: [],                    aiCategory: 'Natural Disaster',  aiSeverity: 'critical', createdAt: '2025-06-26T08:12:00Z', updatedAt: '2025-06-26T08:30:00Z' },
  { id: 'CR-002', citizenId: 'u-005', citizenName: 'Arjun Patel',   phone: '9823456781', issueType: 'garbage-overflow', description: 'Garbage bins overflowing for 3 days. Foul smell, health hazard.',  location: 'Gandhi Park, Ward 1', lat: 19.082, lng: 72.881, ward: 'Ward 1', status: 'pending',     priority: 'medium',   assignedTeam: undefined,             imageUrls: [],                    aiCategory: 'Sanitation',        aiSeverity: 'medium',   createdAt: '2025-06-26T09:34:00Z', updatedAt: '2025-06-26T09:34:00Z' },
  { id: 'CR-003', citizenId: 'u-004', citizenName: 'Meera Singh',   phone: '9712345678', issueType: 'water-leakage',    description: 'No water supply for 3 days. Pipeline burst visible on road.',    location: 'Sector 5, Ward 2',    lat: 19.073, lng: 72.870, ward: 'Ward 2', status: 'in-progress', priority: 'critical', assignedTeam: 'Water Supply Crew B', assignedAt: '2025-06-25T15:00:00Z', imageUrls: [],                    aiCategory: 'Infrastructure',    aiSeverity: 'critical', createdAt: '2025-06-25T14:22:00Z', updatedAt: '2025-06-25T15:00:00Z' },
  { id: 'CR-004', citizenId: 'u-005', citizenName: 'Rohan Mehta',   phone: '9654321098', issueType: 'power-outage',     description: 'Entire block without power since last night. Transformer issue.', location: 'Park Street, Ward 4', lat: 19.089, lng: 72.890, ward: 'Ward 4', status: 'resolved',    priority: 'high',     assignedTeam: 'Electrical Crew C',  assignedAt: '2025-06-25T20:00:00Z', resolvedAt: '2025-06-26T01:00:00Z', imageUrls: [], aiCategory: 'Infrastructure', aiSeverity: 'high', createdAt: '2025-06-25T19:45:00Z', updatedAt: '2025-06-26T01:00:00Z' },
  { id: 'CR-005', citizenId: 'u-004', citizenName: 'Kavita Joshi',  phone: '9543210987', issueType: 'road-accident',    description: 'Major pothole caused bike accident. Two injured.',                location: 'NH 48, Ward 6',       lat: 19.065, lng: 72.865, ward: 'Ward 6', status: 'pending',     priority: 'high',     assignedTeam: undefined,             imageUrls: [],                    aiCategory: 'Road Hazard',       aiSeverity: 'high',     createdAt: '2025-06-26T07:05:00Z', updatedAt: '2025-06-26T07:05:00Z' },
  { id: 'CR-006', citizenId: 'u-005', citizenName: 'Sunil Verma',   phone: '9432109876', issueType: 'fire',             description: 'Small fire in market area. Smoke visible, no fire unit arrived.',location: 'Market Lane, Ward 3', lat: 19.079, lng: 72.875, ward: 'Ward 3', status: 'in-progress', priority: 'critical', assignedTeam: 'Fire Engine #02',    assignedAt: '2025-06-26T10:25:00Z', imageUrls: [],                    aiCategory: 'Emergency',         aiSeverity: 'critical', createdAt: '2025-06-26T10:18:00Z', updatedAt: '2025-06-26T10:25:00Z' },
  { id: 'CR-007', citizenId: 'u-004', citizenName: 'Nisha Agarwal', phone: '9321098765', issueType: 'tree-fall',        description: 'Large tree fallen on road blocking traffic completely.',          location: 'Industrial Area',     lat: 19.060, lng: 72.860, ward: 'Ward 5', status: 'pending',     priority: 'medium',   assignedTeam: undefined,             imageUrls: [],                    aiCategory: 'Road Hazard',       aiSeverity: 'medium',   createdAt: '2025-06-26T11:02:00Z', updatedAt: '2025-06-26T11:02:00Z' },
  { id: 'CR-008', citizenId: 'u-005', citizenName: 'Amit Dubey',    phone: '9210987654', issueType: 'landslide',        description: 'Minor landslide near hillside residential area after rains.',    location: 'Civil Lines, Ward 5', lat: 19.071, lng: 72.868, ward: 'Ward 5', status: 'pending',     priority: 'high',     assignedTeam: undefined,             imageUrls: [],                    aiCategory: 'Natural Disaster',  aiSeverity: 'high',     createdAt: '2025-06-26T06:30:00Z', updatedAt: '2025-06-26T06:30:00Z' },
];

// ─── Departments ──────────────────────────────────────────────────────────────
export const departments: Department[] = [
  { id: 'd-001', name: 'Roads & Infrastructure', headName: 'Raj Kumar',   headEmail: 'roads@mcm.gov.in',     openCases: 87,  resolved: 342, performance: 72, contactPhone: '9800001001', createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z' },
  { id: 'd-002', name: 'Water Supply',           headName: 'Anita Desai', headEmail: 'water@mcm.gov.in',     openCases: 43,  resolved: 198, performance: 88, contactPhone: '9800001002', createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z' },
  { id: 'd-003', name: 'Electricity',            headName: 'Suresh Naik', headEmail: 'power@mcm.gov.in',     openCases: 31,  resolved: 154, performance: 65, contactPhone: '9800001003', createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z' },
  { id: 'd-004', name: 'Sanitation',             headName: 'Meena Roy',   headEmail: 'sanitation@mcm.gov.in',openCases: 62,  resolved: 410, performance: 91, contactPhone: '9800001004', createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z' },
  { id: 'd-005', name: 'Police',                 headName: 'DCP Sharma',  headEmail: 'police@mcm.gov.in',    openCases: 19,  resolved: 87,  performance: 78, contactPhone: '9800001005', createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z' },
  { id: 'd-006', name: 'Fire Department',        headName: 'FO Reddy',    headEmail: 'fire@mcm.gov.in',      openCases: 5,   resolved: 32,  performance: 95, contactPhone: '9800001006', createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z' },
];

// ─── Resources ────────────────────────────────────────────────────────────────
export const resources: Resource[] = [
  { id: 'r-001', name: 'Flood Relief Team A', type: 'team',      status: 'deployed',   location: 'Ward 3',    eta: '—',  members: 8,  specialty: 'Flood & Water',          assignedTo: 'CR-001', updatedAt: '2025-06-26T08:30:00Z' },
  { id: 'r-002', name: 'Road Repair Team B',  type: 'team',      status: 'available',  location: 'Depot 1',              members: 6,  specialty: 'Roads & Infrastructure',              updatedAt: '2025-06-26T08:00:00Z' },
  { id: 'r-003', name: 'Electrical Crew C',   type: 'team',      status: 'available',  location: 'Ward 4',               members: 4,  specialty: 'Power & Electrical',                  updatedAt: '2025-06-26T01:00:00Z' },
  { id: 'r-004', name: 'Sanitation Crew D',   type: 'team',      status: 'available',  location: 'Depot 2',              members: 10, specialty: 'Garbage & Sanitation',                updatedAt: '2025-06-26T07:00:00Z' },
  { id: 'r-005', name: 'NDRF Response Unit',  type: 'team',      status: 'available',  location: 'HQ',                   members: 15, specialty: 'Disaster Response',                   updatedAt: '2025-06-26T06:00:00Z' },
  { id: 'r-006', name: 'Water Supply Crew B', type: 'team',      status: 'deployed',   location: 'Ward 2',    eta: '3h', members: 5,  specialty: 'Water & Pipeline',       assignedTo: 'CR-003', updatedAt: '2025-06-25T15:00:00Z' },
  { id: 'r-007', name: 'Fire Engine #02',     type: 'vehicle',   status: 'deployed',   location: 'Ward 3',    eta: '—',                                                     assignedTo: 'CR-006', updatedAt: '2025-06-26T10:25:00Z' },
  { id: 'r-008', name: 'Fire Engine #03',     type: 'vehicle',   status: 'available',  location: 'Fire HQ',                                                                              updatedAt: '2025-06-26T08:00:00Z' },
  { id: 'r-009', name: 'JCB Excavator #04',   type: 'vehicle',   status: 'available',  location: 'Depot 1',                                                                              updatedAt: '2025-06-26T08:00:00Z' },
  { id: 'r-010', name: 'Water Tanker #12',    type: 'vehicle',   status: 'deployed',   location: 'Ward 2',    eta: '30m',                                                   assignedTo: 'CR-003', updatedAt: '2025-06-25T15:00:00Z' },
  { id: 'r-011', name: 'Generator Set #07',   type: 'equipment', status: 'maintenance',location: 'Warehouse 2',                                                                          updatedAt: '2025-06-25T09:00:00Z' },
  { id: 'r-012', name: 'Portable Pump Set',   type: 'equipment', status: 'available',  location: 'Depot 1',                                                                              updatedAt: '2025-06-26T08:00:00Z' },
];

// ─── Notifications ────────────────────────────────────────────────────────────
export const notifications: Notification[] = [
  { id: 'n-001', userId: 'u-001', title: 'Critical: CR-001 — Flood',  message: 'Flood at MG Road escalated to critical. Flood Relief Team A deployed.',  type: 'error',   read: false, createdAt: '2025-06-26T08:35:00Z' },
  { id: 'n-002', userId: 'u-001', title: 'New Report: Fire — Ward 3', message: 'Citizen Sunil Verma reported fire at Market Lane.',                       type: 'warning', read: false, createdAt: '2025-06-26T10:20:00Z' },
  { id: 'n-003', userId: 'u-001', title: 'CR-004 Resolved',           message: 'Power outage in Ward 4 resolved by Electrical Crew C.',                   type: 'success', read: false, createdAt: '2025-06-26T01:05:00Z' },
  { id: 'n-004', userId: 'u-001', title: 'AI Report Generated',       message: 'Weekly AI insights report is ready for review.',                          type: 'info',    read: true,  createdAt: '2025-06-26T07:00:00Z' },
  { id: 'n-005', userId: 'u-004', title: 'Your report CR-001 updated',message: 'Flood Relief Team A has been assigned to your report CR-001.',            type: 'info',    read: false, createdAt: '2025-06-26T08:31:00Z' },
];

// ─── Reports ──────────────────────────────────────────────────────────────────
export const reports: Report[] = [
  { id: 'rp-001', title: 'Daily Summary Report',           period: 'daily',   generatedAt: '2025-06-26T06:00:00Z', generatedBy: 'System', fileSize: '1.2 MB', status: 'ready' },
  { id: 'rp-002', title: 'Weekly Analytics Report',        period: 'weekly',  generatedAt: '2025-06-22T06:00:00Z', generatedBy: 'System', fileSize: '3.8 MB', status: 'ready' },
  { id: 'rp-003', title: 'Monthly Complaint Report — Jun', period: 'monthly', generatedAt: '2025-06-01T06:00:00Z', generatedBy: 'System', fileSize: '8.4 MB', status: 'ready' },
  { id: 'rp-004', title: 'Department Performance Report',  period: 'monthly', generatedAt: '2025-05-31T06:00:00Z', generatedBy: 'System', fileSize: '5.1 MB', status: 'ready' },
  { id: 'rp-005', title: 'Emergency Response Report',      period: 'monthly', generatedAt: '2025-05-01T06:00:00Z', generatedBy: 'System', fileSize: '4.7 MB', status: 'ready' },
];

// ─── Emergency Alerts ────────────────────────────────────────────────────────
export const emergencyAlerts = [
  { id: 'e-001', type: 'flood',    title: 'Flood Warning',        description: 'Low-lying areas in Ward 6 at risk due to heavy rainfall.',           severity: 'critical', timestamp: '2025-06-26T10:00:00Z', ward: 'Ward 6',   lat: 19.065, lng: 72.862 },
  { id: 'e-002', type: 'pipeline', title: 'Pipeline Burst',       description: 'Major water main burst on Lake Road. Residents affected.',            severity: 'high',     timestamp: '2025-06-26T09:00:00Z', ward: 'Ward 3',   lat: 19.079, lng: 72.875 },
  { id: 'e-003', type: 'fire',     title: 'Fire Incident',        description: 'Fire at Market Lane. Fire teams en route.',                           severity: 'high',     timestamp: '2025-06-26T10:18:00Z', ward: 'Ward 3',   lat: 19.076, lng: 72.878 },
  { id: 'e-004', type: 'rainfall', title: 'Heavy Rainfall Alert', description: 'IMD warns of heavy rainfall over the next 48 hours. Stay prepared.', severity: 'medium',   timestamp: '2025-06-26T07:00:00Z', ward: 'City-wide' },
];

// ─── Live Activity ────────────────────────────────────────────────────────────
export const liveActivity = [
  { id: 'la-001', event: 'Report CR-008 submitted — Landslide, Ward 5', time: '2 min ago',  type: 'submit'    },
  { id: 'la-002', event: 'Flood Relief Team A assigned to CR-001',       time: '8 min ago',  type: 'assign'    },
  { id: 'la-003', event: 'AI analysis: flood risk elevated in Ward 6',   time: '15 min ago', type: 'ai'        },
  { id: 'la-004', event: 'CR-004 resolved — Power outage Ward 4',        time: '2 hr ago',   type: 'resolve'   },
  { id: 'la-005', event: 'Emergency alert issued — Fire, Ward 3',        time: '3 hr ago',   type: 'emergency' },
];
