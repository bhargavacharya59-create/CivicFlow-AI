import { Request, Response, NextFunction } from 'express';
import { incidentService } from '../services/incident.service';
import { sendSuccess, sendCreated, sendNotFound } from '../utils/response';
import { parsePagination } from '../utils/pagination';
import type { Priority, Status } from '../types';

export const incidentController = {
  /** GET /api/v1/incidents */
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { page, limit }  = parsePagination(req.query as Record<string, string>);
      const { status, priority, ward, issueType } = req.query as Record<string, string>;
      const result = await incidentService.findAll(page, limit, {
        status:    status    as Status   | undefined,
        priority:  priority  as Priority | undefined,
        ward:      ward,
        issueType: issueType,
      });
      sendSuccess(res, result.data, 'Incidents fetched', 200, result.meta);
    } catch (err) { next(err); }
  },

  /** GET /api/v1/incidents/:id */
  async get(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const incident = await incidentService.findById(req.params.id);
      if (!incident) { sendNotFound(res, 'Incident'); return; }
      sendSuccess(res, incident);
    } catch (err) { next(err); }
  },

  /** POST /api/v1/incidents */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const incident = await incidentService.create(req.body);
      sendCreated(res, incident, 'Incident reported successfully');
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/incidents/:id */
  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const incident = await incidentService.update(req.params.id, req.body);
      if (!incident) { sendNotFound(res, 'Incident'); return; }
      sendSuccess(res, incident, 'Incident updated');
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/incidents/:id/assign */
  async assign(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { teamName } = req.body as { teamName: string };
      const incident = await incidentService.assign(req.params.id, teamName);
      if (!incident) { sendNotFound(res, 'Incident'); return; }
      sendSuccess(res, incident, `Team "${teamName}" assigned`);
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/incidents/:id/resolve */
  async resolve(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const incident = await incidentService.resolve(req.params.id);
      if (!incident) { sendNotFound(res, 'Incident'); return; }
      sendSuccess(res, incident, 'Incident resolved');
    } catch (err) { next(err); }
  },

  /** DELETE /api/v1/incidents/:id */
  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ok = await incidentService.remove(req.params.id);
      if (!ok) { sendNotFound(res, 'Incident'); return; }
      sendSuccess(res, null, 'Incident deleted');
    } catch (err) { next(err); }
  },
};
