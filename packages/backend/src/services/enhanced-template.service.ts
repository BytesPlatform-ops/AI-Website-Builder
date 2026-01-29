/**
 * Enhanced Template Service with Industry-Specific Generation
 * 
 * Uses industry configuration and component variations to generate
 * unique, high-quality websites with GSAP animations.
 */

import { IndustryAnalysis } from './industry-analyzer.service';
import { GeneratedContent } from './ai-content.service';
import { logger } from '@utils/logger.utils';
import {
  getIndustryConfig,
  detectIndustry,
  selectRandom,
  IndustryConfig
} from '../config/industry-config';
import {
  generateHeroByType,
  HeroVariationType,
  HERO_VARIATIONS
} from '../components/heroes/hero-variations';
import {
  generateServicesByType,
  ServicesVariationType,
  SERVICES_VARIATIONS
} from '../components/services/service-variations';

// ============================================
// INDUSTRY-BASED TEMPLATE GENERATION
// ============================================

/**
 * Generate enhanced template using industry configuration
 */
export async function generateEnhancedSite(
  content: GeneratedContent,
  analysis: IndustryAnalysis
): Promise<{ html: string; css: string; js: string }> {
  try {
    // Detect industry from analysis
    const industryKey = detectIndustry(
      content.about.paragraphs[0] || '',
      analysis.profile.industry
    );
    
    const industryConfig = getIndustryConfig(industryKey);
    
    if (!industryConfig) {
      logger.warn(`Industry ${industryKey} not found, using professional services`);
      return generateFallbackSite(content, analysis);
    }
    
    logger.info(`Generating site for industry: ${industryConfig.name}`);
    
    // Select random color scheme and typography
    const colorScheme = selectRandom(industryConfig.colorSchemes, 1)[0];
    const typography = selectRandom(industryConfig.typography, 1)[0];
    
    // Select random components based on industry preferences (MVP-safe subset)
    const safeHeroVariants: HeroVariationType[] = [
      'minimal-professional',
      'trust-builder',
      'split-value-prop',
      'split-image',
      'product-showcase',
      'saas-hero'
    ];
    const safeServiceVariants: ServicesVariationType[] = [
      'cards-grid',
      'services-cards-detailed',
      'tabs-layout',
      'features-tabs',
      'timeline',
      'services-timeline'
    ];

    const preferredHeroes = industryConfig.componentPreferences.heroes.filter((variant) =>
      safeHeroVariants.includes(variant as HeroVariationType)
    );
    const preferredServices = industryConfig.componentPreferences.services.filter((variant) =>
      safeServiceVariants.includes(variant as ServicesVariationType)
    );

    const heroType = selectRandom(
      preferredHeroes.length ? preferredHeroes : safeHeroVariants,
      1
    )[0] as HeroVariationType;
    const servicesType = selectRandom(
      preferredServices.length ? preferredServices : safeServiceVariants,
      1
    )[0] as ServicesVariationType;
    
    // Extract business name from content (assuming it's in the first part of hero headline)
    const businessName = content.hero.headline.split(' ')[0] || 'Business';
    
    // Generate hero section
    const hero = generateHeroByType(heroType, {
      businessName: businessName,
      tagline: content.hero.headline,
      description: content.hero.subheadline,
      ctaText: content.hero.ctaPrimary,
      ctaLink: '#contact',
      primaryColor: colorScheme.primary,
      accentColor: colorScheme.accent
    });
    
    // Generate services section
    const services = generateServicesByType(servicesType, {
      businessName: businessName,
      services: content.services.items,
      primaryColor: colorScheme.primary,
      accentColor: colorScheme.accent
    });
    
    // Generate about section
    const about = generateAboutSection(content, colorScheme, businessName);
    
    // Generate contact section
    const contact = generateContactSection(content, colorScheme);
    
    // Combine all sections
    const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${content.metadata.seoTitle}</title>
        <meta name="description" content="${content.metadata.seoDescription}">
        <link href="https://fonts.googleapis.com/css2?family=${typography.headingFont.replace(' ', '+')}:wght@700;800;900&family=${typography.bodyFont.replace(' ', '+')}:wght@400;500;600&display=swap" rel="stylesheet">
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
        <script>
          document.documentElement.classList.add('js');
          if (typeof gsap === 'undefined') {
            document.documentElement.classList.add('no-gsap');
          } else {
            document.documentElement.classList.add('has-gsap');
          }
        </script>
        <style>${generateGlobalStyles(colorScheme, typography)}${hero.css}${services.css}${about.css}${contact.css}</style>
      </head>
      <body>
        ${hero.html}
        ${services.html}
        ${about.html}
        ${contact.html}
        <script>
          if (typeof gsap !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            ${hero.js}
            ${services.js}
            ${about.js}
            ${contact.js}
          }
        </script>
      </body>
      </html>
    `;
    
    return {
      html,
      css: '', // CSS is included in HTML
      js: ''   // JS is included in HTML
    };
    
  } catch (error) {
    logger.error('Error generating enhanced site:', error);
    return generateFallbackSite(content, analysis);
  }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function generateGlobalStyles(colorScheme: any, typography: any): string {
  return `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: '${typography.bodyFont}', sans-serif;
      color: ${colorScheme.text};
      background: ${colorScheme.background};
      line-height: 1.6;
      overflow-x: hidden;
    }
    
    h1, h2, h3, h4, h5, h6 {
      font-family: '${typography.headingFont}', serif;
    }
    
    a {
      color: inherit;
      text-decoration: none;
    }
    
    img {
      max-width: 100%;
      height: auto;
    }

    /* Safety fallback: ensure content is visible if GSAP fails to load */
    html.no-gsap * {
      opacity: 1 !important;
      transform: none !important;
      animation: none !important;
    }
  `;
}

function generateAboutSection(content: GeneratedContent, colorScheme: any, businessName: string) {
  const html = `
    <section class="about-section">
      <div class="about-container">
        <div class="about-content" data-about-content>
          <h2 class="about-title">${content.about.headline}</h2>
          ${content.about.paragraphs.map(p => `<p class="about-text">${p}</p>`).join('')}
        </div>
      </div>
    </section>
  `;
  
  const css = `
    .about-section {
      padding: 6rem 2rem;
      background: white;
    }
    
    .about-container {
      max-width: 1000px;
      margin: 0 auto;
    }
    
    .about-content {
      opacity: 1;
    }
    
    .js .about-content {
      opacity: 0;
    }
    
    .about-title {
      font-size: clamp(2rem, 5vw, 3rem);
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 2rem;
    }
    
    .about-text {
      font-size: 1.125rem;
      color: #475569;
      line-height: 1.8;
      margin-bottom: 1.5rem;
    }
  `;
  
  const js = `
    gsap.from('[data-about-content]', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top 80%'
      }
    });
  `;
  
  return { html, css, js };
}

function generateContactSection(content: GeneratedContent, colorScheme: any) {
  const html = `
    <section class="contact-section" id="contact">
      <div class="contact-container">
        <div class="contact-content" data-contact-content>
          <h2 class="contact-title">${content.cta.headline}</h2>
          <p class="contact-subtitle">${content.cta.subheadline}</p>
          <form class="contact-form">
            <input type="text" placeholder="Your Name" class="form-input" required>
            <input type="email" placeholder="Your Email" class="form-input" required>
            <textarea placeholder="Your Message" class="form-textarea" rows="5" required></textarea>
            <button type="submit" class="form-button">${content.cta.buttonText}</button>
          </form>
        </div>
      </div>
    </section>
  `;
  
  const css = `
    .contact-section {
      padding: 6rem 2rem;
      background: #f8fafc;
    }
    
    .contact-container {
      max-width: 700px;
      margin: 0 auto;
    }
    
    .contact-content {
      opacity: 1;
    }
    
    .js .contact-content {
      opacity: 0;
    }
    
    .contact-title {
      font-size: clamp(2rem, 5vw, 3rem);
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 1rem;
      text-align: center;
    }
    
    .contact-subtitle {
      font-size: 1.25rem;
      color: #64748b;
      text-align: center;
      margin-bottom: 3rem;
    }
    
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    
    .form-input, .form-textarea {
      padding: 1rem 1.5rem;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-size: 1rem;
      font-family: inherit;
      transition: border-color 0.3s ease;
    }
    
    .form-input:focus, .form-textarea:focus {
      outline: none;
      border-color: ${colorScheme.primary};
    }
    
    .form-button {
      padding: 1.25rem 2rem;
      background: ${colorScheme.primary};
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .form-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(0,0,0,0.15);
    }
  `;
  
  const js = `
    gsap.from('[data-contact-content]', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.contact-section',
        start: 'top 80%'
      }
    });
  `;
  
  return { html, css, js };
}

function generateFallbackSite(content: GeneratedContent, analysis: IndustryAnalysis) {
  // Simple fallback implementation
  const colorScheme = {
    primary: '#2563eb',
    secondary: '#60a5fa',
    accent: '#10b981',
    background: '#ffffff',
    text: '#1f2937'
  };
  
  const typography = {
    headingFont: 'Inter',
    bodyFont: 'Inter',
    style: 'modern' as const
  };
  
  const businessName = content.hero.headline.split(' ')[0] || 'Business';
  
  const hero = generateHeroByType('minimal-professional', {
    businessName: businessName,
    tagline: content.hero.headline,
    description: content.hero.subheadline,
    ctaText: content.hero.ctaPrimary,
    primaryColor: colorScheme.primary,
    accentColor: colorScheme.accent
  });
  
  const services = generateServicesByType('cards-grid', {
    businessName: businessName,
    services: content.services.items,
    primaryColor: colorScheme.primary,
    accentColor: colorScheme.accent
  });
  
  const about = generateAboutSection(content, colorScheme, businessName);
  const contact = generateContactSection(content, colorScheme);
  
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${content.metadata.seoTitle}</title>
      <meta name="description" content="${content.metadata.seoDescription}">
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
      <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
      <script>
        document.documentElement.classList.add('js');
        if (typeof gsap === 'undefined') {
          document.documentElement.classList.add('no-gsap');
        } else {
          document.documentElement.classList.add('has-gsap');
        }
      </script>
      <style>${generateGlobalStyles(colorScheme, typography)}${hero.css}${services.css}${about.css}${contact.css}</style>
    </head>
    <body>
      ${hero.html}
      ${services.html}
      ${about.html}
      ${contact.html}
      <script>
        if (typeof gsap !== 'undefined') {
          gsap.registerPlugin(ScrollTrigger);
          ${hero.js}
          ${services.js}
          ${about.js}
          ${contact.js}
        }
      </script>
    </body>
    </html>
  `;
  
  return { html, css: '', js: '' };
}

// ============================================
// LEGACY SUPPORT - Export types and service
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
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  aiContent?: GeneratedContent;
  images?: {
    hero?: string;
    about?: string;
    services?: string[];
    testimonials?: string[];
  };
  testimonials?: Array<{
    quote: string;
    author: string;
    role?: string;
    company?: string;
    avatar?: string;
  }>;
  stats?: Array<{
    value: string;
    label: string;
  }>;
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
  };
}

// Export enhanced template service for compatibility
export const enhancedTemplateService = {
  generateWebsite: (data: EnhancedSectionData, analysis: IndustryAnalysis) => {
    // Convert old format to GeneratedContent format
    const content: GeneratedContent = {
      hero: {
        headline: data.businessName || 'Your Business',
        subheadline: data.tagline || 'Welcome',
        ctaPrimary: 'Get Started',
        ctaSecondary: 'Learn More'
      },
      about: {
        headline: 'About Us',
        paragraphs: [data.about || 'We deliver excellent service']
      },
      services: {
        headline: 'Our Services',
        subheadline: 'What we offer',
        items: data.services.map(s => ({
          title: s.name,
          description: s.description || '',
          icon: s.icon
        }))
      },
      testimonials: {
        headline: 'What Our Clients Say',
        items: []
      },
      cta: {
        headline: 'Ready to Get Started?',
        subheadline: 'Contact us today',
        buttonText: 'Send Message'
      },
      faq: {
        headline: 'FAQ',
        items: []
      },
      footer: {
        tagline: data.businessName || 'Your Business',
        copyright: `© 2024 ${data.businessName}. All rights reserved.`
      },
      metadata: {
        seoTitle: `${data.businessName} - Your Trusted Partner`,
        seoDescription: data.about || 'Welcome to our website',
        keywords: ['business', 'services']
      }
    };
    
    return generateEnhancedSite(content, analysis);
  }
};

