import { Router } from 'express';
import { body } from 'express-validator';
import { resourceController } from '../controllers/resource.controller';
import { validate } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/',    resourceController.list);
router.get('/:id', resourceController.get);

router.patch(
  '/:id/deploy',
  requireAuth,
  validate([body('incidentId').notEmpty().withMessage('incidentId required')]),
  resourceController.deploy,
);

router.patch('/:id/recall', requireAuth, resourceController.recall);
router.patch('/:id',        requireAuth, resourceController.update);

export default router;
