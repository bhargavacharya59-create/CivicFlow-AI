import { Request, Response, NextFunction } from 'express';
import { resourceService } from '../services/resource.service';
import { sendSuccess, sendNotFound } from '../utils/response';

export const resourceController = {
  /** GET /api/v1/resources?status=available&type=team */
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { status, type } = req.query as Record<string, string>;
      const data = await resourceService.findAll({ status, type });
      sendSuccess(res, data, 'Resources fetched');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/resources/:id */
  async get(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const resource = await resourceService.findById(req.params.id);
      if (!resource) { sendNotFound(res, 'Resource'); return; }
      sendSuccess(res, resource);
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/resources/:id/deploy  body: { incidentId } */
  async deploy(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { incidentId } = req.body as { incidentId: string };
      const resource = await resourceService.deploy(req.params.id, incidentId);
      if (!resource) { sendNotFound(res, 'Resource'); return; }
      sendSuccess(res, resource, `Resource deployed to incident ${incidentId}`);
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/resources/:id/recall */
  async recall(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const resource = await resourceService.recall(req.params.id);
      if (!resource) { sendNotFound(res, 'Resource'); return; }
      sendSuccess(res, resource, 'Resource recalled — now available');
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/resources/:id */
  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const resource = await resourceService.update(req.params.id, req.body);
      if (!resource) { sendNotFound(res, 'Resource'); return; }
      sendSuccess(res, resource, 'Resource updated');
    } catch (err) { next(err); }
  },
};
