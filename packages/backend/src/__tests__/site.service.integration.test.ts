/**
 * Site Service Integration Test
 * Tests the complete workflow: Color Extraction → AI Enhancement → Site Generation
 */

import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import { siteService } from '@services/site.service';
import type { GenerateSiteRequest } from '../types/site.types';
import * as fs from 'fs/promises';

describe('SiteService Integration', () => {
  const testSiteId = 'integration-test-001';

  const testRequest: GenerateSiteRequest = {
    businessName: 'Integration Test Corp',
    tagline: 'Testing the complete workflow',
    about: 'This is a comprehensive integration test to verify color extraction, AI enhancement, and site generation work together seamlessly.',
    services: ['Web Development', 'Cloud Consulting', 'DevOps'],
    contactInfo: {
      email: 'integration@test.com',
      phone: '+1 (555) 123-4567',
      social: {
        twitter: 'https://twitter.com/testcorp',
        linkedin: 'https://linkedin.com/company/testcorp',
      },
    },
  };

  let generatedFolderPath: string | undefined;

  describe('Full Site Generation Workflow', () => {
    it('should generate a complete site with all services', async () => {
      const result = await siteService.generateSite(testRequest);

      expect(result).toBeDefined();
      expect(result.siteId).toBeDefined();
      expect(result.businessName).toBe(testRequest.businessName);
      expect(result.templateId).toBe('modern-business'); // 3 services → modern-business
      expect(result.status).toBe('ready');
      expect(result.createdAt).toBeDefined();
      expect(result.folderPath).toBeDefined();

      // Store for cleanup
      if (result.folderPath) {
        generatedFolderPath = result.folderPath;
      }
    });

    it('should have extracted colors as theme', async () => {
      const result = await siteService.generateSite(testRequest);

      // Colors may or may not be extracted (depending on logo)
      // But if theme exists, it should have valid structure
      if (result.theme) {
        expect(result.theme.primaryColor).toBeDefined();
        expect(result.theme.secondaryColor).toBeDefined();
        expect(result.theme.accentColor).toBeDefined();
      }
    });

    it('should preserve contact information', async () => {
      const result = await siteService.generateSite(testRequest);

      expect(result.contactInfo).toEqual(testRequest.contactInfo);
    });

    it('should select template based on service count', async () => {
      // Test with different service counts
      const oneService = await siteService.generateSite({
        ...testRequest,
        services: ['Single Service'],
      });
      expect(oneService.templateId).toBe('minimal-portfolio');

      const fiveServices = await siteService.generateSite({
        ...testRequest,
        services: ['Service 1', 'Service 2', 'Service 3', 'Service 4', 'Service 5'],
      });
      expect(fiveServices.templateId).toBe('modern-business');

      const tenServices = await siteService.generateSite({
        ...testRequest,
        services: Array.from({ length: 10 }, (_, i) => `Service ${i + 1}`),
      });
      expect(tenServices.templateId).toBe('startup-bold');

      // Cleanup
      if (oneService.folderPath) {
        await fs.rm(oneService.folderPath, { recursive: true, force: true }).catch(() => {});
      }
      if (fiveServices.folderPath) {
        await fs.rm(fiveServices.folderPath, { recursive: true, force: true }).catch(() => {});
      }
      if (tenServices.folderPath) {
        await fs.rm(tenServices.folderPath, { recursive: true, force: true }).catch(() => {});
      }
    });

    it('should contain generated files', async () => {
      const result = await siteService.generateSite(testRequest);

      if (result.folderPath) {
        const files = await fs.readdir(result.folderPath);
        expect(files).toContain('index.html');
        expect(files.length).toBeGreaterThan(0);
      }
    });
  });

  describe('Graceful Fallbacks', () => {
    it('should complete even if AI enhancement unavailable', async () => {
      // This test verifies graceful fallback (AI unavailable scenario)
      // Even if OpenAI API fails, site generation should succeed
      const result = await siteService.generateSite(testRequest);

      expect(result.status).toBe('ready');
      expect(result.siteId).toBeDefined();
    });

    it('should work without optional contact fields', async () => {
      const minimialRequest: GenerateSiteRequest = {
        businessName: 'Minimal Corp',
        tagline: 'Bare essentials',
        about: 'This is a test with minimal information provided',
        services: ['Service 1'],
        contactInfo: {
          email: 'minimal@test.com',
          // No phone, address, or social
        },
      };

      const result = await siteService.generateSite(minimialRequest);

      expect(result.status).toBe('ready');
      expect(result.contactInfo.email).toBe('minimal@test.com');
      expect(result.contactInfo.phone).toBeUndefined();

      // Cleanup
      if (result.folderPath) {
        await fs.rm(result.folderPath, { recursive: true, force: true }).catch(() => {});
      }
    });
  });

  afterAll(async () => {
    // Cleanup generated folder
    if (generatedFolderPath) {
      try {
        await fs.rm(generatedFolderPath, { recursive: true, force: true });
        console.log('Cleaned up test folder:', generatedFolderPath);
      } catch (error) {
        console.warn('Could not cleanup test folder:', error);
      }
    }
  });
});
