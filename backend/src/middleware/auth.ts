import passport from 'passport';
import type { Request, Response, NextFunction } from 'express';
import { ServerError, AuthError } from '../utils/responseHandlers.ts';

export interface CustomUser {
  _id: string;
  id: string;
  email: string;
  name: string;
}

export interface AuthRequest extends Request {
  user?: CustomUser;
}

// JWT Authentication Middleware using Passport
export const authenticateJWT = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  passport.authenticate(
    'jwt',
    { session: false },
    (err: any, user: CustomUser, info: any) => {
      if (err) {
        return next(new ServerError('Authentication failed'));
      }

      if (!user) {
        return next(new AuthError(info?.message || 'Invalid or missing token'));
      }

      // Attach user to request
      req.user = {
        _id: user._id.toString(),
        id: user._id.toString(),
        email: user.email,
        name: user.name,
      };

      next();
    }
  )(req, res, next);
};
