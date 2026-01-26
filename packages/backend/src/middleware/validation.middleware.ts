/**
 * Validation Middleware for input validation
 */

import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '@utils/error.utils';

/**
 * Middleware to validate request body against a schema
 * Can be used with libraries like Joi, Zod, or express-validator
 */
export function validateBody(schema: any) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        const message = error.details.map((d: any) => d.message).join(', ');
        throw new ValidationError(message);
      }

      req.body = value;
      next();
    } catch (err) {
      if (err instanceof ValidationError) {
        throw err;
      }
      throw new ValidationError('Invalid request body');
    }
  };
}

/**
 * Middleware to validate request query parameters
 */
export function validateQuery(schema: any) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { error, value } = schema.validate(req.query, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        const message = error.details.map((d: any) => d.message).join(', ');
        throw new ValidationError(message);
      }

      req.query = value;
      next();
    } catch (err) {
      if (err instanceof ValidationError) {
        throw err;
      }
      throw new ValidationError('Invalid query parameters');
    }
  };
}

/**
 * Middleware to validate route parameters
 */
export function validateParams(schema: any) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { error, value } = schema.validate(req.params, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        const message = error.details.map((d: any) => d.message).join(', ');
        throw new ValidationError(message);
      }

      req.params = value;
      next();
    } catch (err) {
      if (err instanceof ValidationError) {
        throw err;
      }
      throw new ValidationError('Invalid route parameters');
    }
  };
}
