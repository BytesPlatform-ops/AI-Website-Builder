/**
 * Variation Routes - Phase 1b
 * API routes for generating site variations and regenerating sections
 */

import { Router } from 'express';
import { asyncHandler } from '@middleware/error.middleware';
import * as variationController from '@controllers/variation.controller';

const router = Router();

/**
 * POST /api/variations/generate
 * Generate 3 variation options for a new website
 *
 * Body:
 * {
 *   businessName: string (required)
 *   businessDescription: string (required)
 *   industry: string (required)
 *   services: string[] (required)
 *   preferredVoice?: 'professional' | 'friendly' | 'bold' | 'luxury' | 'casual'
 * }
 *
 * Response:
 * {
 *   success: true,
 *   data: {
 *     businessName: string
 *     industry: string
 *     variants: [
 *       {
 *         id: string
 *         voice: string
 *         headline: string
 *         subheadline: string
 *         description: string
 *         colorScheme: { primary, secondary, accent, background, text }
 *         content: GeneratedContent
 *         preview: { heroImage, features }
 *       }
 *     ]
 *     metadata: { generatedAt, generationTime }
 *   }
 * }
 */
router.post(
  '/generate',
  asyncHandler(variationController.generateVariations),
);

/**
 * POST /api/variations/:siteId/regenerate-section
 * Regenerate a specific section of an existing site
 *
 * Body:
 * {
 *   section: 'hero' | 'about' | 'services' | 'testimonials' | 'cta' | 'faq'
 *   voice: 'professional' | 'friendly' | 'bold' | 'luxury' | 'casual'
 *   variationIndex?: 0 | 1 | 2 (for content variation)
 * }
 *
 * Response:
 * {
 *   success: true,
 *   data: {
 *     section: string
 *     content: Record<string, unknown>
 *     html: string
 *     css: string
 *     js: string
 *     preview: string
 *   }
 * }
 */
router.post(
  '/:siteId/regenerate-section',
  asyncHandler(variationController.regenerateSection),
);

/**
 * GET /api/variations/voices
 * Get all available brand voices
 *
 * Response:
 * {
 *   success: true,
 *   data: [
 *     {
 *       id: 'professional'
 *       name: 'Professional'
 *       description: '...'
 *     },
 *     ...
 *   ]
 * }
 */
router.get('/voices', asyncHandler(variationController.getAvailableVoices));

export default router;
