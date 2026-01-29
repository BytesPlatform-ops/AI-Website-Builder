import { getAllHeroVariants, getHero } from '@components/heroes/advanced-heroes';
import { getAllServiceVariants, getService } from '@components/services/advanced-services';
import { getAllAboutVariants, getAbout } from '@components/about/advanced-about';
import { getAllTestimonialVariants, getTestimonial } from '@components/testimonials/advanced-testimonials';
import { getAllCTAVariants, getCTA } from '@components/cta/advanced-cta';
import { getAllPortfolioVariants, getPortfolio } from '@components/portfolio/advanced-portfolio';

export interface ComponentGenerationInput {
  industry: string;
  voice: 'professional' | 'friendly' | 'bold' | 'luxury' | 'casual';
  componentType: 'hero' | 'service' | 'about' | 'testimonial' | 'cta' | 'portfolio';
  variant?: string;
  customizations?: Record<string, any>;
}

export interface GeneratedComponent {
  id: string;
  type: string;
  variant: string;
  html: string;
  css: string;
  js: string;
  metadata: {
    industry: string;
    voice: string;
    colorScheme: string;
    fonts: string[];
  };
}

export interface ComponentMetadata {
  size: number;
  dependencies: string[];
  animations: string[];
  responsive: boolean;
  accessibility: boolean;
}

/**
 * Advanced Component Service for Phase 2
 * Manages generation of 63 advanced components across 6 categories
 */
export class AdvancedComponentService {
  private componentCache = new Map<string, GeneratedComponent>();

  constructor() {}

  /**
   * Generate a specific advanced component
   */
  async generateComponent(
    input: ComponentGenerationInput
  ): Promise<GeneratedComponent> {
    const cacheKey = this.getCacheKey(input);

    // Check cache first
    if (this.componentCache.has(cacheKey)) {
      return this.componentCache.get(cacheKey)!;
    }

    const { industry, voice, componentType, variant } = input;

    // Validate input
    if (!industry || !voice || !componentType) {
      throw new Error(
        'Missing required fields: industry, voice, componentType'
      );
    }

    let component;

    try {
      switch (componentType) {
        case 'hero':
          component = getHero(variant || 'parallax');
          if (!component) {
            throw new Error(
              `Hero variant "${variant}" not found. Available: ${getAllHeroVariants().join(', ')}`
            );
          }
          break;
        case 'service':
          // Placeholder for service components
          component = this.getServiceComponent(variant);
          break;
        case 'about':
          // Placeholder for about components
          component = this.getAboutComponent(variant);
          break;
        case 'testimonial':
          // Placeholder for testimonial components
          component = this.getTestimonialComponent(variant);
          break;
        case 'cta':
          // Placeholder for CTA components
          component = this.getCtaComponent(variant);
          break;
        case 'portfolio':
          // Placeholder for portfolio components
          component = this.getPortfolioComponent(variant);
          break;
        default:
          throw new Error(
            `Unknown component type: ${componentType}`
          );
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to load component: ${errorMessage}`);
    }

    const generatedComponent: GeneratedComponent = {
      id: this.generateId(),
      type: componentType,
      variant: variant || 'parallax',
      html: component.html,
      css: component.css,
      js: component.js,
      metadata: {
        industry,
        voice,
        colorScheme: this.getColorSchemeForVoice(voice),
        fonts: this.getFontsForIndustry(industry)
      }
    };

    // Cache the result
    this.componentCache.set(cacheKey, generatedComponent);

    return generatedComponent;
  }

  /**
   * Generate all components for an industry
   */
  async generateAllComponents(
    industry: string,
    voice: 'professional' | 'friendly' | 'bold' | 'luxury' | 'casual'
  ): Promise<GeneratedComponent[]> {
    const componentTypes = [
      'hero',
      'service',
      'about',
      'testimonial',
      'cta',
      'portfolio'
    ] as const;
    const components: GeneratedComponent[] = [];

    for (const type of componentTypes) {
      try {
        const component = await this.generateComponent({
          industry,
          voice,
          componentType: type,
          variant: undefined
        });
        components.push(component);
      } catch (error) {
        console.warn(`Failed to generate ${type} component:`, error);
      }
    }

    return components;
  }

  /**
   * Get all available component variants for a type
   */
  getAllVariants(componentType: string): string[] {
    switch (componentType) {
      case 'hero':
        return getAllHeroVariants();
      case 'service':
        return getAllServiceVariants();
      case 'about':
        return getAllAboutVariants();
      case 'testimonial':
        return getAllTestimonialVariants();
      case 'cta':
        return getAllCTAVariants();
      case 'portfolio':
        return getAllPortfolioVariants();
      default:
        return [];
    }
  }

  /**
   * Get component metadata
   */
  getComponentMetadata(component: GeneratedComponent): ComponentMetadata {
    return {
      size: component.html.length + component.css.length + component.js.length,
      dependencies: this.extractDependencies(component.js),
      animations: this.extractAnimations(component.js),
      responsive: component.css.includes('@media'),
      accessibility: component.html.includes('aria-') || 
                     component.html.includes('role=')
    };
  }

  /**
   * Search components by criteria
   */
  searchComponents(
    componentType: string,
    query: string
  ): string[] {
    const variants = this.getAllVariants(componentType);
    return variants.filter((variant) =>
      variant.toLowerCase().includes(query.toLowerCase())
    );
  }

  /**
   * Get components by category
   */
  getComponentsByCategory(
    componentType: string
  ): string[] {
    return this.getAllVariants(componentType);
  }

  /**
   * Clear cache (useful for testing)
   */
  clearCache(): void {
    this.componentCache.clear();
  }

  /**
   * Get cache size (useful for monitoring)
   */
  getCacheSize(): number {
    return this.componentCache.size;
  }

  // ============ PRIVATE HELPER METHODS ============

  private getCacheKey(input: ComponentGenerationInput): string {
    return `${input.industry}-${input.voice}-${input.componentType}-${input.variant || 'default'}`;
  }

  private getColorSchemeForVoice(voice: 'professional' | 'friendly' | 'bold' | 'luxury' | 'casual'): string {
    const voiceColorMap: Record<string, string> = {
      professional: 'Blue & Gray',
      friendly: 'Green & Warm',
      bold: 'Red & Orange',
      luxury: 'Gold & Black',
      casual: 'Vibrant & Fun'
    };
    return voiceColorMap[voice] || 'Default';
  }

  private getFontsForIndustry(industry: string): string[] {
    const industryFontMap: Record<string, string[]> = {
      Tech: ['Inter', 'JetBrains Mono'],
      Professional: ['Playfair Display', 'Lato'],
      Creative: ['Poppins', 'Space Mono'],
      Health: ['Quicksand', 'Open Sans'],
      Food: ['Playfair Display', 'Raleway'],
      'E-commerce': ['Montserrat', 'Roboto'],
      Education: ['Source Sans Pro', 'Merriweather'],
      'Local Services': ['Ubuntu', 'Dosis']
    };
    return industryFontMap[industry] || ['Inter', 'Lato'];
  }

  private generateId(): string {
    return `comp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private extractDependencies(js: string): string[] {
    const deps: Set<string> = new Set();
    if (js.includes('gsap')) deps.add('gsap');
    if (js.includes('ScrollTrigger')) deps.add('ScrollTrigger');
    if (js.includes('THREE')) deps.add('three');
    return Array.from(deps);
  }

  private extractAnimations(js: string): string[] {
    const animations: Set<string> = new Set();
    const patterns = [
      /gsap\.(to|from|fromTo)\(/g,
      /animation:\s*(\w+)/g,
      /transition:/g
    ];
    patterns.forEach((pattern) => {
      if (pattern.test(js)) {
        animations.add(pattern.source);
      }
    });
    return Array.from(animations);
  }

  // Component getter methods using actual component files

  private getServiceComponent(variant?: string) {
    const defaultVariant = 'pricing';
    const component = getService(variant || defaultVariant);
    if (!component) {
      throw new Error(
        `Service variant "${variant}" not found. Available: ${getAllServiceVariants().join(', ')}`
      );
    }
    return component;
  }

  private getAboutComponent(variant?: string) {
    const defaultVariant = 'team-grid';
    const component = getAbout(variant || defaultVariant);
    if (!component) {
      throw new Error(
        `About variant "${variant}" not found. Available: ${getAllAboutVariants().join(', ')}`
      );
    }
    return component;
  }

  private getTestimonialComponent(variant?: string) {
    const defaultVariant = 'cards';
    const component = getTestimonial(variant || defaultVariant);
    if (!component) {
      throw new Error(
        `Testimonial variant "${variant}" not found. Available: ${getAllTestimonialVariants().join(', ')}`
      );
    }
    return component;
  }

  private getCtaComponent(variant?: string) {
    const defaultVariant = 'banner';
    const component = getCTA(variant || defaultVariant);
    if (!component) {
      throw new Error(
        `CTA variant "${variant}" not found. Available: ${getAllCTAVariants().join(', ')}`
      );
    }
    return component;
  }

  private getPortfolioComponent(variant?: string) {
    const defaultVariant = 'masonry';
    const component = getPortfolio(variant || defaultVariant);
    if (!component) {
      throw new Error(
        `Portfolio variant "${variant}" not found. Available: ${getAllPortfolioVariants().join(', ')}`
      );
    }
    return component;
  }
}
