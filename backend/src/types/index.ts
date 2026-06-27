// ─── Common ────────────────────────────────────────────────────────────────

export type Priority   = 'low' | 'medium' | 'high' | 'critical';
export type Status     = 'pending' | 'in-progress' | 'resolved' | 'closed';
export type UserRole   = 'citizen' | 'commissioner' | 'chief-secretary' | 'disaster-officer' | 'dept-head' | 'admin';
export type IssueType  =
  | 'flood' | 'fire' | 'road-accident' | 'landslide'
  | 'water-leakage' | 'power-outage' | 'garbage-overflow' | 'tree-fall' | 'other';

// ─── API response wrappers ──────────────────────────────────────────────────

export interface ApiSuccess<T = unknown> {
  success: true;
  data: T;
  message?: string;
  meta?: PaginationMeta;
}

export interface ApiError {
  success: false;
  error: {
    code:    string;
    message: string;
    details?: unknown;
  };
}

export type ApiResponse<T = unknown> = ApiSuccess<T> | ApiError;

export interface PaginationMeta {
  page:       number;
  limit:      number;
  total:      number;
  totalPages: number;
}

export interface PaginationQuery {
  page?:  string;
  limit?: string;
}

// ─── Domain models ─────────────────────────────────────────────────────────

export interface User {
  id:           string;
  name:         string;
  email:        string;
  phone:        string;
  role:         UserRole;
  department?:  string;
  ward?:        string;
  verified:     boolean;
  createdAt:    string;
  updatedAt:    string;
}

export interface Incident {
  id:            string;
  citizenId:     string;
  citizenName:   string;
  phone:         string;
  issueType:     IssueType;
  description:   string;
  location:      string;
  lat:           number;
  lng:           number;
  ward:          string;
  status:        Status;
  priority:      Priority;
  assignedTeam?: string;
  assignedAt?:   string;
  resolvedAt?:   string;
  imageUrls:     string[];
  aiCategory?:   string;
  aiSeverity?:   Priority;
  createdAt:     string;
  updatedAt:     string;
}

export interface Department {
  id:          string;
  name:        string;
  headName:    string;
  headEmail:   string;
  openCases:   number;
  resolved:    number;
  performance: number;
  contactPhone:string;
  createdAt:   string;
  updatedAt:   string;
}

export interface Resource {
  id:         string;
  name:       string;
  type:       'team' | 'vehicle' | 'equipment';
  status:     'available' | 'deployed' | 'maintenance';
  location:   string;
  eta?:       string;
  members?:   number;
  specialty?: string;
  assignedTo?: string;
  updatedAt:  string;
}

export interface Notification {
  id:        string;
  userId:    string;
  title:     string;
  message:   string;
  type:      'info' | 'success' | 'warning' | 'error';
  read:      boolean;
  createdAt: string;
}

export interface Report {
  id:          string;
  title:       string;
  period:      'daily' | 'weekly' | 'monthly';
  generatedAt: string;
  generatedBy: string;
  fileSize:    string;
  status:      'ready' | 'generating';
  downloadUrl?: string;
}

export interface AnalyticsSummary {
  totalIncidents:    number;
  pendingIncidents:  number;
  resolvedToday:     number;
  emergencyActive:   number;
  avgResolutionTime: string;
  satisfactionScore: number;
  teamsDeployed:     number;
  resolutionRate:    number;
}

// ─── Auth ──────────────────────────────────────────────────────────────────

export interface LoginBody {
  email:      string;
  password:   string;
  role:       UserRole;
}

export interface CitizenLoginBody {
  idType:    'aadhaar' | 'passport' | 'voter-id';
  phone:     string;
  password:  string;
}

export interface RegisterBody {
  name:         string;
  email:        string;
  phone:        string;
  password:     string;
  role:         UserRole;
  organization?: string;
  department?:  string;
}

export interface AuthTokens {
  accessToken:  string;
  refreshToken: string;
  expiresIn:    number;
}

export interface AuthPayload {
  user:   User;
  tokens: AuthTokens;
}
