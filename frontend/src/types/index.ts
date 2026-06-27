// ─── Shared Types ──────────────────────────────────────────────────────────

export type Priority   = 'low' | 'medium' | 'high' | 'critical';
export type Status     = 'pending' | 'in-progress' | 'resolved' | 'closed';
export type UserRole   = 'citizen' | 'commissioner' | 'chief-secretary' | 'disaster-officer' | 'dept-head';
export type IssueType  =
  | 'flood' | 'fire' | 'road-accident' | 'landslide'
  | 'water-leakage' | 'power-outage' | 'garbage-overflow' | 'tree-fall' | 'other';

export interface CitizenReport {
  id: string;
  citizenName: string;
  phone: string;
  issueType: IssueType;
  description: string;
  location: string;
  lat: number;
  lng: number;
  status: Status;
  priority: Priority;
  assignedTeam?: string;
  submittedAt: string;
  imageUrl?: string;
  ward: string;
}

export interface Complaint {
  id: string;
  citizen: string;
  issue: string;
  department: string;
  priority: Priority;
  status: Status;
  officer: string;
  date: string;
  location: string;
  lat?: number;
  lng?: number;
  category: string;
  description: string;
  imageUrl?: string;
}

export interface AiInsight {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  category: string;
  timestamp: string;
}

export interface Department {
  id: string;
  name: string;
  head: string;
  openCases: number;
  resolved: number;
  performance: number;
  color: string;
}

export interface Resource {
  id:          string;
  name:        string;
  type:        'team' | 'vehicle' | 'equipment';
  status:      'available' | 'deployed' | 'maintenance';
  location:    string;
  eta?:        string;
  members?:    number;
  specialty?:  string;
  assignedTo?: string;   // incident ID this resource is currently assigned to
}

export interface EmergencyAlert {
  id: string;
  type: 'flood' | 'fire' | 'pipeline' | 'rainfall' | 'other';
  title: string;
  description: string;
  severity: Priority;
  timestamp: string;
  ward: string;
  lat?: number;
  lng?: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
