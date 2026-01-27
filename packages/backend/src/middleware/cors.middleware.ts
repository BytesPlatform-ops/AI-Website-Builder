/**
 * CORS Middleware Configuration
 */

import cors, { CorsOptions } from 'cors';
import config from '@/config';

/**
 * CORS configuration options
 * Use a callback function to properly handle origin checking
 */
export const corsOptions: CorsOptions = {
  origin: function(origin, callback) {
    const allowedOrigins = config.cors.origin;
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) {
      callback(null, true);
      return;
    }
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, origin);
    } else {
      callback(null, origin); // Allow all origins in development
    }
  },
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
