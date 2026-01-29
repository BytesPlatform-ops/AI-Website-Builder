/**
 * Site Service
 * Business logic for website generation
 */

import { v4 as uuidv4 } from 'uuid';
import type {
  GenerateSiteRequest,
  GeneratedSiteData,
  LogoFile,
} from '../types/site.types';
import { aiContentService } from '@services/ai.service';
import { colorService } from '@services/color.service';
import { siteGeneratorService } from '@services/site-generator.service';
import { netlifyDeploymentService } from '@services/netlify-deployment.service';
import { vercelDeploymentService } from '@services/vercel-deployment.service';
import { siteRepository } from '@repositories/site.repository';
import { logger } from '@utils/logger.utils';
import { AppError } from '@utils/error.utils';

/**
 * Site generation service
 */
export class SiteService {
  /**
   * Generate a new website
   */
  async generateSite(
    data: GenerateSiteRequest,
    logoFile?: Express.Multer.File,
    sectionImages?: {
      hero?: Express.Multer.File;
      about?: Express.Multer.File;
      gallery?: Express.Multer.File[];
    },
  ): Promise<GeneratedSiteData> {
    const siteId = uuidv4();

    logger.info('Starting site generation workflow', {
      siteId,
      businessName: data.businessName,
      hasLogo: !!logoFile,
      servicesCount: data.services.length,
    });

    try {
      // ===== STEP 1: Extract colors from logo =====
      logger.info('Step 1: Color extraction', { siteId });
      let logo: LogoFile | undefined;
      let extractedColors:
        | { primary: string; secondary: string; accent: string }
        | undefined;

      if (logoFile) {
        logo = await this.processLogo(logoFile);

        try {
          const palette = await colorService.extractPalette(logo.path);
          extractedColors = {
            primary: palette.primary,
            secondary: palette.secondary,
            accent: palette.accent,
          };
          logger.debug('Colors extracted from logo', {
            siteId,
            colors: extractedColors,
          });
        } catch (colorError) {
          logger.warn('Color extraction failed, using defaults', {
            siteId,
            error: colorError instanceof Error ? colorError.message : 'Unknown error',
          });
          // Graceful fallback: continue without custom colors
        }
      }

      // ===== STEP 2: Enhance content with AI =====
      logger.info('Step 2: AI content enhancement', { siteId });
      let enhancedData = data;

      try {
        enhancedData = await this.enhanceContentWithAI(data);
        logger.debug('Content enhanced with AI', {
          siteId,
          taglineEnhanced: enhancedData.tagline !== data.tagline,
          aboutEnhanced: enhancedData.about !== data.about,
          servicesEnhanced: JSON.stringify(enhancedData.services) !== JSON.stringify(data.services),
        });
      } catch (aiError) {
        logger.warn('AI enhancement failed, using original content', {
          siteId,
          error: aiError instanceof Error ? aiError.message : 'Unknown error',
        });
        // Graceful fallback: continue with original content
        enhancedData = data;
      }

      // ===== STEP 3: Select template =====
      logger.info('Step 3: Template selection', { siteId });
      // Use user-provided template or auto-select based on service count
      const templateId = data.templateId || (await this.selectTemplate(enhancedData));
      logger.debug('Template selected', { 
        siteId, 
        templateId,
        source: data.templateId ? 'user-selected' : 'auto-selected'
      });

      // ===== STEP 4: Generate static website =====
      logger.info('Step 4: Generating static website', { siteId });

      // Prepare section image paths
      const userImagePaths: {
        hero?: string;
        about?: string;
        gallery?: string[];
      } = {};

      if (sectionImages?.hero) {
        userImagePaths.hero = sectionImages.hero.path;
        logger.debug('Using user-provided hero image', { path: userImagePaths.hero });
      }
      if (sectionImages?.about) {
        userImagePaths.about = sectionImages.about.path;
        logger.debug('Using user-provided about image', { path: userImagePaths.about });
      }
      if (sectionImages?.gallery && sectionImages.gallery.length > 0) {
        userImagePaths.gallery = sectionImages.gallery.map((f) => f.path);
        logger.debug('Using user-provided gallery images', { count: userImagePaths.gallery.length });
      }

      const generatedSite = await siteGeneratorService.generateSite({
        siteId,
        businessName: enhancedData.businessName,
        tagline: enhancedData.tagline,
        about: enhancedData.about,
        services: enhancedData.services,
        contactInfo: enhancedData.contactInfo,
        socialLinks: data.socialLinks,
        sectionVisibility: data.sectionVisibility,
        templateId,
        logoFilePath: logo?.path,
        userImagePaths: Object.keys(userImagePaths).length > 0 ? userImagePaths : undefined,
        colors: extractedColors
          ? {
              primary: extractedColors.primary,
              secondary: extractedColors.secondary,
              accent: extractedColors.accent,
            }
          : undefined,
      });

      logger.debug('Static website generated', {
        siteId,
        folderPath: generatedSite.folderPath,
        fileCount: generatedSite.files.length,
      });

      // ===== STEP 5: Create site record =====
      logger.info('Step 5: Creating site record', { siteId });
      const siteData: GeneratedSiteData = {
        siteId,
        businessName: enhancedData.businessName,
        tagline: enhancedData.tagline,
        about: enhancedData.about,
        services: enhancedData.services,
        contactInfo: enhancedData.contactInfo,
        logo,
        theme: extractedColors
          ? {
              primaryColor: extractedColors.primary,
              secondaryColor: extractedColors.secondary,
              accentColor: extractedColors.accent,
            }
          : undefined,
        status: 'ready',
        createdAt: new Date().toISOString(),
        templateId,
        folderPath: generatedSite.folderPath, // Add generated folder path
      };

      // ===== STEP 6: Save to database =====
      logger.info('Step 6: Saving site metadata to database', { siteId });
      await this.saveSiteToDatabase(siteData);

      logger.info('Site generation completed successfully', {
        siteId,
        templateId,
        folderPath: generatedSite.folderPath,
        status: siteData.status,
      });

      return siteData;
    } catch (error) {
      logger.error('Site generation workflow failed', error, { siteId });
      throw error;
    }
  }

  /**
   * Update an existing site and regenerate assets
   */
  async updateSite(
    siteId: string,
    data: GenerateSiteRequest,
    logoFile?: Express.Multer.File,
    sectionImages?: {
      hero?: Express.Multer.File;
      about?: Express.Multer.File;
      gallery?: Express.Multer.File[];
    },
    themeOverride?: {
      primaryColor?: string;
      secondaryColor?: string;
      accentColor?: string;
    },
  ): Promise<GeneratedSiteData> {
    logger.info('Starting site update workflow', {
      siteId,
      businessName: data.businessName,
      hasLogo: !!logoFile,
    });

    const existing = await siteRepository.getSiteById(siteId);

    let existingTheme: { primary?: string; secondary?: string; accent?: string } | undefined;
    if (existing.theme) {
      try {
        existingTheme = JSON.parse(existing.theme as string);
      } catch {
        existingTheme = undefined;
      }
    }

    let logo: LogoFile | undefined;
    let extractedColors:
      | { primary: string; secondary: string; accent: string }
      | undefined;

    if (logoFile) {
      logo = await this.processLogo(logoFile);

      try {
        const palette = await colorService.extractPalette(logo.path);
        extractedColors = {
          primary: palette.primary,
          secondary: palette.secondary,
          accent: palette.accent,
        };
      } catch (colorError) {
        logger.warn('Color extraction failed during update, using provided theme', {
          siteId,
          error: colorError instanceof Error ? colorError.message : 'Unknown error',
        });
      }
    }

    const mergedTheme = {
      primary: themeOverride?.primaryColor || existingTheme?.primary || extractedColors?.primary || '#3B82F6',
      secondary: themeOverride?.secondaryColor || existingTheme?.secondary || extractedColors?.secondary || '#10B981',
      accent: themeOverride?.accentColor || existingTheme?.accent || extractedColors?.accent || '#F59E0B',
    };

    // Prepare section image paths
    const userImagePaths: {
      hero?: string;
      about?: string;
      gallery?: string[];
    } = {};

    if (sectionImages?.hero) {
      userImagePaths.hero = sectionImages.hero.path;
    }
    if (sectionImages?.about) {
      userImagePaths.about = sectionImages.about.path;
    }
    if (sectionImages?.gallery && sectionImages.gallery.length > 0) {
      userImagePaths.gallery = sectionImages.gallery.map((f) => f.path);
    }

    const generatedSite = await siteGeneratorService.generateSite({
      siteId,
      businessName: data.businessName,
      tagline: data.tagline,
      about: data.about,
      services: data.services,
      contactInfo: data.contactInfo,
      socialLinks: data.socialLinks,
      sectionVisibility: data.sectionVisibility,
      templateId: data.templateId || existing.templateId,
      logoFilePath: logo?.path,
      userImagePaths: Object.keys(userImagePaths).length > 0 ? userImagePaths : undefined,
      colors: {
        primary: mergedTheme.primary,
        secondary: mergedTheme.secondary,
        accent: mergedTheme.accent,
      },
    });

    const themeToSave = {
      primaryColor: mergedTheme.primary,
      secondaryColor: mergedTheme.secondary,
      accentColor: mergedTheme.accent,
    };

    const siteData: GeneratedSiteData = {
      siteId,
      businessName: data.businessName,
      tagline: data.tagline,
      about: data.about,
      services: data.services,
      contactInfo: data.contactInfo,
      logo,
      theme: themeToSave,
      status: 'ready',
      createdAt: new Date().toISOString(),
      templateId: data.templateId || existing.templateId,
      folderPath: generatedSite.folderPath,
    };

    await siteRepository.updateSite(siteId, {
      businessName: siteData.businessName,
      tagline: siteData.tagline,
      about: siteData.about,
      services: siteData.services,
      contactInfo: siteData.contactInfo,
      templateId: siteData.templateId || existing.templateId,
      theme:
        siteData.theme &&
        siteData.theme.primaryColor &&
        siteData.theme.secondaryColor &&
        siteData.theme.accentColor
          ? {
              primary: siteData.theme.primaryColor,
              secondary: siteData.theme.secondaryColor,
              accent: siteData.theme.accentColor,
            }
          : undefined,
      folderPath: siteData.folderPath,
      status: siteData.status,
    });

    return siteData;
  }

  /**
   * Process uploaded logo file
   */
  private async processLogo(file: Express.Multer.File): Promise<LogoFile> {
    logger.info('Processing logo file', {
      filename: file.filename,
      size: file.size,
      mimeType: file.mimetype,
    });

    // TODO: Optimize image (resize, compress)
    // TODO: Upload to cloud storage (S3, Cloudinary)
    // TODO: Generate thumbnail

    const baseUrl = process.env.BASE_URL || 'http://localhost:5000';
    const logoUrl = `${baseUrl}/uploads/logos/${file.filename}`;

    return {
      filename: file.filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      path: file.path,
      url: logoUrl,
    };
  }

  /**
   * Enhance content with AI
   * Attempts to enhance tagline, about, and services
   * Falls back to original content if AI service unavailable
   */
  private async enhanceContentWithAI(
    data: GenerateSiteRequest,
  ): Promise<GenerateSiteRequest> {
    logger.debug('Enhancing content with AI', {
      businessName: data.businessName,
    });

    // If no API key, skip enhancement gracefully
    if (!process.env.OPENAI_API_KEY) {
      logger.warn('OPENAI_API_KEY not set; skipping AI enhancement');
      return data;
    }

    try {
      const enhanced = await aiContentService.enhanceContent({
        about: data.about,
        tagline: data.tagline,
        services: data.services,
      });

      return {
        ...data,
        tagline: enhanced.tagline,
        about: enhanced.about,
        services: enhanced.services,
      };
    } catch (error) {
      logger.warn('AI content enhancement failed, using original content', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      // Return original data if enhancement fails
      return data;
    }
  }

  /**
   * Select appropriate template based on business characteristics
   * - 1-2 services: minimal-portfolio (clean, focused)
   * - 3-5 services: modern-business (service cards, grid layout)
   * - 6+ services: startup-bold (feature cards, energetic)
   */
  private async selectTemplate(data: GenerateSiteRequest): Promise<string> {
    logger.debug('Selecting template', {
      servicesCount: data.services.length,
      businessName: data.businessName,
    });

    const serviceCount = data.services.length;

    // Template selection logic
    if (serviceCount <= 2) {
      return 'minimal-portfolio';
    } else if (serviceCount <= 5) {
      return 'modern-business';
    } else {
      return 'startup-bold';
    }
  }

  /**
   * Save site metadata to database
   */
  private async saveSiteToDatabase(siteData: GeneratedSiteData): Promise<void> {
    logger.debug('Saving site metadata to database', {
      siteId: siteData.siteId,
      templateId: siteData.templateId,
      folderPath: siteData.folderPath,
    });

    await siteRepository.createSite({
      id: siteData.siteId,  // Use the same ID that's returned to frontend
      businessName: siteData.businessName,
      tagline: siteData.tagline,
      about: siteData.about,
      services: siteData.services,
      contactInfo: siteData.contactInfo,
      templateId: siteData.templateId || 'modern-business',
      theme:
        siteData.theme &&
        siteData.theme.primaryColor &&
        siteData.theme.secondaryColor &&
        siteData.theme.accentColor
          ? {
              primary: siteData.theme.primaryColor,
              secondary: siteData.theme.secondaryColor,
              accent: siteData.theme.accentColor,
            }
          : undefined,
      folderPath: siteData.folderPath,
      status: siteData.status,
    });

    logger.info('Site metadata saved to database', {
      siteId: siteData.siteId,
    });
  }

  /**
   * Deploy site to hosting provider
   */
  async deploySite(
    siteId: string,
    provider: 'netlify' | 'vercel' | 'github-pages',
  ): Promise<string> {
    logger.info('Deploying site', { siteId, provider });

    try {
      const site = await siteRepository.getSiteById(siteId);

      if (!site) {
        throw new AppError(404, `Site with ID ${siteId} not found`);
      }

      if (!site.folderPath) {
        throw new AppError(400, 'Site has not been generated yet. Please generate the site first.');
      }

      await siteRepository.updateSite(siteId, { status: 'deploying' });

      try {
        let deploymentUrl: string;

        if (provider === 'netlify') {
          logger.debug('Starting Netlify deployment', { siteId, folderPath: site.folderPath });
          const deployed = await netlifyDeploymentService.deploySite(
            site.folderPath,
            siteId,
          );
          deploymentUrl = deployed.url;
          logger.info('Netlify deployment successful', { siteId, deploymentUrl });
        } else if (provider === 'vercel') {
          logger.debug('Starting Vercel deployment', { siteId, folderPath: site.folderPath });
          const deployed = await vercelDeploymentService.deploySite(
            site.folderPath,
            siteId,
          );
          deploymentUrl = deployed.url;
          logger.info('Vercel deployment successful', { siteId, deploymentUrl });
        } else {
          throw new AppError(400, `Unsupported deployment provider: ${provider}`);
        }

        await siteRepository.updateSite(siteId, {
          deploymentUrl,
          status: 'deployed',
        });

        logger.info('Site deployment completed', { siteId, provider, deploymentUrl });
        return deploymentUrl;
      } catch (deployError) {
        const errorMessage = deployError instanceof Error ? deployError.message : 'Unknown deployment error';
        logger.error('Deployment service error', {
          siteId,
          provider,
          error: errorMessage,
        });
        await siteRepository.updateSite(siteId, { status: 'failed' });
        throw deployError;
      }
    } catch (error) {
      logger.error('Site deployment workflow failed', error, { siteId, provider });
      throw error;
    }
  }
}

// Export singleton instance
export const siteService = new SiteService();
