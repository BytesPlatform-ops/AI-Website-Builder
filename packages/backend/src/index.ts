/**
 * Express Server Bootstrap
 * Production-ready server with middleware, error handling, and modular routes
 */

import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';

import config from './config';
import { logger } from './utils/logger.utils';
import {
  errorMiddleware,
  notFoundMiddleware,
  asyncHandler,
} from './middleware/error.middleware';
import {
  loggingMiddleware,
  requestIdHeaderMiddleware,
} from './middleware/logging.middleware';
import { corsMiddleware } from './middleware/cors.middleware';

// Route imports
import healthRoutes from './routes/health.routes';
import previewRoutes from './routes/preview.routes';
import apiRoutes from './routes';

// ============================================================================
// Application Setup
// ============================================================================

const app = express();

// ============================================================================
// Security Middleware
// ============================================================================

// Helmet for HTTP security headers
app.use(
  helmet({
    contentSecurityPolicy: false, // Configure based on your needs
    crossOriginEmbedderPolicy: false,
  }),
);

// CORS middleware
app.use(corsMiddleware);

// ============================================================================
// Request Parsing & Body Middleware
// ============================================================================

// JSON parser with size limit
app.use(express.json({ limit: '10mb' }));

// URL-encoded parser
app.use(
  express.urlencoded({
    limit: '10mb',
    extended: true,
  }),
);

// ============================================================================
// Request Tracking Middleware
// ============================================================================

// Add request ID and logging
app.use(loggingMiddleware);
app.use(requestIdHeaderMiddleware);

// ============================================================================
// Health Check Routes (No auth required)
// ============================================================================

app.use('/', healthRoutes);

// ============================================================================
// Preview Routes (No auth required - for iframe embedding)
// ============================================================================

/**
 * Preview routes at /preview
 * Serves generated HTML files for iframe preview
 */
app.use('/preview', previewRoutes);

// ============================================================================
// API Routes (Modular route organization)
// ============================================================================

/**
 * Main API routes at /api
 * Structure:
 * - /api/auth
 * - /api/sites
 * - /api/pages
 * - /api/ai
 * - /api/uploads
 * - /api/deployments
 */
app.use('/api', apiRoutes);

// ============================================================================
// 404 Handler (before error middleware)
// ============================================================================

app.use((req: Request, res: Response, next: NextFunction) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  (error as any).statusCode = 404;
  next(error);
});

// ============================================================================
// Error Handling Middleware (MUST be last)
// ============================================================================

app.use(errorMiddleware);

// ============================================================================
// Server Startup
// ============================================================================

const PORT = config.port;
const HOST = '0.0.0.0';

function startServer() {
  const server = app.listen(PORT, HOST, () => {
    logger.info(`🚀 Server started successfully`, {
      port: PORT,
      host: HOST,
      environment: config.env,
      nodeVersion: process.version,
    });

    logger.info(`📡 API available at http://localhost:${PORT}/api`, {
      routes: [
        'GET  /health',
        'GET  /health/live',
        'GET  /health/ready',
        'GET  /health/info',
        'POST /api/auth/login',
        'POST /api/sites',
      ],
    });
  });

  // Graceful shutdown
  const gracefulShutdown = () => {
    logger.info('⏸️  Shutting down gracefully...');

    server.close(() => {
      logger.info('✓ Server closed');
      process.exit(0);
    });

    // Force exit after 10 seconds
    setTimeout(() => {
      logger.error('Force closing server after timeout');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', gracefulShutdown);
  process.on('SIGINT', gracefulShutdown);

  // Handle uncaught exceptions
  process.on('uncaughtException', (error: Error) => {
    logger.error('💥 Uncaught Exception:', error);
    process.exit(1);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (reason: any) => {
    logger.error('💥 Unhandled Rejection:', reason);
    process.exit(1);
  });
}

// Start the server
startServer();

export default app;
