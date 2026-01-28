/**
 * Enhanced Template Service
 * 
 * This service uses the premium component library to generate
 * CodeGrid-quality websites with GSAP animations and effects.
 */

import { IndustryAnalysis } from './industry-analyzer.service';
import { GeneratedContent } from './ai-content.service';
import { logger } from '@utils/logger.utils';
import {
  assembleTemplate,
  TemplateType,
  TemplateConfig,
  TEMPLATE_PRESETS,
  AssemblerInput,
} from '../components/assembler';

// ============================================
// TEMPLATE TYPE DETECTION
// ============================================

/**
 * Detect the most appropriate template type based on industry analysis
 */
export function detectTemplateType(analysis: IndustryAnalysis): TemplateType {
  const industry = analysis.profile.industry.toLowerCase();
  
  // Portfolio-style: Creative industries, personal brands
  const portfolioIndustries = [
    'creative', 'photography', 'design', 'art', 'music', 
    'film', 'freelance', 'personal', 'artist', 'portfolio'
  ];
  
  // Business-style: Professional services, established companies
  const businessIndustries = [
    'legal', 'finance', 'consulting', 'accounting', 'insurance',
    'healthcare', 'medical', 'dental', 'law', 'corporate',
    'real estate', 'realestate', 'professional'
  ];
  
  // Startup-style: Tech, SaaS, innovative companies
  const startupIndustries = [
    'technology', 'tech', 'saas', 'software', 'startup', 'app',
    'digital', 'ai', 'fintech', 'ecommerce', 'marketplace'
  ];
  
  if (portfolioIndustries.some(i => industry.includes(i))) {
    return 'portfolio';
  }
  
  if (businessIndustries.some(i => industry.includes(i))) {
    return 'business';
  }
  
  if (startupIndustries.some(i => industry.includes(i))) {
    return 'startup';
  }
  
  // Default to startup for a modern, versatile look
  return 'startup';
}

// ============================================
// ENHANCED SECTION DATA
// ============================================

export interface EnhancedSectionData {
  businessName: string;
  tagline?: string;
  about?: string;
  services: Array<{
    name: string;
    description?: string;
    icon?: string;
  }>;
  contactInfo: {
    email?: string;
    phone?: string;
    address?: string;
    hours?: string;
  };
  logoUrl?: string;
  templateType?: TemplateType;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  // AI-generated content
  aiContent?: GeneratedContent;
  // Images
  images?: {
    hero?: string;
    about?: string;
    services?: string[];
    testimonials?: string[];
  };
  // Testimonials
  testimonials?: Array<{
    quote: string;
    author: string;
    role?: string;
    company?: string;
    avatar?: string;
  }>;
  // Stats for about section
  stats?: Array<{
    value: string;
    label: string;
  }>;
  // Custom colors (override template defaults)
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
  };
}

// ============================================
// ENHANCED TEMPLATE SERVICE
// ============================================

class EnhancedTemplateService {
  /**
   * Generate a complete enhanced website
   */
  generateWebsite(
    data: EnhancedSectionData,
    analysis: IndustryAnalysis
  ): { html: string; css: string; js: string } {
    const templateType = data.templateType || detectTemplateType(analysis);
    
    logger.info('Generating enhanced template', {
      businessName: data.businessName,
      templateType,
      industry: analysis.profile.industry,
    });

    // Convert to assembler input format
    const assemblerInput: AssemblerInput = {
      templateType,
      businessName: data.businessName,
      tagline: data.tagline,
      about: data.about,
      services: data.services.map(s => ({
        title: s.name,
        description: s.description || `Professional ${s.name.toLowerCase()} services.`,
        icon: s.icon,
      })),
      contactInfo: {
        email: data.contactInfo.email,
        phone: data.contactInfo.phone,
        address: data.contactInfo.address,
        hours: data.contactInfo.hours,
      },
      socialLinks: data.socialLinks ? {
        facebook: data.socialLinks.facebook,
        twitter: data.socialLinks.twitter,
        instagram: data.socialLinks.instagram,
        linkedin: data.socialLinks.linkedin,
      } : undefined,
      colors: data.colors,
      heroImage: data.images?.hero,
      logoUrl: data.logoUrl,
      testimonials: data.testimonials?.map(t => ({
        quote: t.quote,
        author: t.author,
        role: t.role || '',
        company: t.company,
        image: t.avatar,
      })),
      aboutStats: data.stats,
      aboutImage: data.images?.about,
    };

    // Use the assembler to generate the complete website
    const result = assembleTemplate(assemblerInput);

    logger.info('Enhanced template generated', {
      htmlSize: result.html.length,
      cssSize: result.css.length,
      jsSize: result.js.length,
    });

    return result;
  }
}

// Export singleton instance
export const enhancedTemplateService = new EnhancedTemplateService();
export { EnhancedTemplateService, TemplateType, TemplateConfig, TEMPLATE_PRESETS };
