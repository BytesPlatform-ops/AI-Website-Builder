/**
 * Site Controller
 * HTTP request handlers for site generation
 */

import { Request, Response } from 'express';
import { siteService } from '@services/site.service';
import { siteRepository } from '@repositories/site.repository';
import { validateGenerateSiteRequest } from '@utils/site.validation';
import type { GenerateSiteResponse } from '../types/site.types';
import { logger } from '@utils/logger.utils';
import { ValidationError } from '@utils/error.utils';

/**
 * POST /api/site/generate
 * Generate a new website with business information
 */
export async function generateSite(req: Request, res: Response): Promise<void> {
  try {
    // Handle files from multer fields
    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
    
    logger.info('Site generation request received', {
      requestId: req.id,
      hasLogo: !!(files?.logo),
      hasHeroImage: !!(files?.heroImage),
      hasAboutImage: !!(files?.aboutImage),
    });

    // Validate request body
    const validatedData = validateGenerateSiteRequest(req.body);

    // Get uploaded logo file (optional)
    const logoFile = files?.logo?.[0];

    if (logoFile) {
      logger.debug('Logo file uploaded', {
        filename: logoFile.filename,
        size: logoFile.size,
        mimeType: logoFile.mimetype,
      });
    }

    // Collect section images
    const sectionImages: {
      hero?: Express.Multer.File;
      about?: Express.Multer.File;
      gallery?: Express.Multer.File[];
    } = {};

    if (files?.heroImage?.[0]) {
      sectionImages.hero = files.heroImage[0];
      logger.debug('Hero image uploaded', { filename: sectionImages.hero.filename });
    }

    if (files?.aboutImage?.[0]) {
      sectionImages.about = files.aboutImage[0];
      logger.debug('About image uploaded', { filename: sectionImages.about.filename });
    }

    // Collect gallery images
    const galleryImages: Express.Multer.File[] = [];
    for (let i = 0; i < 6; i++) {
      const galleryFile = files?.[`galleryImage${i}`]?.[0];
      if (galleryFile) {
        galleryImages.push(galleryFile);
      }
    }
    if (galleryImages.length > 0) {
      sectionImages.gallery = galleryImages;
      logger.debug('Gallery images uploaded', { count: galleryImages.length });
    }

    // Generate site with section images
    const siteData = await siteService.generateSite(
      validatedData,
      logoFile,
      Object.keys(sectionImages).length > 0 ? sectionImages : undefined
    );

    // Prepare response
    const response: GenerateSiteResponse = {
      success: true,
      message: 'Website generated successfully',
      data: siteData,
    };

    logger.info('Site generation successful', {
      requestId: req.id,
      siteId: siteData.siteId,
    });

    res.status(201).json(response);
  } catch (error) {
    logger.error('Site generation failed', error, {
      requestId: req.id,
    });

    throw error;
  }
}

/**
 * GET /api/site/:id
 * Get site details by ID
 */
export async function getSiteById(req: Request, res: Response): Promise<void> {
  const { id } = req.params;

  logger.info('Get site request', { siteId: id, requestId: req.id });

  const site = await siteRepository.getSiteById(id);

  res.json({
    success: true,
    message: 'Site retrieved successfully',
    data: site,
  });
}

/**
 * GET /api/site
 * List all sites with pagination
 */
export async function listSites(req: Request, res: Response): Promise<void> {
  logger.info('List sites request', { requestId: req.id });

  const skip = parseInt(req.query.skip as string) || 0;
  const take = parseInt(req.query.take as string) || 50;

  const result = await siteRepository.listSites({ skip, take });

  res.json({
    success: true,
    message: 'Sites retrieved successfully',
    data: result,
  });
}

/**
 * DELETE /api/site/:id
 * Delete a site (placeholder)
 */
export async function deleteSite(req: Request, res: Response): Promise<void> {
  const { id } = req.params;

  logger.info('Delete site request', { siteId: id, requestId: req.id });

  // TODO: Implement delete from database
  // TODO: Delete associated files (logo, assets)
  // TODO: Remove from hosting provider

  res.json({
    success: true,
    message: 'Site deleted successfully',
    data: {
      siteId: id,
      deleted: true,
    },
  });
}

/**
 * POST /api/site/:id/deploy
 * Deploy site to hosting provider (placeholder)
 */
export async function deploySite(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const { provider = 'netlify' } = req.body;

  logger.info('Deploy site request', {
    siteId: id,
    provider,
    requestId: req.id,
  });

  // TODO: Implement deployment
  const deploymentUrl = await siteService.deploySite(id, provider);

  res.json({
    success: true,
    message: 'Site deployment initiated',
    data: {
      siteId: id,
      provider,
      deploymentUrl,
      status: 'deploying',
    },
  });
}
