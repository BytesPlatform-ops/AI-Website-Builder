/**
 * Logging Middleware for request/response tracking
 */

import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '@utils/logger.utils';

/**
 * Extend Express Request with custom properties
 */
declare global {
  namespace Express {
    interface Request {
      id: string;
      startTime: number;
    }
  }
}

/**
 * Middleware to add request ID and track execution time
 */
export function loggingMiddleware(req: Request, res: Response, next: NextFunction): void {
  // Generate unique request ID
  req.id = uuidv4();
  req.startTime = Date.now();

  // Log incoming request
  logger.logRequest(req.method, req.path, req.id);

  // Capture response
  const originalSend = res.send;
  res.send = function (data: any) {
    const duration = Date.now() - req.startTime;

    // Log response
    logger.logResponse(req.method, req.path, res.statusCode, duration, req.id);

    // Call original send
    return originalSend.call(this, data);
  };

  next();
}

/**
 * Middleware to add request ID to response headers (for debugging)
 */
export function requestIdHeaderMiddleware(req: Request, res: Response, next: NextFunction): void {
  res.setHeader('X-Request-ID', req.id);
  next();
}
