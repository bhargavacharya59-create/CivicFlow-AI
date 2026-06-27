/**
 * Service interfaces.
 * These contracts decouple controllers from the data layer.
 * Swap the mock implementations for Firebase implementations
 * by creating new classes that satisfy these interfaces.
 */

import type {
  User, Incident, Department, Resource,
  Notification, Report, AnalyticsSummary,
  AuthPayload, LoginBody, CitizenLoginBody, RegisterBody,
  PaginationMeta, Priority, Status,
} from '../types';

// ─── Auth ──────────────────────────────────────────────────────────────────
export interface IAuthService {
  loginGov(body: LoginBody): Promise<AuthPayload>;
  loginCitizen(body: CitizenLoginBody): Promise<AuthPayload>;
  register(body: RegisterBody): Promise<AuthPayload>;
  refreshToken(token: string): Promise<{ accessToken: string; expiresIn: number }>;
  logout(userId: string): Promise<void>;
}

// ─── Users ─────────────────────────────────────────────────────────────────
export interface IUserService {
  findAll(page: number, limit: number): Promise<{ data: User[]; meta: PaginationMeta }>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(id: string, patch: Partial<User>): Promise<User | null>;
  remove(id: string): Promise<boolean>;
}

// ─── Incidents ─────────────────────────────────────────────────────────────
export interface IIncidentService {
  findAll(
    page: number, limit: number,
    filters?: { status?: Status; priority?: Priority; ward?: string; issueType?: string }
  ): Promise<{ data: Incident[]; meta: PaginationMeta }>;
  findById(id: string): Promise<Incident | null>;
  create(body: Omit<Incident, 'id' | 'createdAt' | 'updatedAt'>): Promise<Incident>;
  update(id: string, patch: Partial<Incident>): Promise<Incident | null>;
  assign(id: string, teamName: string): Promise<Incident | null>;
  resolve(id: string): Promise<Incident | null>;
  remove(id: string): Promise<boolean>;
}

// ─── Departments ───────────────────────────────────────────────────────────
export interface IDepartmentService {
  findAll(): Promise<Department[]>;
  findById(id: string): Promise<Department | null>;
  update(id: string, patch: Partial<Department>): Promise<Department | null>;
}

// ─── Resources ─────────────────────────────────────────────────────────────
export interface IResourceService {
  findAll(filter?: { status?: string; type?: string }): Promise<Resource[]>;
  findById(id: string): Promise<Resource | null>;
  deploy(id: string, incidentId: string): Promise<Resource | null>;
  recall(id: string): Promise<Resource | null>;
  update(id: string, patch: Partial<Resource>): Promise<Resource | null>;
}

// ─── Notifications ─────────────────────────────────────────────────────────
export interface INotificationService {
  findByUser(userId: string): Promise<Notification[]>;
  markRead(id: string): Promise<Notification | null>;
  markAllRead(userId: string): Promise<number>;
}

// ─── Reports ───────────────────────────────────────────────────────────────
export interface IReportService {
  findAll(period?: string): Promise<Report[]>;
  findById(id: string): Promise<Report | null>;
  generate(title: string, period: Report['period'], generatedBy: string): Promise<Report>;
}

// ─── Analytics ─────────────────────────────────────────────────────────────
export interface IAnalyticsService {
  getSummary(): Promise<AnalyticsSummary>;
  getTrend(days: number): Promise<Array<{ day: string; reports: number; resolved: number }>>;
  getByCategory(): Promise<Array<{ name: string; value: number; color: string }>>;
  getByWard(): Promise<Array<{ ward: string; reports: number }>>;
  getDepartmentPerformance(): Promise<Array<{ dept: string; score: number }>>;
}
