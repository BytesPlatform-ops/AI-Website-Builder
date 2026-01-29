/**
 * Variation Generation Service - Phase 1b
 * Generates 3 unique variation options for users to choose from
 * Supports AI-powered content and design variations
 */

import { GeneratedContent } from './ai-content.service';
import { generateIndustryPrompts, BrandVoice, getAvailableVoices } from '../prompts/industry-prompts';
import OpenAI from 'openai';
import { logger } from '@utils/logger.utils';

export interface VariationGenerationInput {
  businessName: string;
  businessDescription: string;
  industry: string;
  services: string[];
  preferredVoice?: BrandVoice;
  includeAIVariations?: boolean; // Generate different AI content for each
}

export interface SiteVariation {
  id: string; // "variant-0", "variant-1", "variant-2"
  voice: BrandVoice;
  headline: string;
  subheadline: string;
  description: string; // What makes this variation unique
  colorScheme: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  content: GeneratedContent;
  preview: {
    heroImage: string;
    features: string[];
  };
}

export interface VariationGenerationOutput {
  businessName: string;
  industry: string;
  variants: SiteVariation[];
  selectedVariant?: string; // User's selection
  metadata: {
    generatedAt: string;
    generationTime: number; // milliseconds
  };
}

class VariationGenerationService {
  private openai: OpenAI | null = null;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && !apiKey.includes('your-') && apiKey.length > 20) {
      this.openai = new OpenAI({ apiKey });
    }
  }

  /**
   * Generate 3 unique variation options for a website
   */
  async generateVariations(
    input: VariationGenerationInput
  ): Promise<VariationGenerationOutput> {
    const startTime = Date.now();
    
    try {
      const voices: BrandVoice[] = input.preferredVoice
        ? [input.preferredVoice, 'professional', 'friendly']
        : ['professional', 'friendly', 'bold'];

      const variants: SiteVariation[] = await Promise.all(
        voices.map((voice, index) =>
          this.generateSingleVariation(input, voice, index)
        )
      );

      const generationTime = Date.now() - startTime;

      return {
        businessName: input.businessName,
        industry: input.industry,
        variants,
        metadata: {
          generatedAt: new Date().toISOString(),
          generationTime,
        },
      };
    } catch (error) {
      logger.error('Failed to generate variations', { error });
      throw error;
    }
  }

  /**
   * Generate a single variation option
   */
  private async generateSingleVariation(
    input: VariationGenerationInput,
    voice: BrandVoice,
    index: number
  ): Promise<SiteVariation> {
    const prompts = generateIndustryPrompts({
      businessName: input.businessName,
      businessDescription: input.businessDescription,
      industry: input.industry,
      voice,
      variantIndex: index,
    });

    const colorScheme = this.generateColorSchemeForVoice(voice, input.industry);

    const content = await this.generateVariationContent(
      input,
      prompts,
      voice,
      index
    );

    const description = this.getVariationDescription(voice, index);

    return {
      id: `variant-${index}`,
      voice,
      headline: prompts.heroHeadline,
      subheadline: prompts.heroSubheading,
      description,
      colorScheme,
      content,
      preview: {
        heroImage: this.getHeroImageUrl(voice, input.industry),
        features: [
          `${voice.charAt(0).toUpperCase() + voice.slice(1)} tone`,
          this.getFeatureForVoice(voice),
          `Industry-optimized for ${input.industry}`,
        ],
      },
    };
  }

  /**
   * Generate content for a specific variation
   */
  private async generateVariationContent(
    input: VariationGenerationInput,
    prompts: ReturnType<typeof generateIndustryPrompts>,
    voice: BrandVoice,
    index: number
  ): Promise<GeneratedContent> {
    // Return content based on the prompts
    return {
      hero: {
        headline: prompts.heroHeadline,
        subheadline: prompts.heroSubheading,
        ctaPrimary: prompts.heroCallToAction,
        ctaSecondary: this.getSecondaryCtaForVoice(voice),
      },
      about: {
        headline: prompts.aboutHeadline,
        paragraphs: [
          prompts.aboutDescription,
          `${input.businessName} is committed to delivering exceptional results in ${input.industry}. With expertise in ${input.services.slice(0, 2).join(' and ')}, we provide comprehensive solutions tailored to your unique needs.`,
        ],
        stats: [
          { value: '10+', label: 'Years of Experience' },
          { value: '500+', label: 'Satisfied Clients' },
          { value: '98%', label: 'Customer Satisfaction' },
        ],
      },
      services: {
        headline: 'Our Services',
        subheadline: prompts.servicesIntro,
        items: input.services.map((service, i) => ({
          title: service,
          description: `Expert ${service.toLowerCase()} tailored specifically for ${input.industry} businesses.`,
          icon: this.getIconForService(service, i),
        })),
      },
      testimonials: {
        headline: 'What Our Clients Say',
        items: [
          {
            quote: `${input.businessName} delivered exactly what we needed. Highly professional and results-oriented.`,
            author: 'John Smith',
            role: 'Business Owner',
            company: 'Smith Industries',
          },
          {
            quote: `Their expertise in ${input.industry} is unmatched. Best decision we made for our business.`,
            author: 'Maria Garcia',
            role: 'CEO',
            company: 'Garcia Enterprises',
          },
          {
            quote: `Outstanding service from start to finish. We recommend them without hesitation.`,
            author: 'David Lee',
            role: 'Director',
            company: 'Lee & Associates',
          },
        ],
      },
      cta: {
        headline: prompts.contactHeadline,
        subheadline: prompts.contactDescription,
        buttonText: 'Get Started Today',
      },
      faq: {
        headline: 'Frequently Asked Questions',
        items: [
          {
            question: `What makes ${input.businessName} different?`,
            answer: `We specialize in ${input.industry} and understand the unique challenges businesses in this space face. Our tailored approach delivers superior results.`,
          },
          {
            question: `How quickly can you help?`,
            answer: `We prioritize rapid response. Most clients see initial results within ${this.getTimelineForIndustry(input.industry)}.`,
          },
          {
            question: `What's your process?`,
            answer: `We start with a consultation to understand your goals, create a customized strategy, implement solutions, and provide ongoing support.`,
          },
        ],
      },
      footer: {
        tagline: prompts.footerTagline,
        copyright: `© ${new Date().getFullYear()} ${input.businessName}. All rights reserved.`,
      },
      metadata: {
        seoTitle: `${input.businessName} | Expert ${input.industry} Services`,
        seoDescription: `${input.businessName} provides professional ${input.industry} services. ${input.services.slice(0, 2).join(', ')} and more.`,
        keywords: [
          input.businessName,
          input.industry,
          ...input.services.slice(0, 3),
        ],
      },
    };
  }

  /**
   * Generate color scheme based on voice/personality
   */
  private generateColorSchemeForVoice(
    voice: BrandVoice,
    industry: string
  ): SiteVariation['colorScheme'] {
    const schemes: Record<BrandVoice, SiteVariation['colorScheme']> = {
      professional: {
        primary: '#1e293b',
        secondary: '#0f172a',
        accent: '#0ea5e9',
        background: '#f8fafc',
        text: '#1e293b',
      },
      friendly: {
        primary: '#2563eb',
        secondary: '#3b82f6',
        accent: '#10b981',
        background: '#f0f9ff',
        text: '#1e3a8a',
      },
      bold: {
        primary: '#dc2626',
        secondary: '#b91c1c',
        accent: '#f97316',
        background: '#fef2f2',
        text: '#7f1d1d',
      },
      luxury: {
        primary: '#4c1d95',
        secondary: '#6b21a8',
        accent: '#d4af37',
        background: '#faf5f0',
        text: '#3f0f5c',
      },
      casual: {
        primary: '#7c3aed',
        secondary: '#a78bfa',
        accent: '#ec4899',
        background: '#faf5ff',
        text: '#6d28d9',
      },
    };

    return schemes[voice];
  }

  /**
   * Get variation description for display
   */
  private getVariationDescription(voice: BrandVoice, index: number): string {
    const descriptions: Record<BrandVoice, string> = {
      professional:
        'Trust-focused, credible, and professional. Perfect for B2B services.',
      friendly:
        'Warm, approachable, and personable. Great for building connections.',
      bold:
        'Confident, powerful, and action-oriented. Stands out in the market.',
      luxury:
        'Elegant, refined, and exclusive. Premium positioning.',
      casual:
        'Conversational, fun, and relatable. Modern and engaging.',
    };

    return descriptions[voice];
  }

  /**
   * Get feature description for voice
   */
  private getFeatureForVoice(voice: BrandVoice): string {
    const features: Record<BrandVoice, string> = {
      professional: 'Builds trust and credibility',
      friendly: 'Creates personal connections',
      bold: 'Drives action and engagement',
      luxury: 'Conveys premium quality',
      casual: 'Feels modern and relatable',
    };

    return features[voice];
  }

  /**
   * Get secondary CTA for voice
   */
  private getSecondaryCtaForVoice(voice: BrandVoice): string {
    const ctas: Record<BrandVoice, string> = {
      professional: 'Learn More',
      friendly: 'Tell Me More',
      bold: 'See The Difference',
      luxury: 'Explore',
      casual: 'Check It Out',
    };

    return ctas[voice];
  }

  /**
   * Get hero image URL (placeholder for now)
   */
  private getHeroImageUrl(voice: BrandVoice, industry: string): string {
    // In production, this would return actual images
    return `https://images.unsplash.com/photo-1${1000000 + Math.random() * 9000000}?w=1200&h=600&fit=crop`;
  }

  /**
   * Get icon for service
   */
  private getIconForService(service: string, index: number): string {
    const icons = [
      'star',
      'check-circle',
      'award',
      'target',
      'zap',
      'shield',
    ];
    return icons[index % icons.length];
  }

  /**
   * Get timeline estimate for industry
   */
  private getTimelineForIndustry(industry: string): string {
    const timelines: Record<string, string> = {
      'professional-services': '1-2 weeks',
      creative: '1-3 weeks',
      technology: '2-4 weeks',
      'health-wellness': '1-2 weeks',
      'food-beverage': '2-3 weeks',
      ecommerce: '2-4 weeks',
      education: '1-2 weeks',
      'local-services': '1 week',
    };

    return timelines[industry] || '1-2 weeks';
  }

  /**
   * Check if service is properly configured
   */
  isConfigured(): boolean {
    return this.openai !== null;
  }
}

export const variationGenerationService = new VariationGenerationService();
