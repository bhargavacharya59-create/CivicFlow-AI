import { Router } from 'express';
import { body } from 'express-validator';
import { aiController } from '../controllers/ai.controller';
import { validate }     from '../middleware/validate';
import { requireAuth }  from '../middleware/auth';

const router = Router();

router.use(requireAuth);

// AI Chat — Commissioner asks questions about the city
router.post(
  '/chat',
  validate([body('question').notEmpty().withMessage('question is required')]),
  aiController.chat,
);

// Classify a text description
router.post(
  '/classify',
  validate([body('description').notEmpty().withMessage('description is required')]),
  aiController.classify,
);

// Generate AI report
router.post(
  '/generate-report',
  validate([body('period').isIn(['daily', 'weekly', 'monthly']).withMessage('Invalid period')]),
  aiController.generateReport,
);

// Trigger full workflow for an incident
router.post('/process-incident/:id', aiController.processIncident);

// Run escalation engine
router.post('/run-escalation', aiController.runEscalation);

export default router;
