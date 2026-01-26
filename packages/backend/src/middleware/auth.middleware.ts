/**
 * Authentication Middleware (Placeholder)
 * To be implemented with JWT verification
 */

import { Request, Response, NextFunction } from 'express';
import { AuthenticationError } from '@utils/error.utils';
import { extractBearerToken, verifyToken } from '@utils/jwt.utils';

/**
 * Extend Express Request with user info
 */
declare global {
  namespace Express {
    interface Request {
      userId?: string;
      user?: {
        id: string;
        email: string;
        role: string;
      };
    }
  }
}

/**
 * Middleware to verify JWT token
 */
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  try {
    const token = extractBearerToken(req.headers.authorization);

    if (!token) {
      throw new AuthenticationError('No token provided');
    }

    const payload = verifyToken(token);

    if (!payload) {
      throw new AuthenticationError('Invalid or expired token');
    }

    req.userId = payload.userId;
    req.user = {
      id: payload.userId,
      email: payload.email,
      role: payload.role,
    };

    next();
  } catch (error) {
    if (error instanceof AuthenticationError) {
      throw error;
    }
    throw new AuthenticationError('Token verification failed');
  }
}

/**
 * Middleware to check user role
 */
export function roleMiddleware(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new AuthenticationError(`Role ${req.user.role} is not allowed`);
    }

    next();
  };
}
