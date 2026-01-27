/**
 * Preview Routes
 * Serves generated HTML files for preview in iframe
 */

import { Router, Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';

import { siteRepository } from '@repositories/site.repository';
import { logger } from '@utils/logger.utils';
import { AppError } from '@utils/error.utils';

const router = Router();

/**
 * GET /preview/:siteId
 * Serve the generated HTML file for a site
 */
router.get('/:siteId', async (req: Request, res: Response): Promise<void> => {
  const { siteId } = req.params;

  try {
    logger.debug('Preview request', { siteId });

    // Get site from database
    const site = await siteRepository.getSiteById(siteId);

    if (!site.folderPath) {
      throw new AppError(400, 'Site has not been generated yet');
    }

    // Construct path to index.html
    const htmlPath = path.join(site.folderPath, 'index.html');

    // Check if file exists
    try {
      await fs.access(htmlPath);
    } catch {
      throw new AppError(404, 'Generated HTML file not found');
    }

    // Read and serve HTML file
    const htmlContent = await fs.readFile(htmlPath, 'utf-8');

    // Set appropriate headers for HTML
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    // Allow iframe embedding
    res.setHeader('X-Frame-Options', 'ALLOWALL');
    // Cache for 1 hour
    res.setHeader('Cache-Control', 'public, max-age=3600');

    res.send(htmlContent);

    logger.debug('Preview served successfully', {
      siteId,
      size: htmlContent.length,
    });
  } catch (error) {
    logger.error('Preview request failed', error, { siteId });

    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to load preview',
      });
    }
  }
});

export default router;
