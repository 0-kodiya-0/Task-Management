import { Router } from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from '../controllers/taskController.ts';
import { authenticateJWT } from '../middleware/auth.ts';
import { validate } from '../middleware/validation.ts';
import { taskSchema, updateTaskSchema } from '../utils/validation.ts';

const router = Router();

// Apply JWT authentication to all routes
router.use(authenticateJWT);

router.get('/', getTasks);
router.post('/', validate(taskSchema), createTask);
router.put('/:id', validate(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;