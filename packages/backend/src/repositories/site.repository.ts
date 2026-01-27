/**
 * Site Repository
 * Database operations for Site entities using Prisma
 */

import { Prisma } from '@prisma/client';

import { prisma } from '@lib/prisma';
import { AppError } from '@utils/error.utils';
import { logger } from '@utils/logger.utils';
import type { ContactInfo } from '../types/site.types';

export type CreateSiteData = {
  id?: string;  // Optional custom ID - if provided, use it as the site ID
  businessName: string;
  tagline?: string;
  about?: string;
  services?: string[];
  contactInfo?: ContactInfo;
  templateId: string;
  theme?: {
    primary: string;
    secondary: string;
    accent: string;
  };
  folderPath?: string;
  deploymentUrl?: string;
  status?: string;
};

export type UpdateSiteData = Partial<CreateSiteData>;

class SiteRepository {
  /**
   * Create a new site record
   */
  async createSite(data: CreateSiteData) {
    try {
      logger.debug('Creating site record', {
        businessName: data.businessName,
        templateId: data.templateId,
      });

      const site = await prisma.site.create({
        data: {
          ...(data.id && { id: data.id }),  // Use custom ID if provided
          businessName: data.businessName,
          tagline: data.tagline,
          about: data.about,
          services: JSON.stringify(data.services),
          contactInfo: JSON.stringify(data.contactInfo),
          templateId: data.templateId,
          theme: data.theme ? JSON.stringify(data.theme) : null,
          folderPath: data.folderPath,
          deploymentUrl: data.deploymentUrl,
          status: data.status || 'generated',
        },
      });

      logger.info('Site record created', { siteId: site.id });
      return site;
    } catch (error) {
      logger.error('Failed to create site record', { error });
      throw new AppError(500, 'Failed to save site to database');
    }
  }

  /**
   * Get site by ID
   */
  async getSiteById(id: string) {
    try {
      const site = await prisma.site.findUnique({
        where: { id },
      });

      if (!site) {
        throw new AppError(404, `Site with ID ${id} not found`);
      }

      return site;
    } catch (error) {
      if (error instanceof AppError) throw error;
      logger.error('Failed to get site by ID', { id, error });
      throw new AppError(500, 'Failed to retrieve site');
    }
  }

  /**
   * List all sites with pagination
   */
  async listSites(options?: { skip?: number; take?: number }) {
    try {
      const { skip = 0, take = 50 } = options || {};

      const [sites, total] = await Promise.all([
        prisma.site.findMany({
          skip,
          take,
          orderBy: { createdAt: 'desc' },
        }),
        prisma.site.count(),
      ]);

      return {
        sites,
        total,
        skip,
        take,
      };
    } catch (error) {
      logger.error('Failed to list sites', { error });
      throw new AppError(500, 'Failed to retrieve sites');
    }
  }

  /**
   * Update site by ID
   */
  async updateSite(id: string, data: UpdateSiteData) {
    try {
      logger.debug('Updating site record', { siteId: id });

      const site = await prisma.site.update({
        where: { id },
        data: {
          businessName: data.businessName,
          tagline: data.tagline,
          about: data.about,
          services: data.services ? JSON.stringify(data.services) : undefined,
          contactInfo: data.contactInfo ? JSON.stringify(data.contactInfo) : undefined,
          templateId: data.templateId,
          theme: data.theme ? JSON.stringify(data.theme) : undefined,
          folderPath: data.folderPath,
          deploymentUrl: data.deploymentUrl,
          status: data.status,
        },
      });

      logger.info('Site record updated', { siteId: site.id });
      return site;
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new AppError(404, `Site with ID ${id} not found`);
      }
      logger.error('Failed to update site', { id, error });
      throw new AppError(500, 'Failed to update site');
    }
  }

  /**
   * Delete site by ID
   */
  async deleteSite(id: string) {
    try {
      await prisma.site.delete({
        where: { id },
      });

      logger.info('Site record deleted', { siteId: id });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new AppError(404, `Site with ID ${id} not found`);
      }
      logger.error('Failed to delete site', { id, error });
      throw new AppError(500, 'Failed to delete site');
    }
  }
}

export const siteRepository = new SiteRepository();
