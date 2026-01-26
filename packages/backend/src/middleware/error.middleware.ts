/**
 * Centralized Error Handling Middleware
 */

import { Request, Response, NextFunction } from 'express';
import {
  AppError,
  ErrorResponse,
  getErrorCode,
  isOperationalError,
} from '@utils/error.utils';
import { logger } from '@utils/logger.utils';

/**
 * Main error handler middleware
 * Should be registered LAST in the Express app
 */
export function errorMiddleware(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const requestId = req.id || 'unknown';

  // Log error details
  logger.logErrorDetails(error, requestId, req.method, req.path);

  // Handle operational errors (expected errors)
  if (isOperationalError(error)) {
    const errorResponse: ErrorResponse = {
      success: false,
      error: {
        code: getErrorCode(error.statusCode),
        message: error.message,
      },
      requestId,
      timestamp: new Date().toISOString(),
    };

    res.status(error.statusCode).json(errorResponse);
    return;
  }

  // Handle unknown errors (programming errors, etc.)
  const unknownError: ErrorResponse = {
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message:
        process.env.NODE_ENV === 'production'
          ? 'An unexpected error occurred'
          : error instanceof Error
            ? error.message
            : 'Unknown error',
    },
    requestId,
    timestamp: new Date().toISOString(),
  };

  res.status(500).json(unknownError);
}

/**
 * Async error handler wrapper for Express routes
 * Catches errors from async route handlers
 */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>,
) {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * 404 handler - should be registered before error handler
 */
export function notFoundMiddleware(req: Request, res: Response): void {
  const error = new AppError(404, `Route not found: ${req.originalUrl}`);
  throw error;
}
