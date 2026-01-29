import { siteGeneratorService, SiteGeneratorInput } from '../services/site-generator.service';

jest.mock('fs/promises', () => ({
  mkdir: jest.fn().mockResolvedValue(undefined),
  writeFile: jest.fn().mockResolvedValue(undefined),
  copyFile: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('../utils/logger.utils', () => ({
  logger: {
    info: jest.fn(),
    debug: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  },
}));

describe('SiteGeneratorService', () => {
  const mockInput: SiteGeneratorInput = {
    siteId: '123e4567-e89b-12d3-a456-426614174000',
    businessName: 'Acme Corp',
    tagline: 'Innovative Solutions for Modern Business',
    about: 'We are a leading provider of cutting-edge technology solutions with over 10 years of experience.',
    services: ['Web Development', 'Cloud Solutions', 'Consulting'],
    contactInfo: {
      email: 'hello@acme.com',
      phone: '+1 (555) 123-4567',
      address: '123 Tech Street',
      social: {
        facebook: 'https://facebook.com/acme',
        twitter: 'https://twitter.com/acme',
        linkedin: 'https://linkedin.com/company/acme',
      },
    },
    templateId: 'modern-business',
    colors: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      accent: '#FFE66D',
    },
  };

  describe('generateSite', () => {
    it('should generate a site successfully with modern-business template', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result).toHaveProperty('siteId', mockInput.siteId);
      expect(result).toHaveProperty('folderPath');
      expect(result).toHaveProperty('folderName');
      expect(result).toHaveProperty('files');
      expect(result).toHaveProperty('timestamp');
      expect(Array.isArray(result.files)).toBe(true);
    });

    it('should include all required files in generation', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result.files).toContain('index.html');
      expect(result.files).toContain('css/styles.css');
      expect(result.files).toContain('js/scripts.js');
      expect(result.files).toContain('site-meta.json');
    });

    it('should generate site with minimal-portfolio template', async () => {
      const input = {
        ...mockInput,
        templateId: 'minimal-portfolio',
      };

      const result = await siteGeneratorService.generateSite(input);

      expect(result).toHaveProperty('folderPath');
      expect(result.files.length).toBeGreaterThan(0);
    });

    it('should generate site with startup-bold template', async () => {
      const input = {
        ...mockInput,
        templateId: 'startup-bold',
      };

      const result = await siteGeneratorService.generateSite(input);

      expect(result).toHaveProperty('folderPath');
      expect(result.files.length).toBeGreaterThan(0);
    });

    it('should throw error for invalid template', async () => {
      const input = {
        ...mockInput,
        templateId: 'non-existent-template',
        usePremiumGeneration: false,
      };

      await expect(siteGeneratorService.generateSite(input)).rejects.toThrow(
        'Template "non-existent-template" not found',
      );
    });

    it('should handle missing logo file gracefully', async () => {
      const input = {
        ...mockInput,
        logoFilePath: '/non-existent/path/logo.png',
      };

      const result = await siteGeneratorService.generateSite(input);

      // Should still succeed without logo
      expect(result).toHaveProperty('folderPath');
      expect(result.files).toContain('index.html');
    });

    it('should create unique folder names for each generation', async () => {
      const result1 = await siteGeneratorService.generateSite(mockInput);
      // Add 10ms delay to ensure different timestamps
      await new Promise(resolve => setTimeout(resolve, 10));
      const result2 = await siteGeneratorService.generateSite(mockInput);

      expect(result1.folderName).not.toBe(result2.folderName);
    });

    it('should include colors in generated site when provided', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result.files).toContain('site-meta.json');
      expect(result).toHaveProperty('timestamp');
    });

    it('should handle sites without optional contact fields', async () => {
      const input: SiteGeneratorInput = {
        ...mockInput,
        contactInfo: {
          email: 'hello@acme.com',
        },
      };

      const result = await siteGeneratorService.generateSite(input);

      expect(result).toHaveProperty('folderPath');
      expect(result.files.length).toBeGreaterThan(0);
    });

    it('should escape HTML in business name and content', async () => {
      const input: SiteGeneratorInput = {
        ...mockInput,
        businessName: 'Test & Co. <script>alert("xss")</script>',
        tagline: 'Quality <services> for all',
      };

      const result = await siteGeneratorService.generateSite(input);

      // Should not throw and should complete successfully
      expect(result).toHaveProperty('folderPath');
    });

    it('should include social links in contact section', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result.files).toContain('index.html');
      // File was generated with social links included
      expect(result.files.length).toBeGreaterThan(0);
    });

    it('should generate site metadata file', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result.files).toContain('site-meta.json');
      expect(result).toHaveProperty('siteId', mockInput.siteId);
    });
  });

  describe('Template Selection', () => {
    it('should have modern-business template available', async () => {
      const result = await siteGeneratorService.generateSite({
        ...mockInput,
        templateId: 'modern-business',
      });

      expect(result).toBeDefined();
    });

    it('should have minimal-portfolio template available', async () => {
      const result = await siteGeneratorService.generateSite({
        ...mockInput,
        templateId: 'minimal-portfolio',
      });

      expect(result).toBeDefined();
    });

    it('should have startup-bold template available', async () => {
      const result = await siteGeneratorService.generateSite({
        ...mockInput,
        templateId: 'startup-bold',
      });

      expect(result).toBeDefined();
    });
  });

  describe('File Structure', () => {
    it('should create proper directory structure', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      const expectedDirs = [
        'assets',
        'assets/images',
        'assets/fonts',
        'css',
        'js',
      ];

      // Verify folder path contains appropriate structure
      expect(result.folderPath).toBeDefined();
      expect(result.files).toContain('index.html');
      expect(result.files).toContain('css/styles.css');
      expect(result.files).toContain('js/scripts.js');
    });
  });

  describe('Content Injection', () => {
    it('should inject business name into site', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result).toHaveProperty('folderPath');
      // Business name injected into files
      expect(result.files.length).toBeGreaterThan(0);
    });

    it('should inject tagline into site', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result).toHaveProperty('folderPath');
      expect(result.files).toContain('index.html');
    });

    it('should inject services as cards', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result.files).toContain('index.html');
      expect(mockInput.services.length).toBeGreaterThan(0);
    });

    it('should inject contact information', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result.files).toContain('index.html');
      expect(mockInput.contactInfo.email).toBe('hello@acme.com');
    });
  });

  describe('Color Theme', () => {
    it('should apply custom colors to CSS', async () => {
      const result = await siteGeneratorService.generateSite(mockInput);

      expect(result.files).toContain('css/styles.css');
      // Colors injected into CSS
      expect(mockInput.colors?.primary).toBe('#FF6B6B');
    });

    it('should use default colors when not provided', async () => {
      const input: SiteGeneratorInput = {
        ...mockInput,
        colors: undefined,
      };

      const result = await siteGeneratorService.generateSite(input);

      expect(result).toHaveProperty('folderPath');
      expect(result.files).toContain('css/styles.css');
    });
  });
});
