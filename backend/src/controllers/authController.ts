import type { Response, NextFunction } from 'express';
import { AuthService } from '../services/authService.ts';
import { asyncHandler } from '../utils/responseHandlers.ts';
import { JsonSuccess } from '../utils/responseHandlers.ts';
import type { AuthRequest } from '../middleware/auth.ts';

export const register = asyncHandler(
  async (req: AuthRequest, _res: Response, next: NextFunction) => {
    const { name, email, password } = req.body;

    const result = await AuthService.register({ name, email, password });

    next(
      new JsonSuccess(
        {
          message: 'User registered successfully',
          ...result,
        },
        201
      )
    );
  }
);

export const login = asyncHandler(
  async (req: AuthRequest, _res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    const result = await AuthService.login({ email, password });

    next(
      new JsonSuccess({
        message: 'Login successful',
        ...result,
      })
    );
  }
);

export const getCurrentUser = asyncHandler(
  async (req: AuthRequest, _res: Response, next: NextFunction) => {
    const userId = req.user!.id;

    const result = await AuthService.getCurrentUser(userId);

    next(new JsonSuccess({ user: result }));
  }
);

export const logout = asyncHandler(
  async (_req: AuthRequest, _res: Response, next: NextFunction) => {
    // Since we're using JWT, logout is handled client-side by removing the token
    // Here we could implement token blacklisting if needed

    next(
      new JsonSuccess({
        message: 'Logged out successfully',
      })
    );
  }
);
