import { Request, Response, NextFunction } from 'express';
import { analyticsService } from '../services/analytics.service';
import { sendSuccess } from '../utils/response';

export const analyticsController = {
  /** GET /api/v1/analytics/summary */
  async summary(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await analyticsService.getSummary();
      sendSuccess(res, data, 'Analytics summary');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/analytics/trend?days=7 */
  async trend(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const days = parseInt((req.query.days as string) ?? '7', 10);
      const data = await analyticsService.getTrend(days);
      sendSuccess(res, data, `${days}-day trend`);
    } catch (err) { next(err); }
  },

  /** GET /api/v1/analytics/by-category */
  async byCategory(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await analyticsService.getByCategory();
      sendSuccess(res, data, 'Incidents by category');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/analytics/by-ward */
  async byWard(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await analyticsService.getByWard();
      sendSuccess(res, data, 'Incidents by ward');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/analytics/department-performance */
  async deptPerformance(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await analyticsService.getDepartmentPerformance();
      sendSuccess(res, data, 'Department performance scores');
    } catch (err) { next(err); }
  },
};
