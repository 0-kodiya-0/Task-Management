import jwt from 'jsonwebtoken';
import type { Response } from 'express';
import { User } from '../models/User.ts';
import { getJwtSecret, getNodeEnv } from '../config/env.config.ts';
import { AuthError, NotFoundError } from '../utils/responseHandlers.ts';

/**
 * Generate JWT token
 */
export const generateToken = (userId: string, email: string): string => {
  return jwt.sign({ userId, email }, getJwtSecret(), { expiresIn: '7d' });
};

/**
 * Generate JWT token and set cookie
 */
export const generateTokenAndSetCookie = (
  userId: string,
  email: string,
  res: Response
): string => {
  const token = generateToken(userId, email);

  // Set HTTP-only cookie
  res.cookie('authToken', token, {
    httpOnly: true,
    secure: getNodeEnv() === 'production', // HTTPS only in production
    sameSite: 'lax', // CSRF protection
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/',
  });

  return token;
};

/**
 * Clear auth cookie
 */
export const clearAuthCookie = (res: Response): void => {
  res.clearCookie('authToken', {
    httpOnly: true,
    secure: getNodeEnv() === 'production',
    sameSite: 'lax',
    path: '/',
  });
};

export class AuthService {
  static async register(
    userData: {
      name: string;
      email: string;
      password: string;
    },
    res: Response
  ) {
    // Check if user already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new AuthError('User already exists with this email');
    }

    // Create user
    const user = new User(userData);
    await user.save();

    // Generate token
    const token = generateTokenAndSetCookie(
      user._id.toString(),
      user.email,
      res
    );

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    };
  }

  static async login(
    credentials: { email: string; password: string },
    res: Response
  ) {
    // Find user with password field
    const user = await User.findOne({ email: credentials.email }).select(
      '+password'
    );
    if (!user) {
      throw new AuthError('Invalid email or password');
    }

    // Check password
    const isPasswordValid = await user.comparePassword(credentials.password);
    if (!isPasswordValid) {
      throw new AuthError('Invalid email or password');
    }

    // Generate token and set cookie
    const token = generateTokenAndSetCookie(
      user._id.toString(),
      user.email,
      res
    );

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    };
  }

  static async getCurrentUser(userId: string) {
    const user = await User.findById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    return {
      id: user._id,
      name: user.name,
      email: user.email,
    };
  }

  static async logout(res: Response) {
    clearAuthCookie(res);
    return { message: 'Logged out successfully' };
  }
}
