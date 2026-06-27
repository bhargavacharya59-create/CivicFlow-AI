import { Router } from 'express';
import { body } from 'express-validator';
import { reportController } from '../controllers/report.controller';
import { validate } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.use(requireAuth);

router.get('/',           reportController.list);
router.get('/:id',        reportController.get);
router.get('/:id/download', reportController.download);

router.post(
  '/generate',
  validate([
    body('title').notEmpty().withMessage('title required'),
    body('period').isIn(['daily', 'weekly', 'monthly']).withMessage('period must be daily, weekly, or monthly'),
  ]),
  reportController.generate,
);

export default router;
