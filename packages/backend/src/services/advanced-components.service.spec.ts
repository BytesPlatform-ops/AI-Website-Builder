import {
  AdvancedComponentService,
  ComponentGenerationInput,
  GeneratedComponent
} from './advanced-components.service';

describe('AdvancedComponentService - Week 1 Tests', () => {
  let service: AdvancedComponentService;

  beforeEach(() => {
    service = new AdvancedComponentService();
    service.clearCache();
  });

  afterEach(() => {
    service.clearCache();
  });

  // ============ HERO COMPONENT TESTS ============

  describe('Hero Component Generation', () => {
    it('should generate parallax hero component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      expect(component).toBeDefined();
      expect(component.type).toBe('hero');
      expect(component.variant).toBe('parallax');
      expect(component.html).toContain('hero-parallax');
      expect(component.css).toContain('hero-parallax');
      expect(component.js).toContain('gsap');
      expect(component.metadata.voice).toBe('professional');
      expect(component.metadata.industry).toBe('Tech');
    });

    it('should generate gradient mesh hero component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'hero',
        variant: 'gradientMesh'
      });

      expect(component.type).toBe('hero');
      expect(component.html).toContain('gradient-blob');
      expect(component.css).toContain('@keyframes blob');
    });

    it('should generate video background hero', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'videoBackground'
      });

      expect(component.html).toContain('video');
      expect(component.html).toContain('muted');
      expect(component.html).toContain('autoplay');
    });

    it('should generate split screen hero', async () => {
      const component = await service.generateComponent({
        industry: 'Professional',
        voice: 'professional',
        componentType: 'hero',
        variant: 'splitScreen'
      });

      expect(component.html).toContain('hero-split-content');
      expect(component.html).toContain('hero-split-image');
      expect(component.css).toContain('grid-template-columns');
    });

    it('should generate animated text hero', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'hero',
        variant: 'animatedText'
      });

      expect(component.html).toContain('word');
      expect(component.js).toContain('staggerFrom');
    });

    it('should generate carousel hero', async () => {
      const component = await service.generateComponent({
        industry: 'E-commerce',
        voice: 'friendly',
        componentType: 'hero',
        variant: 'carousel'
      });

      expect(component.html).toContain('carousel-slide');
      expect(component.html).toContain('carousel-prev');
      expect(component.html).toContain('carousel-next');
    });

    it('should generate minimal hero', async () => {
      const component = await service.generateComponent({
        industry: 'Professional',
        voice: 'professional',
        componentType: 'hero',
        variant: 'minimal'
      });

      expect(component.html).toContain('hero-minimal');
      expect(component.css).toContain('text-align: center');
    });

    it('should generate asymmetric hero', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'hero',
        variant: 'asymmetric'
      });

      expect(component.html).toContain('hero-shape');
      expect(component.css).toContain('border-radius');
    });

    it('should generate floating cards hero', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'floatingCards'
      });

      expect(component.html).toContain('card');
      expect(component.css).toContain('@keyframes float');
    });

    it('should use default variant if none specified', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero'
      });

      expect(component.variant).toBe('parallax');
    });
  });

  describe('Hero Variants', () => {
    it('should return all hero variants', () => {
      const variants = service.getAllVariants('hero');

      expect(variants.length).toBe(10);
      expect(variants).toContain('parallax');
      expect(variants).toContain('gradientMesh');
      expect(variants).toContain('videoBackground');
      expect(variants).toContain('splitScreen');
      expect(variants).toContain('animatedText');
      expect(variants).toContain('carousel');
      expect(variants).toContain('minimal');
      expect(variants).toContain('asymmetric');
      expect(variants).toContain('floatingCards');
      expect(variants).toContain('featured');
    });

    it('should throw error for invalid hero variant', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: 'hero',
          variant: 'nonexistent'
        })
      ).rejects.toThrow();
    });
  });

  // ============ COMPONENT GENERATION TESTS ============

  describe('Component Generation', () => {
    it('should generate valid HTML structure', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      expect(component.html).toBeTruthy();
      expect(component.html).toMatch(/<section|<div|<article/);
    });

    it('should generate valid CSS', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      expect(component.css).toBeTruthy();
      expect(component.css).toContain('{');
      expect(component.css).toContain('}');
      expect(component.css).toMatch(/\./); // CSS classes
    });

    it('should generate valid JavaScript', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      expect(component.js).toBeTruthy();
      expect(component.js).toContain('gsap');
    });

    it('should include responsive design in CSS', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      expect(component.css).toContain('@media');
    });

    it('should have unique component IDs', async () => {
      const component1 = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      service.clearCache(); // Clear cache to avoid returning same instance

      const component2 = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      expect(component1.id).not.toBe(component2.id);
    });
  });

  // ============ METADATA TESTS ============

  describe('Component Metadata', () => {
    it('should generate correct metadata', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      expect(component.metadata).toBeDefined();
      expect(component.metadata.industry).toBe('Tech');
      expect(component.metadata.voice).toBe('professional');
      expect(component.metadata.colorScheme).toBeDefined();
      expect(component.metadata.fonts).toBeDefined();
      expect(component.metadata.fonts.length).toBeGreaterThan(0);
    });

    it('should map voice to correct color scheme', async () => {
      const voices: Array<'professional' | 'friendly' | 'bold' | 'luxury' | 'casual'> = [
        'professional',
        'friendly',
        'bold',
        'luxury',
        'casual'
      ];

      for (const voice of voices) {
        const component = await service.generateComponent({
          industry: 'Tech',
          voice,
          componentType: 'hero'
        });

        expect(component.metadata.colorScheme).toBeTruthy();
      }
    });

    it('should return fonts for industry', async () => {
      const industries = ['Tech', 'Creative', 'Health', 'Professional'];

      for (const industry of industries) {
        const component = await service.generateComponent({
          industry,
          voice: 'professional',
          componentType: 'hero'
        });

        expect(component.metadata.fonts).toBeDefined();
        expect(Array.isArray(component.metadata.fonts)).toBe(true);
      }
    });

    it('should get component metadata correctly', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      const metadata = service.getComponentMetadata(component);

      expect(metadata.size).toBeGreaterThan(0);
      expect(metadata.dependencies).toBeDefined();
      expect(metadata.animations).toBeDefined();
      expect(metadata.responsive).toBe(true);
    });

    it('should detect GSAP dependency', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      const metadata = service.getComponentMetadata(component);

      expect(metadata.dependencies).toContain('gsap');
    });
  });

  // ============ CACHING TESTS ============

  describe('Component Caching', () => {
    it('should cache components', async () => {
      const input: ComponentGenerationInput = {
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      };

      const component1 = await service.generateComponent(input);
      const component2 = await service.generateComponent(input);

      expect(component1.id).toBe(component2.id);
    });

    it('should have same cache size for same input', async () => {
      const input: ComponentGenerationInput = {
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      };

      await service.generateComponent(input);
      const cacheSize1 = service.getCacheSize();

      await service.generateComponent(input);
      const cacheSize2 = service.getCacheSize();

      expect(cacheSize1).toBe(cacheSize2);
      expect(cacheSize1).toBe(1);
    });

    it('should increase cache size for different inputs', async () => {
      await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      const size1 = service.getCacheSize();

      await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'gradientMesh'
      });

      const size2 = service.getCacheSize();

      expect(size2).toBeGreaterThan(size1);
      expect(size2).toBe(2);
    });

    it('should clear cache', async () => {
      await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      expect(service.getCacheSize()).toBe(1);

      service.clearCache();

      expect(service.getCacheSize()).toBe(0);
    });
  });

  // ============ ERROR HANDLING TESTS ============

  describe('Error Handling', () => {
    it('should throw error for missing industry', async () => {
      await expect(
        service.generateComponent({
          industry: '',
          voice: 'professional',
          componentType: 'hero'
        })
      ).rejects.toThrow();
    });

    it('should throw error for missing voice', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: '' as any,
          componentType: 'hero'
        })
      ).rejects.toThrow();
    });

    it('should throw error for missing component type', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: '' as any
        })
      ).rejects.toThrow();
    });

    it('should throw error for invalid component type', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: 'invalidType' as any
        })
      ).rejects.toThrow();
    });
  });

  // ============ MULTI-COMPONENT TESTS ============

  describe('Generate All Components', () => {
    it('should generate all component types', async () => {
      const components = await service.generateAllComponents('Tech', 'professional');

      expect(components.length).toBeGreaterThan(0);
      expect(components.some((c) => c.type === 'hero')).toBe(true);
    });

    it('should handle component type failures gracefully', async () => {
      const components = await service.generateAllComponents('Tech', 'professional');

      expect(Array.isArray(components)).toBe(true);
    });
  });

  // ============ SEARCH TESTS ============

  describe('Component Search', () => {
    it('should search components by keyword', () => {
      const results = service.searchComponents('hero', 'gradient');

      expect(results).toContain('gradientMesh');
    });

    it('should search case-insensitive', () => {
      const results = service.searchComponents('hero', 'PARALLAX');

      expect(results).toContain('parallax');
    });

    it('should return empty array for no matches', () => {
      const results = service.searchComponents('hero', 'nonexistent');

      expect(results).toEqual([]);
    });
  });

  // ============ PERFORMANCE TESTS ============

  describe('Performance', () => {
    it('should generate component in less than 100ms', async () => {
      const start = Date.now();

      await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      });

      const duration = Date.now() - start;

      expect(duration).toBeLessThan(100);
    });

    it('should retrieve cached component instantly', async () => {
      const input: ComponentGenerationInput = {
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero',
        variant: 'parallax'
      };

      await service.generateComponent(input);

      const start = Date.now();

      await service.generateComponent(input);

      const duration = Date.now() - start;

      expect(duration).toBeLessThan(10);
    });
  });

  // ============ SERVICE COMPONENT TESTS ============

  describe('Service Component Generation', () => {
    it('should generate pricing service component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'service',
        variant: 'pricing'
      });

      expect(component).toBeDefined();
      expect(component.type).toBe('service');
      expect(component.variant).toBe('pricing');
      expect(component.html).toContain('pricing');
      expect(component.css).toBeTruthy();
      expect(component.js).toContain('gsap');
    });

    it('should generate icons service component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'service',
        variant: 'icons'
      });

      expect(component.html).toContain('service-icon');
    });

    it('should generate steps service component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'friendly',
        componentType: 'service',
        variant: 'steps'
      });

      expect(component.html).toContain('step');
    });

    it('should generate grid service component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'service',
        variant: 'grid'
      });

      expect(component.css).toContain('grid');
    });

    it('should generate timeline service component', async () => {
      const component = await service.generateComponent({
        industry: 'Professional',
        voice: 'professional',
        componentType: 'service',
        variant: 'timeline'
      });

      expect(component.html).toContain('timeline');
    });

    it('should return all 9 service variants', () => {
      const variants = service.getAllVariants('service');

      expect(variants.length).toBe(9);
      expect(variants).toContain('pricing');
      expect(variants).toContain('icons');
      expect(variants).toContain('steps');
      expect(variants).toContain('grid');
      expect(variants).toContain('timeline');
      expect(variants).toContain('split');
      expect(variants).toContain('comparison');
      expect(variants).toContain('slider');
      expect(variants).toContain('reveal');
    });

    it('should throw error for invalid service variant', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: 'service',
          variant: 'nonexistent'
        })
      ).rejects.toThrow();
    });
  });

  // ============ ABOUT COMPONENT TESTS ============

  describe('About Component Generation', () => {
    it('should generate team-grid about component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'about',
        variant: 'team-grid'
      });

      expect(component).toBeDefined();
      expect(component.type).toBe('about');
      expect(component.variant).toBe('team-grid');
      expect(component.html).toContain('team');
    });

    it('should generate timeline about component', async () => {
      const component = await service.generateComponent({
        industry: 'Professional',
        voice: 'professional',
        componentType: 'about',
        variant: 'timeline'
      });

      expect(component.html).toContain('timeline');
    });

    it('should generate values about component', async () => {
      const component = await service.generateComponent({
        industry: 'Health',
        voice: 'friendly',
        componentType: 'about',
        variant: 'values'
      });

      expect(component.html).toContain('value');
    });

    it('should generate story about component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'about',
        variant: 'story'
      });

      expect(component.html).toContain('story');
    });

    it('should generate stats about component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'about',
        variant: 'stats'
      });

      expect(component.html).toContain('stat');
    });

    it('should return all 10 about variants', () => {
      const variants = service.getAllVariants('about');

      expect(variants.length).toBe(10);
      expect(variants).toContain('team-grid');
      expect(variants).toContain('timeline');
      expect(variants).toContain('values');
      expect(variants).toContain('story');
      expect(variants).toContain('carousel');
      expect(variants).toContain('stats');
      expect(variants).toContain('awards');
      expect(variants).toContain('culture');
      expect(variants).toContain('mission');
      expect(variants).toContain('bios');
    });

    it('should throw error for invalid about variant', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: 'about',
          variant: 'nonexistent'
        })
      ).rejects.toThrow();
    });
  });

  // ============ TESTIMONIAL COMPONENT TESTS ============

  describe('Testimonial Component Generation', () => {
    it('should generate cards testimonial component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'testimonial',
        variant: 'cards'
      });

      expect(component).toBeDefined();
      expect(component.type).toBe('testimonial');
      expect(component.variant).toBe('cards');
      expect(component.html).toContain('testimonial');
    });

    it('should generate carousel testimonial component', async () => {
      const component = await service.generateComponent({
        industry: 'E-commerce',
        voice: 'friendly',
        componentType: 'testimonial',
        variant: 'carousel'
      });

      expect(component.html).toContain('carousel');
    });

    it('should generate quotes testimonial component', async () => {
      const component = await service.generateComponent({
        industry: 'Professional',
        voice: 'luxury',
        componentType: 'testimonial',
        variant: 'quotes'
      });

      expect(component.html).toContain('quote');
    });

    it('should generate video testimonial component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'testimonial',
        variant: 'video'
      });

      expect(component.html).toContain('video');
    });

    it('should generate grid testimonial component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'casual',
        componentType: 'testimonial',
        variant: 'grid'
      });

      expect(component.css).toContain('grid');
    });

    it('should return all 8 testimonial variants', () => {
      const variants = service.getAllVariants('testimonial');

      expect(variants.length).toBe(8);
      expect(variants).toContain('cards');
      expect(variants).toContain('carousel');
      expect(variants).toContain('quotes');
      expect(variants).toContain('video');
      expect(variants).toContain('grid');
      expect(variants).toContain('slider');
      expect(variants).toContain('featured');
      expect(variants).toContain('wall');
    });

    it('should throw error for invalid testimonial variant', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: 'testimonial',
          variant: 'nonexistent'
        })
      ).rejects.toThrow();
    });
  });

  // ============ CTA COMPONENT TESTS ============

  describe('CTA Component Generation', () => {
    it('should generate banner CTA component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'cta',
        variant: 'banner'
      });

      expect(component).toBeDefined();
      expect(component.type).toBe('cta');
      expect(component.variant).toBe('banner');
      expect(component.html).toContain('cta');
    });

    it('should generate split CTA component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'cta',
        variant: 'split'
      });

      expect(component.html).toContain('split');
    });

    it('should generate form CTA component', async () => {
      const component = await service.generateComponent({
        industry: 'E-commerce',
        voice: 'friendly',
        componentType: 'cta',
        variant: 'form'
      });

      expect(component.html).toContain('form');
    });

    it('should generate newsletter CTA component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'casual',
        componentType: 'cta',
        variant: 'newsletter'
      });

      expect(component.html).toContain('newsletter');
    });

    it('should generate contact CTA component', async () => {
      const component = await service.generateComponent({
        industry: 'Professional',
        voice: 'professional',
        componentType: 'cta',
        variant: 'contact'
      });

      expect(component.html).toContain('contact');
    });

    it('should return all 10 CTA variants', () => {
      const variants = service.getAllVariants('cta');

      expect(variants.length).toBe(10);
      expect(variants).toContain('banner');
      expect(variants).toContain('split');
      expect(variants).toContain('form');
      expect(variants).toContain('newsletter');
      expect(variants).toContain('contact');
      expect(variants).toContain('demo');
      expect(variants).toContain('trial');
      expect(variants).toContain('pricing');
      expect(variants).toContain('popup');
      expect(variants).toContain('footer');
    });

    it('should throw error for invalid CTA variant', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: 'cta',
          variant: 'nonexistent'
        })
      ).rejects.toThrow();
    });
  });

  // ============ PORTFOLIO COMPONENT TESTS ============

  describe('Portfolio Component Generation', () => {
    it('should generate masonry portfolio component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'portfolio',
        variant: 'masonry'
      });

      expect(component).toBeDefined();
      expect(component.type).toBe('portfolio');
      expect(component.variant).toBe('masonry');
      expect(component.html).toContain('masonry');
    });

    it('should generate grid portfolio component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'professional',
        componentType: 'portfolio',
        variant: 'grid'
      });

      expect(component.html).toContain('portfolio');
      expect(component.css).toContain('grid');
    });

    it('should generate carousel portfolio component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'friendly',
        componentType: 'portfolio',
        variant: 'carousel'
      });

      expect(component.html).toContain('carousel');
    });

    it('should generate fullwidth portfolio component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'luxury',
        componentType: 'portfolio',
        variant: 'fullwidth'
      });

      expect(component.html).toContain('fullwidth');
    });

    it('should generate cards portfolio component', async () => {
      const component = await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'portfolio',
        variant: 'cards'
      });

      expect(component.html).toContain('card');
    });

    it('should generate gallery portfolio component', async () => {
      const component = await service.generateComponent({
        industry: 'Creative',
        voice: 'bold',
        componentType: 'portfolio',
        variant: 'gallery'
      });

      expect(component.html).toContain('gallery');
    });

    it('should return all 8 portfolio variants', () => {
      const variants = service.getAllVariants('portfolio');

      expect(variants.length).toBe(8);
      expect(variants).toContain('masonry');
      expect(variants).toContain('grid');
      expect(variants).toContain('carousel');
      expect(variants).toContain('fullwidth');
      expect(variants).toContain('cards');
      expect(variants).toContain('timeline');
      expect(variants).toContain('gallery');
      expect(variants).toContain('filters');
    });

    it('should throw error for invalid portfolio variant', async () => {
      await expect(
        service.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: 'portfolio',
          variant: 'nonexistent'
        })
      ).rejects.toThrow();
    });
  });

  // ============ FULL COMPONENT INTEGRATION TESTS ============

  describe('Full Component Integration', () => {
    it('should generate all 55 components successfully', async () => {
      const componentTypes = ['hero', 'service', 'about', 'testimonial', 'cta', 'portfolio'] as const;
      let totalCount = 0;

      for (const type of componentTypes) {
        const variants = service.getAllVariants(type);
        totalCount += variants.length;

        for (const variant of variants) {
          const component = await service.generateComponent({
            industry: 'Tech',
            voice: 'professional',
            componentType: type,
            variant
          });

          expect(component).toBeDefined();
          expect(component.html).toBeTruthy();
          expect(component.css).toBeTruthy();
          expect(component.js).toBeTruthy();
        }
      }

      // 10 heroes + 9 services + 10 about + 8 testimonials + 10 CTAs + 8 portfolios = 55
      expect(totalCount).toBe(55);
    });

    it('should have responsive design in all components', async () => {
      const componentTypes = ['hero', 'service', 'about', 'testimonial', 'cta', 'portfolio'] as const;

      for (const type of componentTypes) {
        const variants = service.getAllVariants(type);

        for (const variant of variants) {
          const component = await service.generateComponent({
            industry: 'Tech',
            voice: 'professional',
            componentType: type,
            variant
          });

          // Check for responsive design indicators: @media queries, clamp(), or viewport units
          const hasResponsiveDesign = 
            component.css.includes('@media') || 
            component.css.includes('clamp(') || 
            component.css.includes('vw') ||
            component.css.includes('vh');
          
          expect(hasResponsiveDesign).toBe(true);
        }
      }
    });

    it('should have animations in all components', async () => {
      const componentTypes = ['hero', 'service', 'about', 'testimonial', 'cta', 'portfolio'] as const;

      for (const type of componentTypes) {
        const variants = service.getAllVariants(type);

        for (const variant of variants) {
          const component = await service.generateComponent({
            industry: 'Tech',
            voice: 'professional',
            componentType: type,
            variant
          });

          // Check for animation indicators: gsap, @keyframes, transition, or animation
          const hasAnimations = 
            component.js.includes('gsap') || 
            component.css.includes('@keyframes') || 
            component.css.includes('transition') ||
            component.css.includes('animation');
          
          expect(hasAnimations).toBe(true);
        }
      }
    });
  });
});
