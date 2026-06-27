import { Request, Response, NextFunction } from 'express';
import { reportService } from '../services/report.service';
import { sendSuccess, sendCreated, sendNotFound } from '../utils/response';

export const reportController = {
  /** GET /api/v1/reports?period=daily|weekly|monthly */
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const period = req.query.period as string | undefined;
      const data   = await reportService.findAll(period);
      sendSuccess(res, data, 'Reports fetched');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/reports/:id */
  async get(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const report = await reportService.findById(req.params.id);
      if (!report) { sendNotFound(res, 'Report'); return; }
      sendSuccess(res, report);
    } catch (err) { next(err); }
  },

  /** POST /api/v1/reports/generate */
  async generate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { title, period, generatedBy = 'System' } = req.body as {
        title: string; period: 'daily' | 'weekly' | 'monthly'; generatedBy?: string;
      };
      const report = await reportService.generate(title, period, generatedBy);
      sendCreated(res, report, 'Report generation started');
    } catch (err) { next(err); }
  },

  /** GET /api/v1/reports/:id/download */
  async download(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const report = await reportService.findById(req.params.id);
      if (!report) { sendNotFound(res, 'Report'); return; }
      // Mock download — real impl streams a PDF from Firebase Storage
      sendSuccess(res, {
        reportId:    report.id,
        title:       report.title,
        downloadUrl: `https://storage.mock/reports/${report.id}.pdf`,
        expiresAt:   new Date(Date.now() + 3600_000).toISOString(),
      }, 'Download link generated');
    } catch (err) { next(err); }
  },
};
