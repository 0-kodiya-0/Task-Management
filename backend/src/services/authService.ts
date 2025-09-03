import jwt from 'jsonwebtoken';
import { User } from '../models/User.ts';
import { getJwtSecret } from '../config/env.config.ts';
import { AuthError, NotFoundError } from '../utils/responseHandlers.ts';

/**
 * Generate JWT token
 */
export const generateToken = (userId: string, email: string): string => {
  return jwt.sign({ userId, email }, getJwtSecret(), { expiresIn: '7d' });
};

export class AuthService {
  static async register(userData: {
    name: string;
    email: string;
    password: string;
  }) {
    // Check if user already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new AuthError('User already exists with this email');
    }

    // Create user
    const user = new User(userData);
    await user.save();

    // Generate token
    const token = generateToken(user._id.toString(), user.email);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    };
  }

  static async login(credentials: { email: string; password: string }) {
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

    // Generate token
    const token = generateToken(user._id.toString(), user.email);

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
}
