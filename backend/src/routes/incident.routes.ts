import { Router } from 'express';
import { body } from 'express-validator';
import { incidentController } from '../controllers/incident.controller';
import { validate } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public: list & get (citizens need to see their own; gov sees all)
router.get('/',    incidentController.list);
router.get('/:id', incidentController.get);

// Protected: create, update, assign, resolve, delete
router.post(
  '/',
  requireAuth,
  validate([
    body('issueType').notEmpty().withMessage('issueType required'),
    body('description').notEmpty().withMessage('description required'),
    body('location').notEmpty().withMessage('location required'),
    body('lat').isFloat().withMessage('lat must be a number'),
    body('lng').isFloat().withMessage('lng must be a number'),
    body('ward').notEmpty().withMessage('ward required'),
    body('citizenName').notEmpty().withMessage('citizenName required'),
    body('phone').notEmpty().withMessage('phone required'),
  ]),
  incidentController.create,
);

router.patch(
  '/:id/assign',
  requireAuth,
  validate([body('teamName').notEmpty().withMessage('teamName required')]),
  incidentController.assign,
);

router.patch('/:id/resolve', requireAuth, incidentController.resolve);
router.patch('/:id',         requireAuth, incidentController.update);
router.delete('/:id',        requireAuth, incidentController.remove);

export default router;
