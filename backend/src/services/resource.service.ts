import { resources } from '../data/mockStore';
import type { IResourceService } from './interfaces';
import type { Resource } from '../types';

export class ResourceService implements IResourceService {
  async findAll(filter?: { status?: string; type?: string }): Promise<Resource[]> {
    let list = [...resources];
    if (filter?.status) list = list.filter(r => r.status === filter.status);
    if (filter?.type)   list = list.filter(r => r.type   === filter.type);
    return list;
  }

  async findById(id: string): Promise<Resource | null> {
    return resources.find(r => r.id === id) ?? null;
  }

  async deploy(id: string, incidentId: string): Promise<Resource | null> {
    const idx = resources.findIndex(r => r.id === id);
    if (idx === -1) return null;
    resources[idx] = {
      ...resources[idx],
      status:     'deployed',
      assignedTo: incidentId,
      updatedAt:  new Date().toISOString(),
    };
    return resources[idx];
  }

  async recall(id: string): Promise<Resource | null> {
    const idx = resources.findIndex(r => r.id === id);
    if (idx === -1) return null;
    const { assignedTo: _removed, ...rest } = resources[idx];
    resources[idx] = { ...rest, status: 'available', updatedAt: new Date().toISOString() };
    return resources[idx];
  }

  async update(id: string, patch: Partial<Resource>): Promise<Resource | null> {
    const idx = resources.findIndex(r => r.id === id);
    if (idx === -1) return null;
    resources[idx] = { ...resources[idx], ...patch, updatedAt: new Date().toISOString() };
    return resources[idx];
  }
}

export const resourceService = new ResourceService();
