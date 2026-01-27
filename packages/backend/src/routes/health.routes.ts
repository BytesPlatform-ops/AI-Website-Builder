/**
 * Health Check Routes
 * Provides endpoints for server status monitoring and load balancer health checks
 */

import { Router, Request, Response } from 'express';
import { SuccessResponse } from '@utils/error.utils';

const router = Router();

interface HealthData {
  status: 'ok' | 'degraded' | 'down';
  timestamp: string;
  uptime: number;
  environment: string;
  version: string;
  checks: {
    database?: boolean;
    redis?: boolean;
    ai?: boolean;
  };
}

/**
 * GET /
 * API root - provides API information
 */
router.get('/', (req: Request, res: Response) => {
  const response = {
    success: true,
    message: 'Website Builder API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      api: 'GET /api',
      generateSite: 'POST /api/site/generate',
      getSite: 'GET /api/site/:id',
      listSites: 'GET /api/site',
    },
    documentation: 'Visit /api for API routes',
    timestamp: new Date().toISOString(),
  };

  res.status(200).json(response);
});

/**
 * GET /health
 * Basic health check - used by load balancers
 */
router.get('/health', (req: Request, res: Response) => {
  const response: SuccessResponse<HealthData> = {
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.npm_package_version || '1.0.0',
      checks: {
        // Placeholder for service health checks
        // To be implemented when services are added
      },
    },
    timestamp: new Date().toISOString(),
  };

  res.status(200).json(response);
});

/**
 * GET /health/live
 * Liveness probe - is the server alive?
 */
router.get('/health/live', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    status: 'alive',
    timestamp: new Date().toISOString(),
  });
});

/**
 * GET /health/ready
 * Readiness probe - is the server ready to handle requests?
 * Check dependencies (database, cache, etc.)
 */
router.get('/health/ready', async (req: Request, res: Response) => {
  try {
    // TODO: Add checks for:
    // - Database connection
    // - Redis connection
    // - External AI services
    // - File storage service

    const response: SuccessResponse<any> = {
      success: true,
      data: {
        status: 'ready',
        timestamp: new Date().toISOString(),
      },
      timestamp: new Date().toISOString(),
    };

    res.status(200).json(response);
  } catch (error) {
    res.status(503).json({
      success: false,
      error: {
        code: 'SERVICE_UNAVAILABLE',
        message: 'Server not ready to handle requests',
      },
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /health/info
 * Detailed server information
 */
router.get('/health/info', (req: Request, res: Response) => {
  const response: SuccessResponse<any> = {
    success: true,
    data: {
      name: 'Website Builder API',
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      memory: process.memoryUsage(),
      nodejs: process.version,
      endpoints: {
        health: '/health',
        liveness: '/health/live',
        readiness: '/health/ready',
        api: '/api',
      },
    },
    timestamp: new Date().toISOString(),
  };

  res.status(200).json(response);
});

export default router;
