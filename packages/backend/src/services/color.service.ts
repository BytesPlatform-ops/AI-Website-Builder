import fs from 'fs/promises';
import path from 'path';
import { Vibrant } from 'node-vibrant/node';

import { AppError, NotFoundError, ValidationError } from '@utils/error.utils';
import { logger } from '@utils/logger.utils';

export interface ExtractedColors {
  primary: string;
  secondary: string;
  accent: string;
}

class ColorService {
  private readonly allowedExtensions = new Set([
    '.jpg',
    '.jpeg',
    '.png',
    '.webp',
    '.gif',
    '.svg',
  ]);

  private readonly fallback: ExtractedColors = {
    primary: '#3B82F6', // blue
    secondary: '#10B981', // green
    accent: '#F59E0B', // amber
  };

  /**
   * Extract primary, secondary, and accent colors from an image.
   */
  async extractPalette(filePath: string): Promise<ExtractedColors> {
    if (!filePath) {
      throw new ValidationError('Logo file path is required for color extraction');
    }

    await this.ensureFileExists(filePath);
    this.validateExtension(filePath);

    logger.debug('Extracting color palette from logo', { filePath });

    try {
      const palette = await new Vibrant(filePath).getPalette();

      const primary = this.normalizeHex(palette?.Vibrant?.hex)
        || this.normalizeHex(palette?.DarkVibrant?.hex);

      const secondary = this.normalizeHex(palette?.Muted?.hex)
        || this.normalizeHex(palette?.DarkMuted?.hex)
        || this.normalizeHex(palette?.LightVibrant?.hex);

      const accent = this.normalizeHex(palette?.LightVibrant?.hex)
        || this.normalizeHex(palette?.Vibrant?.hex)
        || this.normalizeHex(palette?.DarkVibrant?.hex);

      const result: ExtractedColors = {
        primary: primary || this.fallback.primary,
        secondary: secondary || this.fallback.secondary,
        accent: accent || this.fallback.accent,
      };

      logger.info('Extracted color palette', { ...result });
      return result;
    } catch (error) {
      logger.error('Color extraction failed', error, { filePath });
      throw new AppError(500, 'Failed to extract colors from logo');
    }
  }

  /**
   * Ensure the file exists and is a file.
   */
  private async ensureFileExists(filePath: string): Promise<void> {
    try {
      const stats = await fs.stat(filePath);
      if (!stats.isFile()) {
        throw new ValidationError('Provided logo path is not a file');
      }
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        throw new NotFoundError('Logo file not found at provided path');
      }
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError(500, 'Unable to access logo file');
    }
  }

  /**
   * Validate file extension.
   */
  private validateExtension(filePath: string): void {
    const ext = path.extname(filePath).toLowerCase();
    if (!this.allowedExtensions.has(ext)) {
      throw new ValidationError(
        'Invalid file type for color extraction. Allowed: JPEG, PNG, WEBP, GIF, SVG',
      );
    }
  }

  /**
   * Normalize hex string to #RRGGBB.
   */
  private normalizeHex(hex?: string | null): string | undefined {
    if (!hex) return undefined;
    const clean = hex.trim().replace('#', '');
    const isValid = /^[0-9a-fA-F]{6}$/.test(clean);
    return isValid ? `#${clean.toUpperCase()}` : undefined;
  }
}

export const colorService = new ColorService();
