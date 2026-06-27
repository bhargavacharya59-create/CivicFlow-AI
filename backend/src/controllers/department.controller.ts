import { Request, Response, NextFunction } from 'express';
import { departmentService } from '../services/department.service';
import { sendSuccess, sendNotFound } from '../utils/response';

export const departmentController = {
  /** GET /api/v1/departments */
  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await departmentService.findAll();
      sendSuccess(res, data, 'Departments fetched');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/departments/:id */
  async get(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dept = await departmentService.findById(req.params.id);
      if (!dept) { sendNotFound(res, 'Department'); return; }
      sendSuccess(res, dept);
    } catch (err) { next(err); }
  },

  /** PATCH /api/v1/departments/:id */
  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dept = await departmentService.update(req.params.id, req.body);
      if (!dept) { sendNotFound(res, 'Department'); return; }
      sendSuccess(res, dept, 'Department updated');
    } catch (err) { next(err); }
  },
};
