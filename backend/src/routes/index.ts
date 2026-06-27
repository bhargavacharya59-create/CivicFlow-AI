import { Router, Request, Response } from 'express';
import authRoutes         from './auth.routes';
import userRoutes         from './user.routes';
import incidentRoutes     from './incident.routes';
import dashboardRoutes    from './dashboard.routes';
import departmentRoutes   from './department.routes';
import analyticsRoutes    from './analytics.routes';
import reportRoutes       from './report.routes';
import notificationRoutes from './notification.routes';
import resourceRoutes     from './resource.routes';
import aiRoutes           from './ai.routes';

const router = Router();

/** GET /api/v1 — API info */
router.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      name:        'CivicFlow AI API',
      version:     'v1',
      description: 'AI-powered Smart Governance & Civic Management Platform',
      endpoints: [
        '/api/v1/auth',
        '/api/v1/users',
        '/api/v1/incidents',
        '/api/v1/dashboard',
        '/api/v1/departments',
        '/api/v1/resources',
        '/api/v1/analytics',
        '/api/v1/reports',
        '/api/v1/notifications',
        '/api/v1/ai',
      ],
    },
  });
});

router.use('/auth',          authRoutes);
router.use('/users',         userRoutes);
router.use('/incidents',     incidentRoutes);
router.use('/dashboard',     dashboardRoutes);
router.use('/departments',   departmentRoutes);
router.use('/resources',     resourceRoutes);
router.use('/analytics',     analyticsRoutes);
router.use('/reports',       reportRoutes);
router.use('/notifications', notificationRoutes);
router.use('/ai',            aiRoutes);

export default router;
