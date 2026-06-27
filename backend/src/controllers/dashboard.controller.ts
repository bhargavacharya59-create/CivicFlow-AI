import { Request, Response, NextFunction } from 'express';
import { analyticsService } from '../services/analytics.service';
import { incidents, resources, emergencyAlerts, liveActivity } from '../data/mockStore';
import { sendSuccess } from '../utils/response';

export const dashboardController = {
  /** GET /api/v1/dashboard/summary */
  async summary(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const kpis = await analyticsService.getSummary();
      sendSuccess(res, kpis, 'Dashboard summary');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/dashboard/emergency-alerts */
  async emergencyAlerts(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      sendSuccess(res, emergencyAlerts, 'Emergency alerts');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/dashboard/live-activity */
  async liveActivity(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      sendSuccess(res, liveActivity, 'Live activity feed');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/dashboard/map-incidents */
  async mapIncidents(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const mapData = incidents.map(i => ({
        id:        i.id,
        issueType: i.issueType,
        lat:       i.lat,
        lng:       i.lng,
        priority:  i.priority,
        status:    i.status,
        ward:      i.ward,
        location:  i.location,
      }));
      sendSuccess(res, mapData, 'Map incident markers');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/dashboard/resources-overview */
  async resourcesOverview(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const overview = {
        available:   resources.filter(r => r.status === 'available').length,
        deployed:    resources.filter(r => r.status === 'deployed').length,
        maintenance: resources.filter(r => r.status === 'maintenance').length,
        total:       resources.length,
      };
      sendSuccess(res, overview, 'Resources overview');
    } catch (err) { next(err); }
  },
};
