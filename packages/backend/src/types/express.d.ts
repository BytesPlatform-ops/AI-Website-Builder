/**
 * Express Type Definitions
 * Extend Express Request/Response with custom properties
 */

import { Request, Response } from 'express';
import { SuccessResponse, ErrorResponse } from '@utils/error.utils';

/**
 * Custom Request type with additional properties
 */
export interface CustomRequest extends Request {
  id: string; // Request ID for tracing
  startTime: number; // Request start time
  userId?: string; // Authenticated user ID
  user?: {
    id: string;
    email: string;
    role: string;
  };
  ipAddress: string; // Client IP address
}

/**
 * Custom Response type with helper methods
 */
export interface CustomResponse extends Response {
  success<T = any>(data: T, statusCode?: number): void;
  error(message: string, statusCode?: number, details?: any): void;
}

/**
 * Standard API Response format
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
  requestId?: string;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  success: true;
  data: T[];
  pagination: PaginationMeta;
  timestamp: string;
}

/**
 * Controller method signature
 */
export type ControllerMethod = (req: Request, res: Response) => Promise<void> | void;

/**
 * Service method return type
 */
export interface ServiceResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}
