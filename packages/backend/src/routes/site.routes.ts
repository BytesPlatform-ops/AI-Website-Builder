/**
 * Site Routes
 * API routes for website generation and management
 */

import { Router } from 'express';
import { asyncHandler } from '@middleware/error.middleware';
import { siteUploadFields, handleUploadError } from '@middleware/upload.middleware';
import * as siteController from '@controllers/site.controller';

const router = Router();

/**
 * POST /api/site/generate
 * Generate a new website
 *
 * Body (multipart/form-data):
 * - businessName: string (required)
 * - tagline: string (required)
 * - about: string (required)
 * - services: string[] (required, JSON array)
 * - contactInfo: object (required, JSON object with email, phone, etc.)
 * - socialLinks: object (optional, JSON object with social media URLs)
 * - logo: file (optional, image file)
 * - heroImage: file (optional, image for hero section)
 * - aboutImage: file (optional, image for about section)
 * - galleryImage0-5: files (optional, up to 6 gallery images)
 *
 * Response:
 * {
 *   success: true,
 *   message: "Website generated successfully",
 *   data: { siteId, businessName, ... }
 * }
 */
router.post(
  '/generate',
  siteUploadFields,
  handleUploadError,
  asyncHandler(siteController.generateSite),
);

/**
 * PATCH /api/site/:id
 * Update site content and regenerate assets
 */
router.patch(
  '/:id',
  siteUploadFields,
  handleUploadError,
  asyncHandler(siteController.updateSite),
);

/**
 * GET /api/site
 * List all sites for authenticated user
 */
router.get('/', asyncHandler(siteController.listSites));

/**
 * GET /api/site/:id
 * Get site details by ID
 */
router.get('/:id', asyncHandler(siteController.getSiteById));

/**
 * DELETE /api/site/:id
 * Delete a site
 */
router.delete('/:id', asyncHandler(siteController.deleteSite));

/**
 * POST /api/site/:id/deploy
 * Deploy site to hosting provider
 *
 * Body:
 * - provider: 'netlify' | 'vercel' | 'github-pages'
 * - customDomain: string (optional)
 */
router.post('/:id/deploy', asyncHandler(siteController.deploySite));

export default router;
