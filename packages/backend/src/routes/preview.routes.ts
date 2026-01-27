/**
 * Preview Routes
 * Serves generated HTML files for preview in iframe
 */

import { Router, Request, Response } from 'express';
import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import mime from 'mime-types';

import { siteRepository } from '@repositories/site.repository';
import { logger } from '@utils/logger.utils';
import { AppError } from '@utils/error.utils';

const router = Router();

/**
 * Helper function to serve index.html for a site
 */
async function serveIndexHtml(siteId: string, res: Response): Promise<void> {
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
}

/**
 * GET /preview/:siteId/
 * Serve the generated HTML file for a site (with trailing slash)
 * This MUST come before the wildcard route
 */
router.get('/:siteId/', async (req: Request, res: Response): Promise<void> => {
  const { siteId } = req.params;

  try {
    await serveIndexHtml(siteId, res);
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

/**
 * GET /preview/:siteId/:assetPath+
 * Serve static assets (images, css, js) from generated site folder
 * Uses + instead of * to require at least one character after the slash
 */
router.get('/:siteId/:assetPath(*)', async (req: Request, res: Response): Promise<void> => {
  const { siteId, assetPath } = req.params;

  // If assetPath is empty, serve index.html
  if (!assetPath || assetPath === '') {
    try {
      await serveIndexHtml(siteId, res);
      return;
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
      return;
    }
  }

  try {
    logger.debug('Asset request', { siteId, assetPath });

    // Get site from database
    const site = await siteRepository.getSiteById(siteId);

    if (!site.folderPath) {
      throw new AppError(400, 'Site has not been generated yet');
    }

    // Construct path to the asset
    const fullPath = path.join(site.folderPath, assetPath);

    // Security: Ensure the path is within the site folder (prevent path traversal)
    const resolvedPath = path.resolve(fullPath);
    const resolvedFolder = path.resolve(site.folderPath);
    if (!resolvedPath.startsWith(resolvedFolder)) {
      throw new AppError(403, 'Access denied');
    }

    // Check if file exists
    try {
      await fs.access(resolvedPath);
    } catch {
      throw new AppError(404, `Asset not found: ${assetPath}`);
    }

    // Get file stats
    const stats = await fs.stat(resolvedPath);
    if (stats.isDirectory()) {
      // If it's a directory and has index.html, serve that
      const indexPath = path.join(resolvedPath, 'index.html');
      try {
        await fs.access(indexPath);
        const htmlContent = await fs.readFile(indexPath, 'utf-8');
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(htmlContent);
        return;
      } catch {
        throw new AppError(400, 'Cannot serve directory');
      }
    }

    // Determine content type
    const contentType = mime.lookup(resolvedPath) || 'application/octet-stream';

    // Set headers
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', stats.size);
    res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 1 day
    res.setHeader('X-Content-Type-Options', 'nosniff');

    // Stream the file
    const stream = fsSync.createReadStream(resolvedPath);
    stream.pipe(res);

    logger.debug('Asset served successfully', { siteId, assetPath, contentType });
  } catch (error) {
    logger.error('Asset request failed', error, { siteId, assetPath });

    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to load asset',
      });
    }
  }
});

/**
 * GET /preview/:siteId
 * Redirect to trailing slash for correct relative path resolution
 */
router.get('/:siteId', async (req: Request, res: Response): Promise<void> => {
  const { siteId } = req.params;
  res.redirect(301, `/preview/${siteId}/`);
});

export default router;
