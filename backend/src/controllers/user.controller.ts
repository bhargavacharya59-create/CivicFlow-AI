import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/user.service';
import { sendSuccess, sendNotFound } from '../utils/response';
import { parsePagination } from '../utils/pagination';

export const userController = {
  /** GET /api/v1/users */
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { page, limit } = parsePagination(req.query as { page?: string; limit?: string });
      const result = await userService.findAll(page, limit);
      sendSuccess(res, result.data, 'Users fetched', 200, result.meta);
    } catch (err) { next(err); }
  },

  /** GET /api/v1/users/:id */
  async get(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await userService.findById(req.params.id);
      if (!user) { sendNotFound(res, 'User'); return; }
      sendSuccess(res, user);
    } catch (err) { next(err); }
  },

  /** GET /api/v1/users/me */
  async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = (req as Request & { userId?: string }).userId ?? 'u-001';
      const user   = await userService.findById(userId);
      if (!user) { sendNotFound(res, 'User'); return; }
      sendSuccess(res, user, 'Profile fetched');
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/users/:id */
  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await userService.update(req.params.id, req.body);
      if (!user) { sendNotFound(res, 'User'); return; }
      sendSuccess(res, user, 'User updated');
    } catch (err) { next(err); }
  },

  /** DELETE /api/v1/users/:id */
  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ok = await userService.remove(req.params.id);
      if (!ok) { sendNotFound(res, 'User'); return; }
      sendSuccess(res, null, 'User deleted');
    } catch (err) { next(err); }
  },
};
