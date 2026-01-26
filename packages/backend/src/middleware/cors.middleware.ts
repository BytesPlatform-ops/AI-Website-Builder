/**
 * CORS Middleware Configuration
 */

import cors, { CorsOptions } from 'cors';
import config from '@/config';

/**
 * CORS configuration options
 */
export const corsOptions: CorsOptions = {
  origin: config.cors.origin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['X-Total-Count', 'X-Request-ID'],
  maxAge: 86400, // 24 hours
};

/**
 * Create and export CORS middleware
 */
export const corsMiddleware = cors(corsOptions);

/**
 * Preflight request handler for OPTIONS method
 */
export function preflightHandler(req: any, res: any) {
  res.header('Access-Control-Allow-Origin', corsOptions.origin);
  res.header('Access-Control-Allow-Credentials', 'true');
  const methods = Array.isArray(corsOptions.methods) ? corsOptions.methods.join(', ') : corsOptions.methods;
  const headers = Array.isArray(corsOptions.allowedHeaders) ? corsOptions.allowedHeaders.join(', ') : corsOptions.allowedHeaders;
  res.header('Access-Control-Allow-Methods', methods);
  res.header('Access-Control-Allow-Headers', headers);
  res.sendStatus(200);
}
