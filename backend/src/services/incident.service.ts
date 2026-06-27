import { v4 as uuidv4 } from 'uuid';
import { incidents } from '../data/mockStore';
import { buildMeta, paginate } from '../utils/pagination';
import type { IIncidentService } from './interfaces';
import type { Incident, PaginationMeta, Priority, Status } from '../types';

export class IncidentService implements IIncidentService {
  async findAll(
    page: number, limit: number,
    filters?: { status?: Status; priority?: Priority; ward?: string; issueType?: string },
  ): Promise<{ data: Incident[]; meta: PaginationMeta }> {
    let list = [...incidents];
    if (filters?.status)    list = list.filter(i => i.status    === filters.status);
    if (filters?.priority)  list = list.filter(i => i.priority  === filters.priority);
    if (filters?.ward)      list = list.filter(i => i.ward      === filters.ward);
    if (filters?.issueType) list = list.filter(i => i.issueType === filters.issueType);
    // newest first
    list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return { data: paginate(list, page, limit), meta: buildMeta(list.length, page, limit) };
  }

  async findById(id: string): Promise<Incident | null> {
    return incidents.find(i => i.id === id) ?? null;
  }

  async create(body: Omit<Incident, 'id' | 'createdAt' | 'updatedAt'>): Promise<Incident> {
    const now = new Date().toISOString();
    const incident: Incident = {
      ...body,
      id:        `CR-${String(incidents.length + 1).padStart(3, '0')}`,
      createdAt: now,
      updatedAt: now,
    };
    incidents.push(incident);
    return incident;
  }

  async update(id: string, patch: Partial<Incident>): Promise<Incident | null> {
    const idx = incidents.findIndex(i => i.id === id);
    if (idx === -1) return null;
    incidents[idx] = { ...incidents[idx], ...patch, updatedAt: new Date().toISOString() };
    return incidents[idx];
  }

  async assign(id: string, teamName: string): Promise<Incident | null> {
    return this.update(id, {
      assignedTeam: teamName,
      assignedAt:   new Date().toISOString(),
      status:       'in-progress',
    });
  }

  async resolve(id: string): Promise<Incident | null> {
    return this.update(id, {
      status:     'resolved',
      resolvedAt: new Date().toISOString(),
    });
  }

  async remove(id: string): Promise<boolean> {
    const idx = incidents.findIndex(i => i.id === id);
    if (idx === -1) return false;
    incidents.splice(idx, 1);
    return true;
  }
}

export const incidentService = new IncidentService();
