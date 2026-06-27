import type { CitizenReport, Complaint, AiInsight, Department, Resource, EmergencyAlert, Notification } from '@/types';

// ─── Citizen Reports ───────────────────────────────────────────────────────
export const citizenReports: CitizenReport[] = [
  { id: 'CR-001', citizenName: 'Priya Sharma',  phone: '9876543210', issueType: 'flood',           description: 'Street flooding knee deep, cars submerged near the junction.', location: 'MG Road, Ward 3',    lat: 19.076, lng: 72.877, status: 'in-progress', priority: 'critical', assignedTeam: 'Flood Relief Team A', submittedAt: '2025-06-26 08:12', ward: 'Ward 3' },
  { id: 'CR-002', citizenName: 'Arjun Patel',   phone: '9823456781', issueType: 'garbage-overflow', description: 'Garbage bins overflowing for 3 days. Foul smell, health hazard.',  location: 'Gandhi Park, Ward 1', lat: 19.082, lng: 72.881, status: 'pending',     priority: 'medium',   submittedAt: '2025-06-26 09:34', ward: 'Ward 1' },
  { id: 'CR-003', citizenName: 'Meera Singh',   phone: '9712345678', issueType: 'water-leakage',    description: 'No water supply for 3 days. Pipeline burst visible on road.',    location: 'Sector 5, Ward 2',    lat: 19.073, lng: 72.870, status: 'in-progress', priority: 'critical', assignedTeam: 'Water Supply Crew B', submittedAt: '2025-06-25 14:22', ward: 'Ward 2' },
  { id: 'CR-004', citizenName: 'Rohan Mehta',   phone: '9654321098', issueType: 'power-outage',     description: 'Entire block without power since last night. Transformer issue.', location: 'Park Street, Ward 4', lat: 19.089, lng: 72.890, status: 'resolved',    priority: 'high',     assignedTeam: 'Electrical Crew C',  submittedAt: '2025-06-25 19:45', ward: 'Ward 4' },
  { id: 'CR-005', citizenName: 'Kavita Joshi',  phone: '9543210987', issueType: 'road-accident',    description: 'Major pothole caused bike accident. Two injured.',                location: 'NH 48, Ward 6',       lat: 19.065, lng: 72.865, status: 'pending',     priority: 'high',     submittedAt: '2025-06-26 07:05', ward: 'Ward 6' },
  { id: 'CR-006', citizenName: 'Sunil Verma',   phone: '9432109876', issueType: 'fire',             description: 'Small fire in market area. Smoke visible, no fire unit arrived.',location: 'Market Lane, Ward 3', lat: 19.079, lng: 72.875, status: 'in-progress', priority: 'critical', assignedTeam: 'Fire Engine #02',    submittedAt: '2025-06-26 10:18', ward: 'Ward 3' },
  { id: 'CR-007', citizenName: 'Nisha Agarwal', phone: '9321098765', issueType: 'tree-fall',        description: 'Large tree fallen on road blocking traffic completely.',          location: 'Industrial Area',     lat: 19.060, lng: 72.860, status: 'pending',     priority: 'medium',   submittedAt: '2025-06-26 11:02', ward: 'Ward 5' },
  { id: 'CR-008', citizenName: 'Amit Dubey',    phone: '9210987654', issueType: 'landslide',        description: 'Minor landslide near hillside residential area after rains.',    location: 'Civil Lines, Ward 5', lat: 19.071, lng: 72.868, status: 'pending',     priority: 'high',     submittedAt: '2025-06-26 06:30', ward: 'Ward 5' },
];

// ─── KPI ───────────────────────────────────────────────────────────────────
export const kpiData = [
  { label: 'Total Reports',  value: 2_847, trend: 12,  trendUp: true,  icon: 'FileText',     color: 'bg-blue-50',   iconColor: 'text-blue-500' },
  { label: 'Pending',        value: 342,   trend: -8,  trendUp: false, icon: 'Clock',        color: 'bg-amber-50',  iconColor: 'text-amber-500' },
  { label: 'Resolved Today', value: 128,   trend: 24,  trendUp: true,  icon: 'CheckCircle',  color: 'bg-green-50',  iconColor: 'text-green-500' },
  { label: 'Emergencies',    value: 7,     trend: -15, trendUp: false, icon: 'AlertTriangle',color: 'bg-red-50',    iconColor: 'text-red-500' },
  { label: 'Teams Deployed', value: 12,    trend: 8,   trendUp: true,  icon: 'Users',        color: 'bg-purple-50', iconColor: 'text-purple-500' },
  { label: 'Avg Resolution', value: '2.4h',trend: -18, trendUp: false, icon: 'Timer',        color: 'bg-cyan-50',   iconColor: 'text-cyan-500' },
];

// ─── Charts ────────────────────────────────────────────────────────────────
export const complaintTrend = [
  { day: 'Mon', reports: 62, resolved: 48 },
  { day: 'Tue', reports: 78, resolved: 61 },
  { day: 'Wed', reports: 55, resolved: 50 },
  { day: 'Thu', reports: 91, resolved: 72 },
  { day: 'Fri', reports: 83, resolved: 68 },
  { day: 'Sat', reports: 47, resolved: 42 },
  { day: 'Sun', reports: 39, resolved: 35 },
];

export const monthlyData = [
  { month: 'Jan', reports: 420, resolved: 380 },
  { month: 'Feb', reports: 380, resolved: 350 },
  { month: 'Mar', reports: 510, resolved: 460 },
  { month: 'Apr', reports: 460, resolved: 430 },
  { month: 'May', reports: 590, resolved: 530 },
  { month: 'Jun', reports: 540, resolved: 500 },
];

export const categoryData = [
  { name: 'Flood',         value: 28, color: '#3b82f6' },
  { name: 'Road Accident', value: 20, color: '#f97316' },
  { name: 'Water Leakage', value: 18, color: '#06b6d4' },
  { name: 'Power Outage',  value: 14, color: '#f59e0b' },
  { name: 'Garbage',       value: 12, color: '#22c55e' },
  { name: 'Other',         value: 8,  color: '#8b5cf6' },
];

export const wardData = [
  { ward: 'Ward 1', reports: 142 },
  { ward: 'Ward 2', reports: 98  },
  { ward: 'Ward 3', reports: 175 },
  { ward: 'Ward 4', reports: 61  },
  { ward: 'Ward 5', reports: 120 },
  { ward: 'Ward 6', reports: 88  },
];

export const deptPerformance = [
  { dept: 'Roads',  score: 72 },
  { dept: 'Water',  score: 88 },
  { dept: 'Power',  score: 65 },
  { dept: 'Sanit.', score: 91 },
  { dept: 'Police', score: 78 },
];

export const issueTypeBreakdown = [
  { type: 'Flood',         total: 34, resolved: 28, pending: 6  },
  { type: 'Fire',          total: 12, resolved: 11, pending: 1  },
  { type: 'Road Accident', total: 48, resolved: 35, pending: 13 },
  { type: 'Water Leakage', total: 29, resolved: 22, pending: 7  },
  { type: 'Power Outage',  total: 31, resolved: 25, pending: 6  },
  { type: 'Garbage',       total: 55, resolved: 48, pending: 7  },
  { type: 'Tree Fall',     total: 18, resolved: 16, pending: 2  },
  { type: 'Landslide',     total: 9,  resolved: 7,  pending: 2  },
];

// ─── Complaints (derived from citizen reports) ─────────────────────────────
export const complaints: Complaint[] = citizenReports.map(r => ({
  id: r.id,
  citizen: r.citizenName,
  issue: r.issueType.replace(/-/g, ' '),
  department: 'Auto-Assigned',
  priority: r.priority,
  status: r.status,
  officer: r.assignedTeam ?? 'Unassigned',
  date: r.submittedAt.split(' ')[0],
  location: r.location,
  lat: r.lat,
  lng: r.lng,
  category: r.issueType,
  description: r.description,
}));

// ─── AI Insights ───────────────────────────────────────────────────────────
export const aiInsights: AiInsight[] = [
  { id: 'ai-1', title: 'Flood Risk — Ward 3 & 6',        description: 'Heavy rainfall forecast for next 48 hrs. 34 flood reports in last 6 hours. Pre-position pumps immediately.',     priority: 'critical', category: 'Flood',     timestamp: '2 min ago'  },
  { id: 'ai-2', title: 'Garbage Complaints Surging',     description: 'Sanitation reports up 40% this week in Ward 1 & 2. Additional collection drives recommended today.',             priority: 'medium',   category: 'Sanitation',timestamp: '15 min ago' },
  { id: 'ai-3', title: 'Fire Crew Needed — Ward 3',      description: 'Fire reported at Market Lane. Nearest fire engine is 8 min away. Reroute Fire Engine #03 for faster response.',  priority: 'critical', category: 'Fire',      timestamp: '1 hr ago'   },
  { id: 'ai-4', title: 'Road Accident Hotspot Detected', description: 'NH-48 intersection has 12 accident reports in 7 days. Recommend traffic management deployment.',                 priority: 'high',     category: 'Roads',     timestamp: '2 hr ago'   },
  { id: 'ai-5', title: 'Water Pipeline Pressure Drop',   description: 'Sensor data shows 30% pressure drop on Lake Road. Preventive inspection advised before burst occurs.',            priority: 'high',     category: 'Water',     timestamp: '3 hr ago'   },
];

// ─── AI Chat knowledge base ────────────────────────────────────────────────
export const chatKnowledge: Record<string, string> = {
  flood:     'There are currently **4 active flood reports** across Ward 3 and Ward 6. Flood Relief Team A is deployed at MG Road. I recommend pre-positioning 2 additional pump units at Ward 6 low-lying zones based on IMD rainfall forecast for the next 48 hours.',
  fire:      'One active fire incident reported at Market Lane, Ward 3 at 10:18 AM. Fire Engine #02 is en route with ETA 6 minutes. Fire Engine #03 is available at HQ if backup is needed.',
  team:      'Current team status: **Flood Relief Team A** deployed at Ward 3, **Water Supply Crew B** deployed at Ward 2, **Electrical Crew C** resolved Ward 4 issue, **Sanitation Crew D** available at depot, **Fire Engine #02** deployed. 3 teams are currently available for deployment.',
  resource:  '**Available resources:** JCB Excavator #04 (Depot 1), Sanitation Crew D (Depot 2), Fire Engine #03 (Fire HQ), NDRF Response Unit (HQ). **Deployed:** Flood Relief Team A (Ward 3), Water Supply Crew B (Ward 2), Fire Engine #02 (Ward 3).',
  water:     '**3 water-related reports** active: pipeline burst at Lake Road (critical, Crew B deployed), no supply in Sector 5 (critical), and pressure drop detected by sensors. Estimated restoration time for Sector 5 is 4 hours.',
  power:     '**Power outage** in Ward 4 has been resolved by Electrical Crew C. 1 pending power report in Ward 2. Transformer replacement part ordered, ETA 6 hours.',
  analytics: 'This week: **454 total reports**, **82% resolution rate** (up 3% from last week). Top issue: Road accidents (48 reports). Fastest resolving dept: Sanitation (avg 1.8h). Slowest: Electrical (avg 4.2h). Ward 3 has the highest complaint density.',
  pending:   'Currently **342 pending reports**. Breakdown: 96 road issues, 54 power outages, 43 water problems, 62 garbage reports, 36 floods, 51 others. Oldest unresolved: CR-005 (Road accident, Ward 6, 19 hours old).',
  status:    'Live system status: 🟢 7 teams operational, 🔴 4 critical incidents active, 🟡 342 pending reports, ✅ 128 resolved today. Emergency mode is OFF. All department heads are reachable.',
  landslide: 'One landslide report received from Civil Lines, Ward 5 at 6:30 AM today. No team assigned yet. I recommend deploying NDRF Crew and blocking the road. Geotechnical assessment advised within 2 hours.',
  garbage:   '**Garbage overflow** reported at Gandhi Park, Ward 1. Sanitation Crew D is available and can be dispatched. Historical data shows this location requires collection every 48 hours. Current backlog: 62 unresolved garbage complaints.',
  default:   'I\'m your CivicFlow AI assistant. I can help you with: **flood status**, **fire alerts**, **team availability**, **resource deployment**, **water/power issues**, **analytics**, and **pending reports**. What would you like to know?',
};

// ─── Departments ───────────────────────────────────────────────────────────
export const departments: Department[] = [
  { id: 'd1', name: 'Roads & Infrastructure', head: 'Raj Kumar',   openCases: 87, resolved: 342, performance: 72, color: 'bg-blue-500' },
  { id: 'd2', name: 'Water Supply',           head: 'Anita Desai', openCases: 43, resolved: 198, performance: 88, color: 'bg-cyan-500' },
  { id: 'd3', name: 'Electricity',            head: 'Suresh Naik', openCases: 31, resolved: 154, performance: 65, color: 'bg-yellow-500' },
  { id: 'd4', name: 'Sanitation',             head: 'Meena Roy',   openCases: 62, resolved: 410, performance: 91, color: 'bg-green-500' },
  { id: 'd5', name: 'Police',                 head: 'DCP Sharma',  openCases: 19, resolved: 87,  performance: 78, color: 'bg-indigo-500' },
  { id: 'd6', name: 'Fire Department',        head: 'F.O. Reddy',  openCases: 5,  resolved: 32,  performance: 95, color: 'bg-red-500' },
];

// ─── Resources ─────────────────────────────────────────────────────────────
export const resources: Resource[] = [
  { id: 'r1',  name: 'Flood Relief Team A', type: 'team',      status: 'deployed',   location: 'Ward 3',       eta: '—',  members: 8,  specialty: 'Flood & Water' },
  { id: 'r2',  name: 'Road Repair Team B',  type: 'team',      status: 'available',  location: 'Depot 1',               members: 6,  specialty: 'Roads & Infrastructure' },
  { id: 'r3',  name: 'Electrical Crew C',   type: 'team',      status: 'available',  location: 'Ward 4',                members: 4,  specialty: 'Power & Electrical' },
  { id: 'r4',  name: 'Sanitation Crew D',   type: 'team',      status: 'available',  location: 'Depot 2',               members: 10, specialty: 'Garbage & Sanitation' },
  { id: 'r5',  name: 'NDRF Response Unit',  type: 'team',      status: 'available',  location: 'HQ',                    members: 15, specialty: 'Disaster Response' },
  { id: 'r6',  name: 'Water Supply Crew B', type: 'team',      status: 'deployed',   location: 'Ward 2',       eta: '3h', members: 5,  specialty: 'Water & Pipeline' },
  { id: 'r7',  name: 'Fire Engine #02',     type: 'vehicle',   status: 'deployed',   location: 'Ward 3',       eta: '—' },
  { id: 'r8',  name: 'Fire Engine #03',     type: 'vehicle',   status: 'available',  location: 'Fire HQ' },
  { id: 'r9',  name: 'JCB Excavator #04',   type: 'vehicle',   status: 'available',  location: 'Depot 1' },
  { id: 'r10', name: 'Water Tanker #12',    type: 'vehicle',   status: 'deployed',   location: 'Ward 2',       eta: '30m' },
  { id: 'r11', name: 'Generator Set #07',   type: 'equipment', status: 'maintenance',location: 'Warehouse 2' },
  { id: 'r12', name: 'Portable Pump Set',   type: 'equipment', status: 'available',  location: 'Depot 1' },
];

// ─── Emergency Alerts ──────────────────────────────────────────────────────
export const emergencyAlerts: EmergencyAlert[] = [
  { id: 'e1', type: 'flood',    title: 'Flood Warning',        description: 'Low-lying areas in Ward 6 at risk due to heavy rainfall forecast.',  severity: 'critical', timestamp: '10 min ago', ward: 'Ward 6',   lat: 19.065, lng: 72.862 },
  { id: 'e2', type: 'pipeline', title: 'Pipeline Burst',       description: 'Major water main burst on Lake Road. Area residents affected.',       severity: 'high',     timestamp: '1 hr ago',   ward: 'Ward 3',   lat: 19.079, lng: 72.875 },
  { id: 'e3', type: 'fire',     title: 'Fire Incident',        description: 'Fire reported at Market Lane. Fire teams en route.',                  severity: 'high',     timestamp: '2 hr ago',   ward: 'Ward 3',   lat: 19.076, lng: 72.878 },
  { id: 'e4', type: 'rainfall', title: 'Heavy Rainfall Alert', description: 'IMD warns of heavy rainfall over the next 48 hours. Stay prepared.',  severity: 'medium',   timestamp: '3 hr ago',   ward: 'City-wide' },
];

// ─── Notifications ─────────────────────────────────────────────────────────
export const notifications: Notification[] = [
  { id: 'n1', title: 'Critical: CR-001 — Flood',  message: 'Flood at MG Road escalated to critical. Flood Relief Team A deployed.',  type: 'error',   timestamp: '5 min ago',  read: false },
  { id: 'n2', title: 'New Report: Fire — Ward 3', message: 'Citizen Sunil Verma reported fire at Market Lane.',                      type: 'warning', timestamp: '10 min ago', read: false },
  { id: 'n3', title: 'CR-004 Resolved',           message: 'Power outage in Ward 4 resolved by Electrical Crew C.',                  type: 'success', timestamp: '2 hr ago',   read: false },
  { id: 'n4', title: 'AI Report Generated',       message: 'Weekly AI insights report is ready for review.',                         type: 'info',    timestamp: '3 hr ago',   read: true  },
  { id: 'n5', title: 'Team Assignment',           message: 'Water Supply Crew B assigned to CR-003 (Ward 2).',                       type: 'info',    timestamp: '1 day ago',  read: true  },
];

// ─── Live Activity ─────────────────────────────────────────────────────────
export const liveActivity = [
  { id: 'la1', event: 'Report CR-008 submitted — Landslide, Ward 5', time: '2 min ago',  type: 'submit'    },
  { id: 'la2', event: 'Flood Relief Team A assigned to CR-001',       time: '8 min ago',  type: 'assign'    },
  { id: 'la3', event: 'AI analysis: flood risk elevated in Ward 6',   time: '15 min ago', type: 'ai'        },
  { id: 'la4', event: 'CR-004 resolved — Power outage Ward 4',        time: '2 hr ago',   type: 'resolve'   },
  { id: 'la5', event: 'Emergency alert issued — Fire, Ward 3',        time: '3 hr ago',   type: 'emergency' },
  { id: 'la6', event: 'Report CR-007 submitted — Tree fall',          time: '4 hr ago',   type: 'submit'    },
];

// ─── Upcoming Maintenance ──────────────────────────────────────────────────
export const maintenance = [
  { id: 'm1', title: 'Road Resurfacing — NH48',   date: 'Jun 27', time: '8:00 AM',  dept: 'Roads',       duration: '6h' },
  { id: 'm2', title: 'Water Shutdown — Sector 5', date: 'Jun 28', time: '10:00 AM', dept: 'Water',       duration: '3h' },
  { id: 'm3', title: 'Power Maintenance — Ward 4',date: 'Jun 29', time: '2:00 PM',  dept: 'Electricity', duration: '2h' },
];
