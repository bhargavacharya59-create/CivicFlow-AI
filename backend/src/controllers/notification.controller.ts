import { Request, Response, NextFunction } from 'express';
import { notificationService } from '../services/notification.service';
import { sendSuccess, sendNotFound } from '../utils/response';

export const notificationController = {
  /** GET /api/v1/notifications — returns current user's notifications */
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = (req as Request & { userId?: string }).userId ?? 'u-001';
      const data   = await notificationService.findByUser(userId);
      sendSuccess(res, data, 'Notifications fetched');
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/notifications/:id/read */
  async markRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const notif = await notificationService.markRead(req.params.id);
      if (!notif) { sendNotFound(res, 'Notification'); return; }
      sendSuccess(res, notif, 'Notification marked as read');
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/notifications/read-all */
  async markAllRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = (req as Request & { userId?: string }).userId ?? 'u-001';
      const count  = await notificationService.markAllRead(userId);
      sendSuccess(res, { updated: count }, `${count} notifications marked as read`);
    } catch (err) { next(err); }
  },
};
