import { Router } from 'express';
import { departmentController } from '../controllers/department.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/',      departmentController.list);
router.get('/:id',   departmentController.get);
router.patch('/:id', requireAuth, departmentController.update);

export default router;
