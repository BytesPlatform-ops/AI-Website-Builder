/**
 * Variation Controller - Phase 1b
 * Handles variation generation and section regeneration
 */

import { Request, Response } from 'express';
import { variationGenerationService, VariationGenerationInput } from '@services/variation-generation.service';
import { sectionRegenerationService, SectionRegenerationInput, SectionType } from '@services/section-regeneration.service';
import { getVoiceDescription, getAvailableVoices as getAvailableVoicesList } from '../prompts/industry-prompts';
import { prisma } from '@lib/prisma';
import { logger } from '@utils/logger.utils';

/**
 * Generate 3 variation options for a website
 * POST /api/variations/generate
 */
export async function generateVariations(req: Request, res: Response): Promise<void> {
  try {
    const { businessName, businessDescription, industry, services, preferredVoice } =
      req.body;

    // Validation
    if (!businessName || !businessDescription || !industry || !services) {
      res.status(400).json({
        success: false,
        message: 'Missing required fields: businessName, businessDescription, industry, services',
      });
      return;
    }

    if (!Array.isArray(services) || services.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Services must be a non-empty array',
      });
      return;
    }

    const input: VariationGenerationInput = {
      businessName,
      businessDescription,
      industry,
      services,
      preferredVoice,
      includeAIVariations: true,
    };

    logger.info('Generating variations', { businessName, industry });

    const variations = await variationGenerationService.generateVariations(input);

    res.status(200).json({
      success: true,
      message: 'Variations generated successfully',
      data: variations,
    });
  } catch (error) {
    logger.error('Failed to generate variations', { error });
    res.status(500).json({
      success: false,
      message: 'Failed to generate variations',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

/**
 * Regenerate a specific section of a site
 * POST /api/variations/:siteId/regenerate-section
 */
export async function regenerateSection(req: Request, res: Response): Promise<void> {
  try {
    const { siteId } = req.params;
    const { section, voice, variationIndex } = req.body;

    // Validation
    if (!section || !voice) {
      res.status(400).json({
        success: false,
        message: 'Missing required fields: section, voice',
      });
      return;
    }

    const validSections: SectionType[] = ['hero', 'about', 'services', 'testimonials', 'cta', 'faq'];
    if (!validSections.includes(section)) {
      res.status(400).json({
        success: false,
        message: `Invalid section. Must be one of: ${validSections.join(', ')}`,
      });
      return;
    }

    // Get the site to retrieve business information
    const site = await prisma.site.findUnique({
      where: { id: siteId },
    });

    if (!site) {
      res.status(404).json({
        success: false,
        message: 'Site not found',
      });
      return;
    }

    // Parse services if it's a JSON string
    const services = site.services ? JSON.parse(site.services as string) : [];
    
    const input: SectionRegenerationInput = {
      businessName: site.businessName,
      businessDescription: site.about || '',
      industry: 'professional-services', // Default industry for now
      section: section as SectionType,
      voice,
      variationIndex,
    };

    logger.info('Regenerating section', {
      siteId,
      section,
      voice,
      businessName: site.businessName,
    });

    const regenerated = await sectionRegenerationService.regenerateSection(input);

    res.status(200).json({
      success: true,
      message: 'Section regenerated successfully',
      data: regenerated,
    });
  } catch (error) {
    logger.error('Failed to regenerate section', { error });
    res.status(500).json({
      success: false,
      message: 'Failed to regenerate section',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

/**
 * Get all available brand voices
 * GET /api/variations/voices
 */
export async function getAvailableVoices(req: Request, res: Response): Promise<void> {
  try {
    const voices = getAvailableVoicesList();

    const voiceDetails = voices.map(voice => ({
      id: voice,
      name: voice.charAt(0).toUpperCase() + voice.slice(1),
      description: getVoiceDescription(voice),
    }));

    res.status(200).json({
      success: true,
      message: 'Available voices retrieved successfully',
      data: voiceDetails,
    });
  } catch (error) {
    logger.error('Failed to get available voices', { error });
    res.status(500).json({
      success: false,
      message: 'Failed to get available voices',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
