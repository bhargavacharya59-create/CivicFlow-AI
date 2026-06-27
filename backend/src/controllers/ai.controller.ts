import { Request, Response, NextFunction } from 'express';
import { askAssistant }           from '../ai/chatbot';
import { classifyIncident }       from '../ai/classifier';
import { generateReport }         from '../ai/reportGenerator';
import { runEscalation }          from '../workflows/escalation';
import { runIncidentWorkflow }     from '../workflows/engine';
import { incidentService }         from '../services/incident.service';
import { sendSuccess, sendNotFound, sendError } from '../utils/response';

export const aiController = {

  /** POST /api/v1/ai/chat  body: { question: string } */
  async chat(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { question } = req.body as { question: string };
      if (!question?.trim()) {
        sendError(res, 'question is required', 'VALIDATION_ERROR', 422);
        return;
      }
      const answer = await askAssistant(question);
      sendSuccess(res, { question, answer }, 'AI response generated');
    } catch (err) { next(err); }
  },

  /** POST /api/v1/ai/classify  body: { description: string } */
  async classify(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { description } = req.body as { description: string };
      if (!description?.trim()) {
        sendError(res, 'description is required', 'VALIDATION_ERROR', 422);
        return;
      }
      const result = await classifyIncident(description);
      sendSuccess(res, result, 'Incident classified');
    } catch (err) { next(err); }
  },

  /** POST /api/v1/ai/generate-report  body: { period: 'daily'|'weekly'|'monthly' } */
  async generateReport(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { period = 'daily' } = req.body as { period?: 'daily' | 'weekly' | 'monthly' };
      const report = await generateReport(period);
      sendSuccess(res, report, 'Report generated');
    } catch (err) { next(err); }
  },

  /** POST /api/v1/ai/process-incident/:id
   *  Triggers the full workflow for an existing incident (classify → notify) */
  async processIncident(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const incident = await incidentService.findById(req.params.id);
      if (!incident) { sendNotFound(res, 'Incident'); return; }
      const result = await runIncidentWorkflow({ incident });
      sendSuccess(res, result, 'Incident workflow complete');
    } catch (err) { next(err); }
  },

  /** POST /api/v1/ai/run-escalation */
  async runEscalation(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await runEscalation();
      sendSuccess(res, result, `Escalation run complete — ${result.escalated} incidents escalated`);
    } catch (err) { next(err); }
  },
};
