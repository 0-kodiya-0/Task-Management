import { Router } from 'express';
import { register, login, getCurrentUser, logout } from '../controllers/authController.ts';
import { authenticateJWT } from '../middleware/auth.ts';
import { validate } from '../middleware/validation.ts';
import { registerSchema, loginSchema } from '../utils/validation.ts';

const router = Router();

// Public routes
router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);

// Protected routes
router.get('/me', authenticateJWT, getCurrentUser);
router.post('/logout', authenticateJWT, logout);

export default router;