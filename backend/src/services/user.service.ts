import { users } from '../data/mockStore';
import { buildMeta, paginate } from '../utils/pagination';
import type { IUserService } from './interfaces';
import type { User, PaginationMeta } from '../types';

export class UserService implements IUserService {
  async findAll(page: number, limit: number): Promise<{ data: User[]; meta: PaginationMeta }> {
    return {
      data: paginate(users, page, limit),
      meta: buildMeta(users.length, page, limit),
    };
  }

  async findById(id: string): Promise<User | null> {
    return users.find(u => u.id === id) ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    return users.find(u => u.email === email) ?? null;
  }

  async update(id: string, patch: Partial<User>): Promise<User | null> {
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    users[idx] = { ...users[idx], ...patch, updatedAt: new Date().toISOString() };
    return users[idx];
  }

  async remove(id: string): Promise<boolean> {
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return false;
    users.splice(idx, 1);
    return true;
  }
}

export const userService = new UserService();
