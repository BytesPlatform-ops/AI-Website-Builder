/**
 * Central API Routes Configuration
 * All /api/* routes are registered here
 */

import { Router } from 'express';

const router = Router();

/**
 * Route Organization Structure:
 *
 * /api
 * ├── /auth              - Authentication & authorization
 * ├── /sites             - Site management (CRUD, deployment)
 * ├── /sites/:id/pages   - Page management
 * ├── /ai                - AI services (content, code generation)
 * ├── /uploads           - File uploads & asset management
 * └── /deployments       - Deployment history & management
 */

// TODO: Import and register route modules as they are created
// Example:
// import authRoutes from './auth.routes';
// import siteRoutes from './site.routes';
// import pageRoutes from './page.routes';
// import aiRoutes from './ai.routes';
// import uploadRoutes from './upload.routes';
// import deploymentRoutes from './deployment.routes';

// Register routes
// router.use('/auth', authRoutes);
// router.use('/sites', siteRoutes);
// router.use('/pages', pageRoutes);
// router.use('/ai', aiRoutes);
// router.use('/uploads', uploadRoutes);
// router.use('/deployments', deploymentRoutes);

/**
 * Example placeholder routes (remove when real routes are implemented)
 */
router.get('/status', (req, res) => {
  res.json({
    success: true,
    data: {
      message: 'API is running and ready for modular routes',
      timestamp: new Date().toISOString(),
    },
    timestamp: new Date().toISOString(),
  });
});

export default router;
