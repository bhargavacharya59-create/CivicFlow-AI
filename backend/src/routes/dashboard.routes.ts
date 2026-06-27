import { Router } from 'express';
import { dashboardController } from '../controllers/dashboard.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.use(requireAuth);

router.get('/summary',            dashboardController.summary);
router.get('/emergency-alerts',   dashboardController.emergencyAlerts);
router.get('/live-activity',      dashboardController.liveActivity);
router.get('/map-incidents',      dashboardController.mapIncidents);
router.get('/resources-overview', dashboardController.resourcesOverview);

export default router;
