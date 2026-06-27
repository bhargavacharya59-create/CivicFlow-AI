import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.use(requireAuth);

router.get('/',      userController.list);
router.get('/me',    userController.me);
router.get('/:id',   userController.get);
router.patch('/:id', userController.update);
router.delete('/:id',userController.remove);

export default router;
