/**
 * Central API Routes Configuration
 * All /api/* routes are registered here
 */

import { Router } from 'express';
import siteRoutes from './site.routes';
import variationRoutes from './variation.routes';

const router = Router();

/**
 * Route Organization Structure:
 *
 * /api
 * ├── /auth              - Authentication & authorization
 * ├── /site              - Site generation & management ✅
 * ├── /site/:id/pages    - Page management
 * ├── /variations        - Site variations & section regeneration ✅
 * ├── /ai                - AI services (content, code generation)
 * ├── /uploads           - File uploads & asset management
 * └── /deployments       - Deployment history & management
 */

// Register routes
router.use('/site', siteRoutes);
router.use('/variations', variationRoutes);

// TODO: Import and register additional route modules as they are created
// import authRoutes from './auth.routes';
// import pageRoutes from './page.routes';
// import aiRoutes from './ai.routes';
// import uploadRoutes from './upload.routes';
// import deploymentRoutes from './deployment.routes';

// router.use('/auth', authRoutes);
// router.use('/pages', pageRoutes);
// router.use('/ai', aiRoutes);
// router.use('/uploads', uploadRoutes);
// router.use('/deployments', deploymentRoutes);

/**
 * API status endpoint
 */
router.get('/status', (req, res) => {
  res.json({
    success: true,
    data: {
      message: 'API is running',
      version: '1.0.0',
      endpoints: {
        site: '/api/site',
        siteGenerate: 'POST /api/site/generate',
      },
      timestamp: new Date().toISOString(),
    },
    timestamp: new Date().toISOString(),
  });
});

export default router;
