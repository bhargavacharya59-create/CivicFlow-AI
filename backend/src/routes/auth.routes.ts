import { Router } from 'express';
import { body } from 'express-validator';
import { authController } from '../controllers/auth.controller';
import { validate } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post(
  '/login/gov',
  validate([
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
    body('role').notEmpty().withMessage('Role required'),
  ]),
  authController.loginGov,
);

router.post(
  '/login/citizen',
  validate([
    body('phone').notEmpty().withMessage('Phone required'),
    body('password').notEmpty().withMessage('Password required'),
    body('idType').isIn(['aadhaar', 'passport', 'voter-id']).withMessage('Invalid ID type'),
  ]),
  authController.loginCitizen,
);

router.post(
  '/register',
  validate([
    body('name').notEmpty().withMessage('Name required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('phone').notEmpty().withMessage('Phone required'),
    body('password').isLength({ min: 8 }).withMessage('Password min 8 chars'),
    body('role').notEmpty().withMessage('Role required'),
  ]),
  authController.register,
);

router.post(
  '/refresh',
  validate([body('refreshToken').notEmpty().withMessage('refreshToken required')]),
  authController.refresh,
);

router.post('/logout', requireAuth, authController.logout);

export default router;
