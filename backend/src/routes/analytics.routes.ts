import { Router } from 'express';
import { analyticsController } from '../controllers/analytics.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.use(requireAuth);

router.get('/summary',                analyticsController.summary);
router.get('/trend',                  analyticsController.trend);
router.get('/by-category',            analyticsController.byCategory);
router.get('/by-ward',                analyticsController.byWard);
router.get('/department-performance', analyticsController.deptPerformance);

export default router;
