import { departments } from '../data/mockStore';
import type { IDepartmentService } from './interfaces';
import type { Department } from '../types';

export class DepartmentService implements IDepartmentService {
  async findAll(): Promise<Department[]> {
    return [...departments];
  }

  async findById(id: string): Promise<Department | null> {
    return departments.find(d => d.id === id) ?? null;
  }

  async update(id: string, patch: Partial<Department>): Promise<Department | null> {
    const idx = departments.findIndex(d => d.id === id);
    if (idx === -1) return null;
    departments[idx] = { ...departments[idx], ...patch, updatedAt: new Date().toISOString() };
    return departments[idx];
  }
}

export const departmentService = new DepartmentService();
