// Premium Template Service - Modular, industry-aware templates
import { DesignTokens, IndustryAnalysis } from './industry-analyzer.service';
import { GeneratedContent } from './ai-content.service';
import { StockImage } from './stock-image.service';
import { logger } from '@utils/logger.utils';

// ============================================
// LAYOUT VARIANTS - Creates visual variety
// ============================================

type HeroLayout = 'centered' | 'split-left' | 'split-right' | 'fullscreen' | 'minimal' | 'gradient-wave';
type ServicesLayout = 'grid-cards' | 'horizontal-cards' | 'icon-list' | 'alternating' | 'masonry';
type TestimonialsLayout = 'carousel' | 'grid' | 'single-featured' | 'stacked' | 'minimal-quotes';
type AboutLayout = 'classic' | 'image-right' | 'image-left' | 'centered' | 'stats-focused';
type ContactLayout = 'split-form' | 'centered-card' | 'minimal' | 'full-width';

interface LayoutVariants {
  hero: HeroLayout;
  services: ServicesLayout;
  testimonials: TestimonialsLayout;
  about: AboutLayout;
  contact: ContactLayout;
}

// Industry-specific layout preferences
const INDUSTRY_LAYOUT_PREFERENCES: Record<string, Partial<LayoutVariants>[]> = {
  restaurant: [
    { hero: 'fullscreen', services: 'grid-cards', testimonials: 'carousel', about: 'image-left', contact: 'centered-card' },
    { hero: 'split-right', services: 'masonry', testimonials: 'single-featured', about: 'classic', contact: 'split-form' },
    { hero: 'centered', services: 'horizontal-cards', testimonials: 'grid', about: 'stats-focused', contact: 'minimal' },
  ],
  legal: [
    { hero: 'minimal', services: 'icon-list', testimonials: 'single-featured', about: 'classic', contact: 'split-form' },
    { hero: 'split-left', services: 'horizontal-cards', testimonials: 'minimal-quotes', about: 'image-right', contact: 'centered-card' },
    { hero: 'centered', services: 'grid-cards', testimonials: 'stacked', about: 'stats-focused', contact: 'full-width' },
  ],
  healthcare: [
    { hero: 'split-right', services: 'grid-cards', testimonials: 'carousel', about: 'image-left', contact: 'centered-card' },
    { hero: 'centered', services: 'icon-list', testimonials: 'grid', about: 'classic', contact: 'split-form' },
    { hero: 'minimal', services: 'alternating', testimonials: 'single-featured', about: 'stats-focused', contact: 'full-width' },
  ],
  technology: [
    { hero: 'gradient-wave', services: 'grid-cards', testimonials: 'carousel', about: 'centered', contact: 'minimal' },
    { hero: 'split-left', services: 'icon-list', testimonials: 'grid', about: 'image-right', contact: 'split-form' },
    { hero: 'fullscreen', services: 'horizontal-cards', testimonials: 'single-featured', about: 'stats-focused', contact: 'centered-card' },
  ],
  fitness: [
    { hero: 'fullscreen', services: 'masonry', testimonials: 'carousel', about: 'image-left', contact: 'centered-card' },
    { hero: 'split-right', services: 'grid-cards', testimonials: 'grid', about: 'stats-focused', contact: 'split-form' },
    { hero: 'gradient-wave', services: 'alternating', testimonials: 'stacked', about: 'classic', contact: 'minimal' },
  ],
  realestate: [
    { hero: 'fullscreen', services: 'horizontal-cards', testimonials: 'single-featured', about: 'image-right', contact: 'split-form' },
    { hero: 'split-left', services: 'grid-cards', testimonials: 'carousel', about: 'stats-focused', contact: 'centered-card' },
    { hero: 'centered', services: 'masonry', testimonials: 'grid', about: 'classic', contact: 'full-width' },
  ],
  creative: [
    { hero: 'fullscreen', services: 'masonry', testimonials: 'minimal-quotes', about: 'centered', contact: 'minimal' },
    { hero: 'split-right', services: 'grid-cards', testimonials: 'single-featured', about: 'image-left', contact: 'split-form' },
    { hero: 'gradient-wave', services: 'alternating', testimonials: 'grid', about: 'classic', contact: 'centered-card' },
  ],
  education: [
    { hero: 'centered', services: 'grid-cards', testimonials: 'carousel', about: 'image-right', contact: 'split-form' },
    { hero: 'split-left', services: 'icon-list', testimonials: 'stacked', about: 'stats-focused', contact: 'centered-card' },
    { hero: 'minimal', services: 'horizontal-cards', testimonials: 'grid', about: 'classic', contact: 'full-width' },
  ],
  ecommerce: [
    { hero: 'split-right', services: 'grid-cards', testimonials: 'carousel', about: 'centered', contact: 'minimal' },
    { hero: 'fullscreen', services: 'masonry', testimonials: 'grid', about: 'image-left', contact: 'split-form' },
    { hero: 'gradient-wave', services: 'horizontal-cards', testimonials: 'single-featured', about: 'stats-focused', contact: 'centered-card' },
  ],
  consulting: [
    { hero: 'minimal', services: 'icon-list', testimonials: 'single-featured', about: 'classic', contact: 'split-form' },
    { hero: 'split-left', services: 'grid-cards', testimonials: 'stacked', about: 'image-right', contact: 'centered-card' },
    { hero: 'centered', services: 'alternating', testimonials: 'minimal-quotes', about: 'stats-focused', contact: 'full-width' },
  ],
};

// Default layouts for unknown industries
const DEFAULT_LAYOUTS: Partial<LayoutVariants>[] = [
  { hero: 'centered', services: 'grid-cards', testimonials: 'carousel', about: 'classic', contact: 'split-form' },
  { hero: 'split-right', services: 'icon-list', testimonials: 'grid', about: 'image-left', contact: 'centered-card' },
  { hero: 'fullscreen', services: 'horizontal-cards', testimonials: 'single-featured', about: 'stats-focused', contact: 'minimal' },
];

/**
 * Generate a deterministic hash from a string (for consistent layout selection)
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

/**
 * Select layout variants based on industry and business name (deterministic)
 */
function selectLayoutVariants(industry: string, businessName: string): LayoutVariants {
  const layouts = INDUSTRY_LAYOUT_PREFERENCES[industry] || DEFAULT_LAYOUTS;
  const hash = hashString(businessName);
  const index = hash % layouts.length;
  const selected = layouts[index];
  
  return {
    hero: selected.hero || 'centered',
    services: selected.services || 'grid-cards',
    testimonials: selected.testimonials || 'carousel',
    about: selected.about || 'classic',
    contact: selected.contact || 'split-form',
  };
}

export interface SectionData {
  businessName: string;
  tagline?: string;
  about?: string;
  services: string[];
  contactInfo: {
    email?: string;
    phone?: string;
    address?: string;
    hours?: string;
  };
  logoUrl?: string;
  // Layout variants for visual variety
  layoutVariants?: LayoutVariants;
  // Social media links
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  // Section visibility toggles
  sectionVisibility?: {
    hero?: boolean;
    about?: boolean;
    services?: boolean;
    features?: boolean;
    testimonials?: boolean;
    faq?: boolean;
    contact?: boolean;
  };
  // User-uploaded images (take priority over stock images)
  userImages?: {
    hero?: string;
    about?: string;
    team?: { name: string; role: string; image: string }[];
    gallery?: string[];
  };
  // AI-generated content
  aiContent?: GeneratedContent;
  // Stock images for sections (fallback when no user images)
  stockImages?: {
    hero?: StockImage;
    about?: StockImage;
    team?: StockImage[];
    testimonials?: StockImage[];
    services?: StockImage[];
  };
}

interface SectionGenerator {
  (data: SectionData, analysis: IndustryAnalysis): string;
}

// Map of all available sections
const SECTION_GENERATORS: Record<string, SectionGenerator> = {
  'hero': generateHeroSection,
  'featured-menu': generateFeaturedMenuSection,
  'about-story': generateAboutStorySection,
  'full-menu': generateFullMenuSection,
  'services': generateServicesSection,
  'practice-areas': generatePracticeAreasSection,
  'attorney-profiles': generateAttorneyProfilesSection,
  'case-results': generateCaseResultsSection,
  'features': generateFeaturesSection,
  'how-it-works': generateHowItWorksSection,
  'pricing': generatePricingSection,
  'programs': generateProgramsSection,
  'trainers': generateTrainersSection,
  'schedule': generateScheduleSection,
  'team': generateTeamSection,
  'portfolio-grid': generatePortfolioGridSection,
  'featured-listings': generateFeaturedListingsSection,
  'market-stats': generateMarketStatsSection,
  'featured-products': generateFeaturedProductsSection,
  'categories': generateCategoriesSection,
  'bestsellers': generateBestsellersSection,
  'process': generateProcessSection,
  'case-studies': generateCaseStudiesSection,
  'testimonials': generateTestimonialsSection,
  'about': generateAboutSection,
  'about-brand': generateAboutBrandSection,
  'about-agent': generateAboutAgentSection,
  'location': generateLocationSection,
  'contact': generateContactSection,
  'reservation-cta': generateReservationCtaSection,
  'free-consultation': generateFreeConsultationSection,
  'trial-cta': generateTrialCtaSection,
  'consultation-cta': generateConsultationCtaSection,
  'cta': generateCtaSection,
  'appointment': generateAppointmentSection,
  'patient-info': generatePatientInfoSection,
  'insurance': generateInsuranceSection,
  'instructors': generateInstructorsSection,
  'success-stories': generateSuccessStoriesSection,
  'enrollment': generateEnrollmentSection,
  'faq': generateFaqSection,
  'newsletter': generateNewsletterSection,
  'integrations': generateIntegrationsSection,
  'reviews': generateReviewsSection,
  'footer': generateFooterSection,
};

class PremiumTemplateService {
  /**
   * Map section IDs to visibility keys
   */
  private sectionVisibilityMap: Record<string, keyof NonNullable<SectionData['sectionVisibility']>> = {
    'hero': 'hero',
    'about': 'about',
    'about-story': 'about',
    'services': 'services',
    'practice-areas': 'services',
    'features': 'features',
    'testimonials': 'testimonials',
    'reviews': 'testimonials',
    'faq': 'faq',
    'contact': 'contact',
    'enrollment': 'contact',
  };

  /**
   * Generate complete HTML for a website
   */
  generateHTML(data: SectionData, analysis: IndustryAnalysis): string {
    const { designTokens, sectionOrder, profile } = analysis;
    
    // Select layout variants based on industry and business name
    const layoutVariants = selectLayoutVariants(profile.industry, data.businessName);
    
    // Add layout variants to data for section generators
    const dataWithLayout: SectionData = {
      ...data,
      layoutVariants,
    };
    
    logger.info('Generating premium template', { 
      industry: profile.industry, 
      sections: sectionOrder.length,
      layout: layoutVariants,
    });

    // Generate each section (respecting visibility toggles)
    const sectionsHtml = sectionOrder
      .map(sectionId => {
        // Check if section should be visible
        const visibilityKey = this.sectionVisibilityMap[sectionId];
        if (visibilityKey && dataWithLayout.sectionVisibility) {
          const isVisible = dataWithLayout.sectionVisibility[visibilityKey];
          if (isVisible === false) {
            logger.debug('Skipping hidden section', { sectionId, visibilityKey });
            return '';
          }
        }

        const generator = SECTION_GENERATORS[sectionId];
        if (generator) {
          return generator(dataWithLayout, analysis);
        }
        logger.warn('Unknown section', { sectionId });
        return '';
      })
      .filter(Boolean)
      .join('\n\n');

    // Assemble full HTML
    return this.assembleHTML(dataWithLayout, sectionsHtml, analysis);
  }

  /**
   * Generate complete CSS for a website
   */
  generateCSS(analysis: IndustryAnalysis): string {
    const { designTokens } = analysis;
    
    return generatePremiumCSS(designTokens);
  }

  /**
   * Generate JavaScript for a website
   */
  generateJS(analysis: IndustryAnalysis): string {
    return generatePremiumJS(analysis.profile.industry);
  }

  /**
   * Assemble the complete HTML document
   */
  private assembleHTML(
    data: SectionData, 
    sectionsHtml: string, 
    analysis: IndustryAnalysis
  ): string {
    const { designTokens, profile } = analysis;
    
    // Use AI-generated SEO metadata if available
    const aiMeta = data.aiContent?.metadata;
    const seoTitle = aiMeta?.seoTitle || `${data.businessName} | ${profile.subCategory}`;
    const seoDescription = aiMeta?.seoDescription || data.about || data.tagline || `Welcome to ${data.businessName}`;
    const keywords = aiMeta?.keywords?.join(', ') || `${data.businessName}, ${profile.industry}, ${profile.subCategory}`;
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <base href="./">
    <meta name="description" content="${escapeHtml(seoDescription)}">
    <meta name="keywords" content="${escapeHtml(keywords)}">
    <meta property="og:title" content="${escapeHtml(seoTitle)}">
    <meta property="og:description" content="${escapeHtml(seoDescription)}">
    <meta property="og:type" content="website">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(seoTitle)}">
    <meta name="twitter:description" content="${escapeHtml(seoDescription)}">
    <title>${escapeHtml(seoTitle)}</title>
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="favicon.ico">
    <link rel="apple-touch-icon" href="favicon.ico">
    
    <!-- Preconnect to Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    
    <!-- Google Fonts -->
    ${generateGoogleFontsLink(designTokens.typography)}
    
    <!-- Styles -->
    <style>
      ${generatePremiumCSS(designTokens)}
    </style>
    
    <!-- JSON-LD Structured Data -->
    ${generateJsonLd(data, profile)}
</head>
<body>
    <!-- Navigation -->
    ${generateNavigation(data, analysis)}
    
    <!-- Main Content -->
    <main>
      ${sectionsHtml}
    </main>
    
    <!-- Scripts -->
    <script>
      ${generatePremiumJS(profile.industry)}
    </script>
</body>
</html>`;
  }
}

// ============================================
// SECTION GENERATORS
// ============================================

function generateHeroSection(data: SectionData, analysis: IndustryAnalysis): string {
  const { contentSuggestions, profile, designTokens } = analysis;
  const layout = data.layoutVariants?.hero || 'centered';
  
  // Use AI-generated content if available, otherwise fall back to suggestions
  const aiHero = data.aiContent?.hero;
  const headline = aiHero?.headline || contentSuggestions.heroHeadlines[0];
  const subheadline = aiHero?.subheadline || data.about?.substring(0, 150) || `Welcome to ${data.businessName}.`;
  const ctaPrimary = aiHero?.ctaPrimary || contentSuggestions.ctaButtons[0]?.primary;
  const ctaSecondary = aiHero?.ctaSecondary || contentSuggestions.ctaButtons[0]?.secondary;
  
  // Priority: user-uploaded image > stock image > gradient
  const userHeroImage = data.userImages?.hero;
  const stockHeroImage = data.stockImages?.hero;
  const hasImage = !!(userHeroImage || stockHeroImage);
  const imageUrl = userHeroImage || stockHeroImage?.url;
  
  // Generate layout-specific hero
  switch (layout) {
    case 'split-left':
      return generateSplitHero(data, analysis, headline, subheadline, ctaPrimary, ctaSecondary, imageUrl, hasImage, 'left');
    case 'split-right':
      return generateSplitHero(data, analysis, headline, subheadline, ctaPrimary, ctaSecondary, imageUrl, hasImage, 'right');
    case 'fullscreen':
      return generateFullscreenHero(data, analysis, headline, subheadline, ctaPrimary, ctaSecondary, imageUrl, hasImage);
    case 'minimal':
      return generateMinimalHero(data, analysis, headline, subheadline, ctaPrimary, ctaSecondary);
    case 'gradient-wave':
      return generateGradientWaveHero(data, analysis, headline, subheadline, ctaPrimary, ctaSecondary, imageUrl, hasImage);
    case 'centered':
    default:
      return generateCenteredHero(data, analysis, headline, subheadline, ctaPrimary, ctaSecondary, imageUrl, hasImage);
  }
}

// Centered Hero (default)
function generateCenteredHero(
  data: SectionData, 
  analysis: IndustryAnalysis, 
  headline: string, 
  subheadline: string, 
  ctaPrimary: string, 
  ctaSecondary: string,
  imageUrl: string | undefined,
  hasImage: boolean
): string {
  const { profile } = analysis;
  
  const heroBackgroundStyle = hasImage 
    ? `background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('${imageUrl}'); background-size: cover; background-position: center;`
    : '';
  
  return `
    <section class="hero hero-centered ${hasImage ? 'hero-with-image' : ''}" id="home" style="${heroBackgroundStyle}">
      <div class="hero-background">
        <div class="hero-gradient"></div>
        ${!hasImage ? '<div class="hero-pattern"></div>' : ''}
      </div>
      <div class="hero-content">
        <div class="hero-badge">${profile.subCategory}</div>
        <h1 class="hero-title">${escapeHtml(headline)}</h1>
        <p class="hero-subtitle">${escapeHtml(subheadline)}</p>
        <div class="hero-cta-group">
          <a href="#contact" class="btn btn-primary btn-lg">${ctaPrimary}</a>
          <a href="#services" class="btn btn-secondary btn-lg">${ctaSecondary}</a>
        </div>
        <div class="hero-trust-signals">
          ${profile.trustSignals.slice(0, 3).map((signal, i) => `
            <div class="trust-item">
              <span class="trust-icon">${getTrustIcon(i)}</span>
              <span class="trust-text">${signal}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="hero-scroll-indicator">
        <span>Scroll</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>`;
}

// Split Hero (image on one side, content on other)
function generateSplitHero(
  data: SectionData, 
  analysis: IndustryAnalysis, 
  headline: string, 
  subheadline: string, 
  ctaPrimary: string, 
  ctaSecondary: string,
  imageUrl: string | undefined,
  hasImage: boolean,
  imagePosition: 'left' | 'right'
): string {
  const { profile } = analysis;
  const isImageLeft = imagePosition === 'left';
  
  const imageHtml = hasImage 
    ? `<img src="${imageUrl}" alt="${data.businessName}" class="hero-split-image" loading="eager">`
    : `<div class="hero-split-placeholder">
        <div class="placeholder-pattern"></div>
        <div class="placeholder-icon">${getIndustryIcon(profile.industry)}</div>
       </div>`;
  
  return `
    <section class="hero hero-split ${isImageLeft ? 'hero-split-image-left' : 'hero-split-image-right'}" id="home">
      <div class="container hero-split-container">
        ${isImageLeft ? `
          <div class="hero-split-media">
            ${imageHtml}
          </div>
        ` : ''}
        <div class="hero-split-content">
          <div class="hero-badge">${profile.subCategory}</div>
          <h1 class="hero-title">${escapeHtml(headline)}</h1>
          <p class="hero-subtitle">${escapeHtml(subheadline)}</p>
          <div class="hero-cta-group">
            <a href="#contact" class="btn btn-primary btn-lg">${ctaPrimary}</a>
            <a href="#services" class="btn btn-secondary btn-lg">${ctaSecondary}</a>
          </div>
          <div class="hero-trust-signals hero-trust-horizontal">
            ${profile.trustSignals.slice(0, 3).map((signal, i) => `
              <div class="trust-item">
                <span class="trust-icon">${getTrustIcon(i)}</span>
                <span class="trust-text">${signal}</span>
              </div>
            `).join('')}
          </div>
        </div>
        ${!isImageLeft ? `
          <div class="hero-split-media">
            ${imageHtml}
          </div>
        ` : ''}
      </div>
    </section>`;
}

// Fullscreen Hero (dramatic full viewport)
function generateFullscreenHero(
  data: SectionData, 
  analysis: IndustryAnalysis, 
  headline: string, 
  subheadline: string, 
  ctaPrimary: string, 
  ctaSecondary: string,
  imageUrl: string | undefined,
  hasImage: boolean
): string {
  const { profile, designTokens } = analysis;
  
  const backgroundStyle = hasImage 
    ? `background-image: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%), url('${imageUrl}'); background-size: cover; background-position: center;`
    : `background: linear-gradient(135deg, ${designTokens.colors.primary} 0%, ${designTokens.colors.secondary} 100%);`;
  
  return `
    <section class="hero hero-fullscreen" id="home" style="${backgroundStyle}">
      <div class="hero-fullscreen-overlay"></div>
      <div class="hero-fullscreen-content">
        <span class="hero-badge hero-badge-light">${profile.subCategory}</span>
        <h1 class="hero-title hero-title-large">${escapeHtml(headline)}</h1>
        <p class="hero-subtitle hero-subtitle-light">${escapeHtml(subheadline)}</p>
        <div class="hero-cta-group hero-cta-centered">
          <a href="#contact" class="btn btn-light btn-xl">${ctaPrimary}</a>
          <a href="#services" class="btn btn-outline-light btn-xl">${ctaSecondary}</a>
        </div>
      </div>
      <div class="hero-scroll-indicator hero-scroll-light">
        <span>Explore</span>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>`;
}

// Minimal Hero (clean, typography-focused)
function generateMinimalHero(
  data: SectionData, 
  analysis: IndustryAnalysis, 
  headline: string, 
  subheadline: string, 
  ctaPrimary: string, 
  ctaSecondary: string
): string {
  const { profile } = analysis;
  
  return `
    <section class="hero hero-minimal" id="home">
      <div class="container">
        <div class="hero-minimal-content">
          <span class="hero-badge hero-badge-minimal">${profile.subCategory}</span>
          <h1 class="hero-title hero-title-minimal">${escapeHtml(headline)}</h1>
          <div class="hero-divider"></div>
          <p class="hero-subtitle hero-subtitle-minimal">${escapeHtml(subheadline)}</p>
          <div class="hero-cta-group hero-cta-minimal">
            <a href="#contact" class="btn btn-primary btn-lg">${ctaPrimary}</a>
            <a href="#services" class="btn btn-text btn-lg">${ctaSecondary} →</a>
          </div>
        </div>
        <div class="hero-stats">
          ${profile.trustSignals.slice(0, 3).map((signal, i) => `
            <div class="hero-stat">
              <span class="hero-stat-value">${getStatValue(i)}</span>
              <span class="hero-stat-label">${signal}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

// Gradient Wave Hero (modern, tech-focused)
function generateGradientWaveHero(
  data: SectionData, 
  analysis: IndustryAnalysis, 
  headline: string, 
  subheadline: string, 
  ctaPrimary: string, 
  ctaSecondary: string,
  imageUrl: string | undefined,
  hasImage: boolean
): string {
  const { profile, designTokens } = analysis;
  
  return `
    <section class="hero hero-gradient-wave" id="home">
      <div class="hero-wave-bg">
        <div class="wave wave-1"></div>
        <div class="wave wave-2"></div>
        <div class="wave wave-3"></div>
      </div>
      <div class="container hero-gradient-container">
        <div class="hero-gradient-content">
          <span class="hero-badge">${profile.subCategory}</span>
          <h1 class="hero-title">${escapeHtml(headline)}</h1>
          <p class="hero-subtitle">${escapeHtml(subheadline)}</p>
          <div class="hero-cta-group">
            <a href="#contact" class="btn btn-primary btn-lg btn-glow">${ctaPrimary}</a>
            <a href="#services" class="btn btn-secondary btn-lg">${ctaSecondary}</a>
          </div>
        </div>
        ${hasImage ? `
          <div class="hero-gradient-visual">
            <div class="hero-image-frame">
              <img src="${imageUrl}" alt="${data.businessName}" class="hero-gradient-image" loading="eager">
            </div>
          </div>
        ` : `
          <div class="hero-gradient-visual">
            <div class="hero-abstract-shape">
              <div class="shape-ring ring-1"></div>
              <div class="shape-ring ring-2"></div>
              <div class="shape-ring ring-3"></div>
              <div class="shape-icon">${getIndustryIcon(profile.industry)}</div>
            </div>
          </div>
        `}
      </div>
      <div class="hero-floating-badges">
        ${profile.trustSignals.slice(0, 2).map((signal, i) => `
          <div class="floating-badge floating-badge-${i + 1}">
            <span class="floating-badge-icon">${getTrustIcon(i)}</span>
            <span class="floating-badge-text">${signal}</span>
          </div>
        `).join('')}
      </div>
    </section>`;
}

// Helper function to get stat values for minimal hero
function getStatValue(index: number): string {
  const values = ['10+', '500+', '98%', '24/7', '15+', '1000+'];
  return values[index % values.length];
}

// Helper function to get industry-specific icon
function getIndustryIcon(industry: string): string {
  const icons: Record<string, string> = {
    restaurant: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 11h18M12 11v10M5.5 11V7a4.5 4.5 0 019 0v4M18.5 11V7a4.5 4.5 0 00-3-4.24"/></svg>`,
    legal: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v18M3 9l9-6 9 6M3 9v10a2 2 0 002 2h14a2 2 0 002-2V9"/></svg>`,
    healthcare: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 6v12M6 12h12M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    technology: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 20l4-16M18 8l4 4-4 4M6 16l-4-4 4-4"/></svg>`,
    fitness: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6.5 6.5L17.5 17.5M6.5 17.5L17.5 6.5M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,
    realestate: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>`,
    creative: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 19l-7-7 7-7 7 7-7 7z"/><path d="M12 12l7-7M12 12l-7 7"/></svg>`,
    education: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14v7M5 9v7l7 4 7-4V9"/></svg>`,
    ecommerce: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6h15l-1.5 9H7.5L6 6z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L4 3H1"/></svg>`,
    consulting: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20V10M6 20V4M18 20v-6"/></svg>`,
  };
  return icons[industry] || icons.consulting;
}

function generateServicesSection(data: SectionData, analysis: IndustryAnalysis): string {
  const { profile } = analysis;
  const layout = data.layoutVariants?.services || 'grid-cards';
  
  // Use AI-generated content if available
  const aiServices = data.aiContent?.services;
  const headline = aiServices?.headline || 'Our Services';
  const subheadline = aiServices?.subheadline || 'Professional solutions tailored to your needs';
  
  // Map services with AI descriptions if available
  const servicesWithDescriptions = data.services.map((service, i) => {
    const aiItem = aiServices?.items?.[i];
    return {
      title: service,
      description: aiItem?.description || `Professional ${service.toLowerCase()} services designed to meet your specific requirements and exceed expectations.`,
      icon: aiItem?.icon,
    };
  });
  
  // Generate layout-specific services content
  let servicesContent = '';
  
  switch (layout) {
    case 'horizontal-cards':
      servicesContent = `
        <div class="services-horizontal">
          ${servicesWithDescriptions.map((service, i) => `
            <div class="service-horizontal-card" style="--delay: ${i * 0.1}s">
              <div class="service-horizontal-icon">${getServiceIcon(i, profile.industry)}</div>
              <div class="service-horizontal-content">
                <h3 class="service-title">${escapeHtml(service.title)}</h3>
                <p class="service-description">${escapeHtml(service.description)}</p>
              </div>
              <a href="#contact" class="service-horizontal-arrow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          `).join('')}
        </div>`;
      break;
      
    case 'icon-list':
      servicesContent = `
        <div class="services-icon-list">
          ${servicesWithDescriptions.map((service, i) => `
            <div class="service-list-item" style="--delay: ${i * 0.05}s">
              <div class="service-list-icon">${getServiceIcon(i, profile.industry)}</div>
              <div class="service-list-content">
                <h3 class="service-list-title">${escapeHtml(service.title)}</h3>
                <p class="service-list-description">${escapeHtml(service.description)}</p>
                <a href="#contact" class="service-list-link">Learn more →</a>
              </div>
            </div>
          `).join('')}
        </div>`;
      break;
      
    case 'alternating':
      servicesContent = `
        <div class="services-alternating">
          ${servicesWithDescriptions.map((service, i) => `
            <div class="service-alternating-item ${i % 2 === 1 ? 'service-alternating-reverse' : ''}" style="--delay: ${i * 0.15}s">
              <div class="service-alternating-visual">
                <div class="service-alternating-icon">${getServiceIcon(i, profile.industry)}</div>
                <span class="service-number">0${i + 1}</span>
              </div>
              <div class="service-alternating-content">
                <h3 class="service-title">${escapeHtml(service.title)}</h3>
                <p class="service-description">${escapeHtml(service.description)}</p>
                <a href="#contact" class="btn btn-outline btn-sm">Get Started</a>
              </div>
            </div>
          `).join('')}
        </div>`;
      break;
      
    case 'masonry':
      servicesContent = `
        <div class="services-masonry">
          ${servicesWithDescriptions.map((service, i) => `
            <div class="service-masonry-card service-masonry-${(i % 3) + 1}" style="--delay: ${i * 0.1}s">
              <div class="service-masonry-header">
                <div class="service-icon">${getServiceIcon(i, profile.industry)}</div>
                <span class="service-tag">Service</span>
              </div>
              <h3 class="service-title">${escapeHtml(service.title)}</h3>
              <p class="service-description">${escapeHtml(service.description)}</p>
              <div class="service-masonry-footer">
                <a href="#contact" class="service-link">
                  Explore
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </div>
          `).join('')}
        </div>`;
      break;
      
    case 'grid-cards':
    default:
      servicesContent = `
        <div class="services-grid">
          ${servicesWithDescriptions.map((service, i) => `
            <div class="service-card" style="--delay: ${i * 0.1}s">
              <div class="service-icon">${getServiceIcon(i, profile.industry)}</div>
              <h3 class="service-title">${escapeHtml(service.title)}</h3>
              <p class="service-description">${escapeHtml(service.description)}</p>
              <a href="#contact" class="service-link">
                Learn More
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          `).join('')}
        </div>`;
      break;
  }
  
  return `
    <section class="services-section services-layout-${layout}" id="services">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">What We Offer</span>
          <h2 class="section-title">${escapeHtml(headline)}</h2>
          <p class="section-subtitle">${escapeHtml(subheadline)}</p>
        </div>
        ${servicesContent}
      </div>
    </section>`;
}

function generateFeaturedMenuSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="featured-menu-section" id="menu">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Our Menu</span>
          <h2 class="section-title">Featured Dishes</h2>
          <p class="section-subtitle">Crafted with the finest ingredients</p>
        </div>
        <div class="menu-grid">
          ${data.services.slice(0, 6).map((item, i) => `
            <div class="menu-item" style="--delay: ${i * 0.1}s">
              <div class="menu-item-image" style="background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-secondary) 100%);">
                ${getFoodIcon()}
              </div>
              <div class="menu-item-content">
                <h3 class="menu-item-title">${escapeHtml(item)}</h3>
                <p class="menu-item-description">Expertly prepared with locally sourced ingredients</p>
                <span class="menu-item-price">Market Price</span>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="menu-cta">
          <a href="#contact" class="btn btn-primary btn-lg">View Full Menu</a>
        </div>
      </div>
    </section>`;
}

function generateAboutStorySection(data: SectionData, analysis: IndustryAnalysis): string {
  const { contentSuggestions } = analysis;
  
  return `
    <section class="about-story-section" id="about">
      <div class="container">
        <div class="about-story-grid">
          <div class="about-story-image">
            <div class="image-frame">
              <div class="image-placeholder" style="background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);">
                ${getStoryIcon()}
              </div>
            </div>
            <div class="experience-badge">
              <span class="experience-number">10+</span>
              <span class="experience-label">Years of Excellence</span>
            </div>
          </div>
          <div class="about-story-content">
            <span class="section-badge">Our Story</span>
            <h2 class="section-title">A Passion for Excellence</h2>
            <p class="about-story-text">${escapeHtml(data.about || contentSuggestions.aboutIntro)}</p>
            <div class="about-features">
              <div class="about-feature">
                <span class="about-feature-icon">✓</span>
                <span>Commitment to Quality</span>
              </div>
              <div class="about-feature">
                <span class="about-feature-icon">✓</span>
                <span>Customer Satisfaction</span>
              </div>
              <div class="about-feature">
                <span class="about-feature-icon">✓</span>
                <span>Professional Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function generateFullMenuSection(data: SectionData, analysis: IndustryAnalysis): string {
  // For restaurant full menu
  return generateServicesSection(data, analysis);
}

function generatePracticeAreasSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="practice-areas-section" id="practice-areas">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Expertise</span>
          <h2 class="section-title">Practice Areas</h2>
          <p class="section-subtitle">Comprehensive legal representation across multiple disciplines</p>
        </div>
        <div class="practice-areas-grid">
          ${data.services.map((area, i) => `
            <div class="practice-area-card" style="--delay: ${i * 0.1}s">
              <div class="practice-area-icon">${getLegalIcon(i)}</div>
              <h3 class="practice-area-title">${escapeHtml(area)}</h3>
              <p class="practice-area-description">Expert legal counsel and representation in ${area.toLowerCase()} matters.</p>
              <a href="#contact" class="practice-area-link">Consult Now →</a>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generateAttorneyProfilesSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateTeamSection(data, analysis);
}

function generateCaseResultsSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="case-results-section" id="results">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Track Record</span>
          <h2 class="section-title">Proven Results</h2>
          <p class="section-subtitle">Our commitment to excellence speaks through our outcomes</p>
        </div>
        <div class="results-grid">
          <div class="result-card">
            <span class="result-number">$50M+</span>
            <span class="result-label">Recovered for Clients</span>
          </div>
          <div class="result-card">
            <span class="result-number">500+</span>
            <span class="result-label">Cases Won</span>
          </div>
          <div class="result-card">
            <span class="result-number">98%</span>
            <span class="result-label">Success Rate</span>
          </div>
          <div class="result-card">
            <span class="result-number">25+</span>
            <span class="result-label">Years Experience</span>
          </div>
        </div>
      </div>
    </section>`;
}

function generateFeaturesSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="features-section" id="features">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Features</span>
          <h2 class="section-title">Why Choose Us</h2>
          <p class="section-subtitle">Powerful features designed for your success</p>
        </div>
        <div class="features-grid">
          ${data.services.map((feature, i) => `
            <div class="feature-card" style="--delay: ${i * 0.1}s">
              <div class="feature-icon">${getTechIcon(i)}</div>
              <h3 class="feature-title">${escapeHtml(feature)}</h3>
              <p class="feature-description">Innovative solutions that drive measurable results for your business.</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generateHowItWorksSection(data: SectionData, analysis: IndustryAnalysis): string {
  const steps = [
    { title: 'Discovery', description: 'We learn about your needs and goals' },
    { title: 'Strategy', description: 'We create a customized plan for success' },
    { title: 'Execution', description: 'We implement with precision and care' },
    { title: 'Results', description: 'We deliver measurable outcomes' },
  ];

  return `
    <section class="how-it-works-section" id="how-it-works">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Process</span>
          <h2 class="section-title">How It Works</h2>
          <p class="section-subtitle">A simple, proven process for success</p>
        </div>
        <div class="steps-grid">
          ${steps.map((step, i) => `
            <div class="step-card" style="--delay: ${i * 0.15}s">
              <div class="step-number">${i + 1}</div>
              <h3 class="step-title">${step.title}</h3>
              <p class="step-description">${step.description}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generatePricingSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="pricing-section" id="pricing">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Pricing</span>
          <h2 class="section-title">Simple, Transparent Pricing</h2>
          <p class="section-subtitle">Choose the plan that works for you</p>
        </div>
        <div class="pricing-grid">
          <div class="pricing-card">
            <h3 class="pricing-tier">Starter</h3>
            <div class="pricing-price">
              <span class="price-amount">$49</span>
              <span class="price-period">/month</span>
            </div>
            <ul class="pricing-features">
              <li>Core Features</li>
              <li>Email Support</li>
              <li>Basic Analytics</li>
            </ul>
            <a href="#contact" class="btn btn-secondary btn-block">Get Started</a>
          </div>
          <div class="pricing-card pricing-featured">
            <div class="pricing-badge">Most Popular</div>
            <h3 class="pricing-tier">Professional</h3>
            <div class="pricing-price">
              <span class="price-amount">$99</span>
              <span class="price-period">/month</span>
            </div>
            <ul class="pricing-features">
              <li>All Starter Features</li>
              <li>Priority Support</li>
              <li>Advanced Analytics</li>
              <li>Custom Integrations</li>
            </ul>
            <a href="#contact" class="btn btn-primary btn-block">Get Started</a>
          </div>
          <div class="pricing-card">
            <h3 class="pricing-tier">Enterprise</h3>
            <div class="pricing-price">
              <span class="price-amount">Custom</span>
            </div>
            <ul class="pricing-features">
              <li>All Pro Features</li>
              <li>Dedicated Support</li>
              <li>Custom Development</li>
              <li>SLA Guarantee</li>
            </ul>
            <a href="#contact" class="btn btn-secondary btn-block">Contact Us</a>
          </div>
        </div>
      </div>
    </section>`;
}

function generateProgramsSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateServicesSection(data, analysis);
}

function generateTrainersSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateTeamSection(data, analysis);
}

function generateScheduleSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="schedule-section" id="schedule">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Schedule</span>
          <h2 class="section-title">Class Schedule</h2>
          <p class="section-subtitle">Find the perfect time for your workout</p>
        </div>
        <div class="schedule-info">
          <p>Contact us for our current class schedule and availability.</p>
          <a href="#contact" class="btn btn-primary">View Schedule</a>
        </div>
      </div>
    </section>`;
}

function generateTeamSection(data: SectionData, analysis: IndustryAnalysis): string {
  const { profile } = analysis;
  const teamTitle = profile.industry === 'legal' ? 'Our Attorneys' : 
                    profile.industry === 'fitness' ? 'Our Trainers' :
                    profile.industry === 'healthcare' ? 'Our Team' : 'Meet Our Team';

  return `
    <section class="team-section" id="team">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Our Team</span>
          <h2 class="section-title">${teamTitle}</h2>
          <p class="section-subtitle">Dedicated professionals committed to excellence</p>
        </div>
        <div class="team-grid">
          ${[1, 2, 3].map(i => `
            <div class="team-card" style="--delay: ${i * 0.1}s">
              <div class="team-avatar">
                ${getAvatarIcon()}
              </div>
              <h3 class="team-name">Team Member ${i}</h3>
              <p class="team-role">Professional</p>
              <p class="team-bio">Dedicated to providing exceptional service and expertise.</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generatePortfolioGridSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="portfolio-section" id="portfolio">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Portfolio</span>
          <h2 class="section-title">Our Work</h2>
          <p class="section-subtitle">A showcase of our creative excellence</p>
        </div>
        <div class="portfolio-grid">
          ${[1, 2, 3, 4, 5, 6].map(i => `
            <div class="portfolio-item" style="--delay: ${i * 0.1}s">
              <div class="portfolio-image" style="background: linear-gradient(${135 + i * 30}deg, var(--color-primary) 0%, var(--color-accent) 100%);">
                ${getProjectIcon()}
              </div>
              <div class="portfolio-overlay">
                <h3 class="portfolio-title">Project ${i}</h3>
                <p class="portfolio-category">${data.services[i % data.services.length] || 'Creative Work'}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generateFeaturedListingsSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="listings-section" id="listings">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Featured</span>
          <h2 class="section-title">Featured Properties</h2>
          <p class="section-subtitle">Handpicked homes for every lifestyle</p>
        </div>
        <div class="listings-grid">
          ${[1, 2, 3].map(i => `
            <div class="listing-card" style="--delay: ${i * 0.15}s">
              <div class="listing-image" style="background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-secondary) 100%);">
                ${getHomeIcon()}
                <div class="listing-badge">Featured</div>
              </div>
              <div class="listing-content">
                <h3 class="listing-title">Beautiful Property ${i}</h3>
                <p class="listing-address">Prime Location</p>
                <div class="listing-details">
                  <span>3 Beds</span>
                  <span>2 Baths</span>
                  <span>1,500 sqft</span>
                </div>
                <div class="listing-footer">
                  <span class="listing-price">Contact for Price</span>
                  <a href="#contact" class="btn btn-primary btn-sm">View Details</a>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generateMarketStatsSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="market-stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-number">200+</span>
            <span class="stat-label">Homes Sold</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">$50M+</span>
            <span class="stat-label">Total Sales</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">15+</span>
            <span class="stat-label">Years Experience</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">98%</span>
            <span class="stat-label">Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>`;
}

function generateFeaturedProductsSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="products-section" id="products">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Shop</span>
          <h2 class="section-title">Featured Products</h2>
          <p class="section-subtitle">Discover our curated collection</p>
        </div>
        <div class="products-grid">
          ${data.services.slice(0, 4).map((product, i) => `
            <div class="product-card" style="--delay: ${i * 0.1}s">
              <div class="product-image" style="background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-primary-light) 100%);">
                ${getProductIcon()}
              </div>
              <div class="product-content">
                <h3 class="product-title">${escapeHtml(product)}</h3>
                <p class="product-price">Shop Now</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generateCategoriesSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateServicesSection(data, analysis);
}

function generateBestsellersSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateFeaturedProductsSection(data, analysis);
}

function generateProcessSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateHowItWorksSection(data, analysis);
}

function generateCaseStudiesSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="case-studies-section" id="case-studies">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Success Stories</span>
          <h2 class="section-title">Case Studies</h2>
          <p class="section-subtitle">Real results for real clients</p>
        </div>
        <div class="case-studies-grid">
          ${[1, 2].map(i => `
            <div class="case-study-card" style="--delay: ${i * 0.15}s">
              <div class="case-study-image" style="background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);">
                ${getChartIcon()}
              </div>
              <div class="case-study-content">
                <span class="case-study-category">Client Success</span>
                <h3 class="case-study-title">Transformation Story ${i}</h3>
                <p class="case-study-excerpt">Discover how we helped achieve remarkable results through strategic solutions.</p>
                <a href="#contact" class="case-study-link">Read More →</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generateTestimonialsSection(data: SectionData, analysis: IndustryAnalysis): string {
  const { profile } = analysis;
  const layout = data.layoutVariants?.testimonials || 'carousel';
  
  // Use AI-generated testimonials if available
  const aiTestimonials = data.aiContent?.testimonials;
  const headline = aiTestimonials?.headline || 'What Our Clients Say';
  
  const testimonials = aiTestimonials?.items?.length 
    ? aiTestimonials.items.slice(0, 3)
    : [
        { quote: `Exceptional service from start to finish. ${data.businessName} exceeded our expectations in every way.`, author: 'Sarah Johnson', role: 'CEO', company: 'Tech Corp' },
        { quote: `Professional, reliable, and truly dedicated to their clients. Highly recommended!`, author: 'Michael Chen', role: 'Founder', company: 'StartupXYZ' },
        { quote: `Working with ${data.businessName} was a game-changer for our business. Outstanding results!`, author: 'Emily Rodriguez', role: 'Director', company: 'Growth Inc' },
      ];
  
  // Get testimonial background images if available
  const testimonialImages = data.stockImages?.testimonials || [];
  
  // Generate layout-specific content
  let testimonialsContent = '';
  
  switch (layout) {
    case 'single-featured':
      const featured = testimonials[0];
      testimonialsContent = `
        <div class="testimonial-featured">
          <div class="testimonial-featured-content">
            <div class="testimonial-quote-mark">❝</div>
            <p class="testimonial-featured-text">"${escapeHtml(featured.quote)}"</p>
            <div class="testimonial-featured-author">
              <div class="testimonial-avatar testimonial-avatar-lg" ${testimonialImages[0] ? `style="background-image: url('${testimonialImages[0].urlThumb}'); background-size: cover;"` : ''}>${!testimonialImages[0] ? getAvatarIcon() : ''}</div>
              <div class="testimonial-info">
                <span class="testimonial-name">${escapeHtml(featured.author)}</span>
                <span class="testimonial-role">${escapeHtml(featured.role)}${featured.company ? `, ${escapeHtml(featured.company)}` : ''}</span>
              </div>
              <div class="testimonial-rating testimonial-rating-lg">★★★★★</div>
            </div>
          </div>
          <div class="testimonial-mini-grid">
            ${testimonials.slice(1).map((t, i) => `
              <div class="testimonial-mini-card">
                <div class="testimonial-rating">★★★★★</div>
                <p class="testimonial-mini-text">"${escapeHtml(t.quote.substring(0, 100))}..."</p>
                <span class="testimonial-mini-author">— ${escapeHtml(t.author)}</span>
              </div>
            `).join('')}
          </div>
        </div>`;
      break;
      
    case 'stacked':
      testimonialsContent = `
        <div class="testimonials-stacked">
          ${testimonials.map((t, i) => `
            <div class="testimonial-stacked-card" style="--delay: ${i * 0.15}s">
              <div class="testimonial-stacked-left">
                <div class="testimonial-avatar" ${testimonialImages[i] ? `style="background-image: url('${testimonialImages[i].urlThumb}'); background-size: cover;"` : ''}>${!testimonialImages[i] ? getAvatarIcon() : ''}</div>
                <div class="testimonial-rating-vertical">★★★★★</div>
              </div>
              <div class="testimonial-stacked-content">
                <p class="testimonial-text">"${escapeHtml(t.quote)}"</p>
                <div class="testimonial-info">
                  <span class="testimonial-name">${escapeHtml(t.author)}</span>
                  <span class="testimonial-role">${escapeHtml(t.role)}${t.company ? `, ${escapeHtml(t.company)}` : ''}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>`;
      break;
      
    case 'minimal-quotes':
      testimonialsContent = `
        <div class="testimonials-minimal">
          ${testimonials.map((t, i) => `
            <div class="testimonial-minimal-item" style="--delay: ${i * 0.1}s">
              <blockquote class="testimonial-minimal-quote">
                "${escapeHtml(t.quote)}"
              </blockquote>
              <cite class="testimonial-minimal-cite">
                <strong>${escapeHtml(t.author)}</strong>
                <span>${escapeHtml(t.role)}${t.company ? `, ${escapeHtml(t.company)}` : ''}</span>
              </cite>
            </div>
          `).join('')}
        </div>`;
      break;
      
    case 'grid':
      testimonialsContent = `
        <div class="testimonials-grid">
          ${testimonials.map((t, i) => `
            <div class="testimonial-card" style="--delay: ${i * 0.1}s">
              <div class="testimonial-rating">★★★★★</div>
              <p class="testimonial-text">"${escapeHtml(t.quote)}"</p>
              <div class="testimonial-author">
                <div class="testimonial-avatar" ${testimonialImages[i] ? `style="background-image: url('${testimonialImages[i].urlThumb}'); background-size: cover;"` : ''}>${!testimonialImages[i] ? getAvatarIcon() : ''}</div>
                <div class="testimonial-info">
                  <span class="testimonial-name">${escapeHtml(t.author)}</span>
                  <span class="testimonial-role">${escapeHtml(t.role)}${t.company ? `, ${escapeHtml(t.company)}` : ''}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>`;
      break;
      
    case 'carousel':
    default:
      testimonialsContent = `
        <div class="testimonials-carousel" data-testimonial-carousel>
          <div class="testimonials-carousel-track">
            ${testimonials.map((t, i) => `
              <div class="testimonial-slide ${i === 0 ? 'active' : ''}" data-slide="${i}">
                <div class="testimonial-card testimonial-card-carousel">
                  <div class="testimonial-rating">★★★★★</div>
                  <p class="testimonial-text">"${escapeHtml(t.quote)}"</p>
                  <div class="testimonial-author">
                    <div class="testimonial-avatar" ${testimonialImages[i] ? `style="background-image: url('${testimonialImages[i].urlThumb}'); background-size: cover;"` : ''}>${!testimonialImages[i] ? getAvatarIcon() : ''}</div>
                    <div class="testimonial-info">
                      <span class="testimonial-name">${escapeHtml(t.author)}</span>
                      <span class="testimonial-role">${escapeHtml(t.role)}${t.company ? `, ${escapeHtml(t.company)}` : ''}</span>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="testimonials-carousel-nav">
            <button class="carousel-prev" aria-label="Previous testimonial">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div class="carousel-dots">
              ${testimonials.map((_, i) => `<button class="carousel-dot ${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="Go to testimonial ${i + 1}"></button>`).join('')}
            </div>
            <button class="carousel-next" aria-label="Next testimonial">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>`;
      break;
  }
  
  return `
    <section class="testimonials-section testimonials-layout-${layout}" id="testimonials">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Testimonials</span>
          <h2 class="section-title">${escapeHtml(headline)}</h2>
          <p class="section-subtitle">Real stories from satisfied customers</p>
        </div>
        ${testimonialsContent}
      </div>
    </section>`;
}

function generateAboutSection(data: SectionData, analysis: IndustryAnalysis): string {
  const { contentSuggestions } = analysis;
  
  // Use AI-generated content if available
  const aiAbout = data.aiContent?.about;
  const headline = aiAbout?.headline || 'Who We Are';
  const paragraphs = aiAbout?.paragraphs || [data.about || contentSuggestions.aboutIntro];
  const stats = aiAbout?.stats || [
    { value: '10+', label: 'Years Experience' },
    { value: '500+', label: 'Happy Clients' },
    { value: '100%', label: 'Satisfaction' },
  ];
  
  // Use about stock image if available
  const aboutImage = data.stockImages?.about;
  
  return `
    <section class="about-section" id="about">
      <div class="container">
        <div class="about-grid">
          <div class="about-content">
            <span class="section-badge">About Us</span>
            <h2 class="section-title">${escapeHtml(headline)}</h2>
            ${paragraphs.map(p => `<p class="about-text">${escapeHtml(p)}</p>`).join('')}
            <div class="about-stats">
              ${stats.slice(0, 3).map(stat => `
                <div class="about-stat">
                  <span class="stat-number">${escapeHtml(stat.value)}</span>
                  <span class="stat-label">${escapeHtml(stat.label)}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="about-image">
            <div class="image-frame">
              ${aboutImage 
                ? `<img src="${aboutImage.url}" alt="${escapeHtml(aboutImage.alt)}" class="about-img" loading="lazy" />`
                : `<div class="image-placeholder" style="background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);">
                    ${getBuildingIcon()}
                  </div>`
              }
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function generateAboutBrandSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateAboutSection(data, analysis);
}

function generateAboutAgentSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateAboutSection(data, analysis);
}

function generateLocationSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="location-section" id="location">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Visit Us</span>
          <h2 class="section-title">Our Location</h2>
          <p class="section-subtitle">We'd love to see you</p>
        </div>
        <div class="location-content">
          <div class="location-map" style="background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-primary-light) 100%);">
            ${getMapIcon()}
            <p>Map Coming Soon</p>
          </div>
          <div class="location-info">
            <div class="location-detail">
              <span class="location-icon">${getLocationPinIcon()}</span>
              <span>${escapeHtml(data.contactInfo.address || 'Contact us for address')}</span>
            </div>
            <div class="location-detail">
              <span class="location-icon">${getPhoneIcon()}</span>
              <span>${escapeHtml(data.contactInfo.phone || 'Contact us for phone')}</span>
            </div>
            <div class="location-detail">
              <span class="location-icon">${getEmailIcon()}</span>
              <span>${escapeHtml(data.contactInfo.email || 'Contact us for email')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function generateContactSection(data: SectionData, analysis: IndustryAnalysis): string {
  const { profile, contentSuggestions } = analysis;
  const cta = contentSuggestions.ctaButtons[0];

  // Use Formspree for form submissions - generates a unique action URL
  // Users can replace 'your-form-id' with their actual Formspree ID
  const formAction = 'https://formspree.io/f/YOUR_FORMSPREE_ID';
  
  return `
    <section class="contact-section" id="contact">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <span class="section-badge">Contact</span>
            <h2 class="section-title">Get In Touch</h2>
            <p class="contact-text">We'd love to hear from you. Reach out and let's start a conversation.</p>
            <div class="contact-details">
              ${data.contactInfo.email ? `
                <div class="contact-item">
                  ${getEmailIcon()}
                  <a href="mailto:${escapeHtml(data.contactInfo.email)}">${escapeHtml(data.contactInfo.email)}</a>
                </div>
              ` : ''}
              ${data.contactInfo.phone ? `
                <div class="contact-item">
                  ${getPhoneIcon()}
                  <a href="tel:${escapeHtml(data.contactInfo.phone.replace(/[^0-9+]/g, ''))}">${escapeHtml(data.contactInfo.phone)}</a>
                </div>
              ` : ''}
              ${data.contactInfo.address ? `
                <div class="contact-item">
                  ${getLocationPinIcon()}
                  <span>${escapeHtml(data.contactInfo.address)}</span>
                </div>
              ` : ''}
              ${data.contactInfo.hours ? `
                <div class="contact-item">
                  ${getClockIcon()}
                  <span>${escapeHtml(data.contactInfo.hours)}</span>
                </div>
              ` : ''}
            </div>
          </div>
          <div class="contact-form-container">
            <form class="contact-form" id="contact-form" action="${formAction}" method="POST" data-form="contact">
              <div class="form-group">
                <label for="name">Your Name</label>
                <input type="text" id="name" name="name" required placeholder="John Doe">
              </div>
              <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" required placeholder="john@example.com">
              </div>
              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" placeholder="(555) 123-4567">
              </div>
              <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" name="message" rows="5" required placeholder="How can we help you?"></textarea>
              </div>
              <input type="hidden" name="_subject" value="New contact from ${escapeHtml(data.businessName)} website">
              <button type="submit" class="btn btn-primary btn-block">${cta.primary}</button>
              <div class="form-feedback" aria-live="polite"></div>
            </form>
          </div>
        </div>
      </div>
    </section>`;
}

function generateReservationCtaSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="cta-section reservation-cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Ready to Experience Something Special?</h2>
          <p class="cta-text">Reserve your table today and let us create an unforgettable dining experience for you.</p>
          <div class="cta-buttons">
            <a href="#contact" class="btn btn-primary btn-lg">Reserve a Table</a>
            <a href="tel:${data.contactInfo.phone || ''}" class="btn btn-secondary btn-lg">Call Us</a>
          </div>
        </div>
      </div>
    </section>`;
}

function generateFreeConsultationSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="cta-section consultation-cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Schedule Your Free Consultation</h2>
          <p class="cta-text">Get expert legal advice with no obligation. We're here to help you understand your options.</p>
          <a href="#contact" class="btn btn-primary btn-lg">Get Free Consultation</a>
        </div>
      </div>
    </section>`;
}

function generateTrialCtaSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="cta-section trial-cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Start Your Transformation Today</h2>
          <p class="cta-text">Join our community and take the first step towards your fitness goals.</p>
          <a href="#contact" class="btn btn-primary btn-lg">Claim Your Free Trial</a>
        </div>
      </div>
    </section>`;
}

function generateConsultationCtaSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Ready to Get Started?</h2>
          <p class="cta-text">Let's discuss how we can help you achieve your goals.</p>
          <a href="#contact" class="btn btn-primary btn-lg">Book a Consultation</a>
        </div>
      </div>
    </section>`;
}

function generateCtaSection(data: SectionData, analysis: IndustryAnalysis): string {
  const { contentSuggestions } = analysis;
  const cta = contentSuggestions.ctaButtons[0];
  
  // Use AI-generated CTA content if available
  const aiCta = data.aiContent?.cta;
  const headline = aiCta?.headline || 'Ready to Get Started?';
  const subheadline = aiCta?.subheadline || 'Take the next step and discover what we can do for you.';
  const buttonText = aiCta?.buttonText || cta.primary;

  return `
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">${escapeHtml(headline)}</h2>
          <p class="cta-text">${escapeHtml(subheadline)}</p>
          <div class="cta-buttons">
            <a href="#contact" class="btn btn-primary btn-lg">${escapeHtml(buttonText)}</a>
            <a href="#about" class="btn btn-secondary btn-lg">${cta.secondary}</a>
          </div>
        </div>
      </div>
    </section>`;
}

function generateAppointmentSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="cta-section appointment-cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Book Your Appointment</h2>
          <p class="cta-text">Your health is our priority. Schedule your visit today.</p>
          <a href="#contact" class="btn btn-primary btn-lg">Book Appointment</a>
        </div>
      </div>
    </section>`;
}

function generatePatientInfoSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="info-section" id="patient-info">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Patient Resources</span>
          <h2 class="section-title">Patient Information</h2>
          <p class="section-subtitle">Everything you need to know</p>
        </div>
        <div class="info-grid">
          <div class="info-card">
            <h3>New Patients</h3>
            <p>Welcome! We look forward to meeting you. Please arrive 15 minutes early.</p>
          </div>
          <div class="info-card">
            <h3>Insurance</h3>
            <p>We accept most major insurance plans. Contact us to verify coverage.</p>
          </div>
          <div class="info-card">
            <h3>Hours</h3>
            <p>Monday - Friday: 9am - 5pm<br>Saturday: By appointment</p>
          </div>
        </div>
      </div>
    </section>`;
}

function generateInsuranceSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generatePatientInfoSection(data, analysis);
}

function generateInstructorsSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateTeamSection(data, analysis);
}

function generateSuccessStoriesSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateTestimonialsSection(data, analysis);
}

function generateEnrollmentSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="cta-section enrollment-cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Start Your Learning Journey</h2>
          <p class="cta-text">Enroll now and unlock your potential with our expert-led programs.</p>
          <a href="#contact" class="btn btn-primary btn-lg">Enroll Today</a>
        </div>
      </div>
    </section>`;
}

function generateFaqSection(data: SectionData, analysis: IndustryAnalysis): string {
  // Use AI-generated FAQ content if available
  const aiFaq = data.aiContent?.faq;
  const headline = aiFaq?.headline || 'Common Questions';
  const faqItems = aiFaq?.items?.length 
    ? aiFaq.items
    : [
        { question: 'What services do you offer?', answer: `We offer a comprehensive range of services tailored to your needs. Contact us to learn more about how we can help you.` },
        { question: 'How can I get started?', answer: `Getting started is easy! Simply reach out through our contact form or give us a call, and we'll guide you through the process.` },
        { question: 'What makes you different?', answer: `Our commitment to excellence, personalized approach, and proven track record set us apart. We're dedicated to your success.` },
      ];
  
  return `
    <section class="faq-section" id="faq">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">FAQ</span>
          <h2 class="section-title">${escapeHtml(headline)}</h2>
          <p class="section-subtitle">Find answers to frequently asked questions</p>
        </div>
        <div class="faq-list">
          ${faqItems.map(item => `
            <div class="faq-item">
              <button class="faq-question">${escapeHtml(item.question)}</button>
              <div class="faq-answer">
                <p>${escapeHtml(item.answer)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generateNewsletterSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="newsletter-section">
      <div class="container">
        <div class="newsletter-content">
          <h2 class="newsletter-title">Stay Updated</h2>
          <p class="newsletter-text">Subscribe to our newsletter for exclusive updates and offers.</p>
          <form class="newsletter-form">
            <input type="email" placeholder="Enter your email" required>
            <button type="submit" class="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
    </section>`;
}

function generateIntegrationsSection(data: SectionData, analysis: IndustryAnalysis): string {
  return `
    <section class="integrations-section" id="integrations">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Integrations</span>
          <h2 class="section-title">Works With Your Tools</h2>
          <p class="section-subtitle">Seamlessly connect with your favorite platforms</p>
        </div>
        <div class="integrations-grid">
          ${[1, 2, 3, 4, 5, 6].map(i => `
            <div class="integration-card" style="--delay: ${i * 0.1}s">
              ${getIntegrationIcon()}
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;
}

function generateReviewsSection(data: SectionData, analysis: IndustryAnalysis): string {
  return generateTestimonialsSection(data, analysis);
}

function generateFooterSection(data: SectionData, analysis: IndustryAnalysis): string {
  const year = new Date().getFullYear();
  
  // Use AI-generated footer content if available
  const aiFooter = data.aiContent?.footer;
  const tagline = aiFooter?.tagline || data.tagline || 'Excellence in everything we do';
  const copyright = aiFooter?.copyright || `© ${year} ${data.businessName}. All rights reserved.`;
  
  // Social links HTML
  const socialLinks = data.socialLinks;
  const hasSocialLinks = socialLinks && (socialLinks.facebook || socialLinks.twitter || socialLinks.instagram || socialLinks.linkedin || socialLinks.youtube);
  
  const socialLinksHtml = hasSocialLinks ? `
    <div class="footer-social">
      <h4>Follow Us</h4>
      <div class="social-icons">
        ${socialLinks?.facebook ? `<a href="${escapeHtml(socialLinks.facebook)}" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>` : ''}
        ${socialLinks?.twitter ? `<a href="${escapeHtml(socialLinks.twitter)}" target="_blank" rel="noopener noreferrer" aria-label="Twitter" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>` : ''}
        ${socialLinks?.instagram ? `<a href="${escapeHtml(socialLinks.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>` : ''}
        ${socialLinks?.linkedin ? `<a href="${escapeHtml(socialLinks.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>` : ''}
        ${socialLinks?.youtube ? `<a href="${escapeHtml(socialLinks.youtube)}" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="social-icon"><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>` : ''}
      </div>
    </div>
  ` : '';
  
  // Image credits - collect all stock image attributions
  const imageCredits: string[] = [];
  
  // Helper to create attribution text
  const makeAttribution = (img: { photographer?: string; photographerUrl?: string } | undefined) => {
    if (!img?.photographer) return null;
    return img.photographerUrl 
      ? `<a href="${escapeHtml(img.photographerUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(img.photographer)}</a>` 
      : escapeHtml(img.photographer);
  };
  
  const heroCredit = makeAttribution(data.stockImages?.hero);
  if (heroCredit) imageCredits.push(heroCredit);
  
  const aboutCredit = makeAttribution(data.stockImages?.about);
  if (aboutCredit && aboutCredit !== heroCredit) imageCredits.push(aboutCredit);
  
  // Collect unique photographer credits from testimonials
  if (data.stockImages?.testimonials) {
    data.stockImages.testimonials.forEach((img: { photographer?: string; photographerUrl?: string }) => {
      const credit = makeAttribution(img);
      if (credit && !imageCredits.includes(credit)) imageCredits.push(credit);
    });
  }
  
  const imageCreditsHtml = imageCredits.length > 0 ? `
    <div class="image-credits">
      <small>Photos: ${imageCredits.slice(0, 3).join(' • ')}${imageCredits.length > 3 ? ` and ${imageCredits.length - 3} more via Unsplash` : ' via Unsplash'}</small>
    </div>
  ` : '';
  
  // Logo in footer
  const footerLogoHtml = data.logoUrl 
    ? `<img src="${escapeHtml(data.logoUrl)}" alt="${escapeHtml(data.businessName)}" class="footer-logo-img">`
    : `<span class="footer-logo-text">${escapeHtml(data.businessName)}</span>`;
  
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">${footerLogoHtml}</div>
            <p class="footer-tagline">${escapeHtml(tagline)}</p>
            ${socialLinksHtml}
          </div>
          <div class="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div class="footer-contact">
            <h4>Contact</h4>
            ${data.contactInfo.email ? `<p><a href="mailto:${escapeHtml(data.contactInfo.email)}">${escapeHtml(data.contactInfo.email)}</a></p>` : ''}
            ${data.contactInfo.phone ? `<p><a href="tel:${escapeHtml(data.contactInfo.phone.replace(/[^0-9+]/g, ''))}">${escapeHtml(data.contactInfo.phone)}</a></p>` : ''}
            ${data.contactInfo.address ? `<p>${escapeHtml(data.contactInfo.address)}</p>` : ''}
            ${data.contactInfo.hours ? `<p class="contact-hours">${escapeHtml(data.contactInfo.hours)}</p>` : ''}
          </div>
        </div>
        <div class="footer-bottom">
          <p>${escapeHtml(copyright)}</p>
          ${imageCreditsHtml}
        </div>
      </div>
    </footer>`;
}

// ============================================
// NAVIGATION
// ============================================

function generateNavigation(data: SectionData, analysis: IndustryAnalysis): string {
  const { sectionOrder, contentSuggestions } = analysis;
  const cta = contentSuggestions.ctaButtons[0];
  
  // Create nav links from sections - only include sections that exist
  const availableSections = new Set(sectionOrder);
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ].filter(link => link.id === 'home' || link.id === 'contact' || availableSections.has(link.id) || availableSections.has(link.id.replace('testimonials', 'reviews')));

  // Logo HTML - show image if provided, otherwise show text
  const logoHtml = data.logoUrl 
    ? `<img src="${escapeHtml(data.logoUrl)}" alt="${escapeHtml(data.businessName)} Logo" class="nav-logo">`
    : `<span class="nav-logo-text">${escapeHtml(data.businessName)}</span>`;

  return `
    <nav class="navbar" id="navbar">
      <div class="container nav-container">
        <a href="#home" class="nav-brand">
          ${logoHtml}
          ${data.logoUrl ? `<span class="nav-brand-text sr-only">${escapeHtml(data.businessName)}</span>` : ''}
        </a>
        <button class="nav-toggle" aria-label="Toggle navigation">
          <span class="nav-toggle-bar"></span>
          <span class="nav-toggle-bar"></span>
          <span class="nav-toggle-bar"></span>
        </button>
        <div class="nav-menu">
          <ul class="nav-links">
            ${navLinks.map(link => `
              <li><a href="#${link.id}" class="nav-link">${link.label}</a></li>
            `).join('')}
          </ul>
          <a href="#contact" class="btn btn-primary nav-cta">${cta.primary}</a>
        </div>
      </div>
    </nav>`;
}

// ============================================
// CSS GENERATOR
// ============================================

function generatePremiumCSS(tokens: DesignTokens): string {
  const borderRadiusMap = {
    none: '0',
    subtle: '0.375rem',
    rounded: '0.75rem',
    pill: '9999px',
  };
  
  const shadowMap = {
    none: 'none',
    subtle: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
    medium: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
    dramatic: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
  };

  const spacingMap = {
    compact: { section: '4rem', content: '1rem' },
    comfortable: { section: '6rem', content: '1.5rem' },
    spacious: { section: '8rem', content: '2rem' },
  };

  const spacing = spacingMap[tokens.style.spacing];
  
  return `
/* ============================================
   PREMIUM TEMPLATE STYLES
   Generated with love for ${tokens.style.mood}
   ============================================ */

/* CSS Variables */
:root {
  /* Colors */
  --color-primary: ${tokens.colors.primary};
  --color-primary-light: ${tokens.colors.primary}22;
  --color-secondary: ${tokens.colors.secondary};
  --color-accent: ${tokens.colors.accent};
  --color-background: ${tokens.colors.background};
  --color-surface: ${tokens.colors.surface};
  --color-text: ${tokens.colors.text};
  --color-text-muted: ${tokens.colors.textMuted};
  
  /* Typography */
  --font-heading: ${tokens.typography.headingFont};
  --font-body: ${tokens.typography.bodyFont};
  ${tokens.typography.accentFont ? `--font-accent: ${tokens.typography.accentFont};` : ''}
  
  /* Spacing */
  --section-padding: ${spacing.section};
  --content-padding: ${spacing.content};
  
  /* Effects */
  --border-radius: ${borderRadiusMap[tokens.style.borderRadius]};
  --border-radius-lg: calc(${borderRadiusMap[tokens.style.borderRadius]} * 1.5);
  --shadow: ${shadowMap[tokens.style.shadowStyle]};
  --shadow-lg: 0 25px 50px -12px rgba(0,0,0,0.25);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 500ms ease;
}

/* Reset & Base */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px;
}

body {
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text);
  background-color: var(--color-background);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Container */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-text);
}

h1 { font-size: clamp(2.5rem, 5vw, 4rem); }
h2 { font-size: clamp(2rem, 4vw, 3rem); }
h3 { font-size: clamp(1.25rem, 2.5vw, 1.5rem); }

p { margin-bottom: 1rem; }

a {
  color: var(--color-primary);
  text-decoration: none;
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--color-secondary);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.875rem 1.75rem;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  border: 2px solid transparent;
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: all var(--transition-base);
}

.btn-primary {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}

.btn-primary:hover {
  background: var(--color-secondary);
  border-color: var(--color-secondary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn-secondary:hover {
  background: var(--color-primary);
  color: white;
}

.btn-lg {
  padding: 1rem 2rem;
  font-size: 1.125rem;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.btn-block {
  width: 100%;
}

/* Navigation */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: var(--color-background);
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
}

.nav-logo {
  height: 40px;
  width: auto;
}

.nav-brand-text {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text);
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  list-style: none;
}

.nav-link {
  font-weight: 500;
  color: var(--color-text-muted);
  transition: color var(--transition-fast);
}

.nav-link:hover {
  color: var(--color-primary);
}

.nav-toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  padding: 0.5rem;
  background: none;
  border: none;
  cursor: pointer;
}

.nav-toggle-bar {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  transition: all var(--transition-fast);
}

/* Section Styles */
section {
  padding: var(--section-padding) 0;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-primary);
  background: var(--color-primary-light);
  border-radius: var(--border-radius);
  margin-bottom: 1rem;
}

.section-title {
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  max-width: 600px;
  margin: 0 auto;
}

/* Hero Section */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 72px;
  overflow: hidden;
  background-color: var(--color-background);
}

.hero-background {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 50%, var(--color-accent) 100%);
  opacity: 0.1;
}

.hero-pattern {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 1px 1px, var(--color-primary) 1px, transparent 0);
  background-size: 40px 40px;
  opacity: 0.1;
}

.hero-image-credit {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.7);
  z-index: 5;
}

.hero-image-credit a {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: underline;
}

.hero-content {
  text-align: center;
  max-width: 800px;
  padding: 2rem;
  animation: fadeInUp 0.8s ease-out;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-primary);
  background: var(--color-primary-light);
  border-radius: var(--border-radius);
  margin-bottom: 1.5rem;
}

.hero-title {
  margin-bottom: 1.5rem;
  animation: fadeInUp 0.8s ease-out 0.1s both;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--color-text-muted);
  margin-bottom: 2rem;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-cta-group {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  animation: fadeInUp 0.8s ease-out 0.3s both;
}

.hero-trust-signals {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.trust-icon {
  color: var(--color-primary);
}

.hero-scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-muted);
  font-size: 0.75rem;
  animation: bounce 2s infinite;
}

/* Cards Grid */
.services-grid,
.features-grid,
.team-grid,
.testimonials-grid,
.pricing-grid,
.products-grid,
.menu-grid,
.practice-areas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.listings-grid,
.case-studies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

/* Service Card */
.service-card,
.feature-card,
.practice-area-card {
  background: var(--color-surface);
  padding: 2rem;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.service-card:hover,
.feature-card:hover,
.practice-area-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.service-icon,
.feature-icon,
.practice-area-icon {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-light);
  border-radius: var(--border-radius);
  margin-bottom: 1.5rem;
  color: var(--color-primary);
}

.service-icon svg,
.feature-icon svg,
.practice-area-icon svg {
  width: 28px;
  height: 28px;
}

.service-title,
.feature-title,
.practice-area-title {
  margin-bottom: 0.75rem;
}

.service-description,
.feature-description,
.practice-area-description {
  color: var(--color-text-muted);
  margin-bottom: 1rem;
}

.service-link,
.practice-area-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: var(--color-primary);
}

.service-link:hover,
.practice-area-link:hover {
  gap: 0.75rem;
}

/* Menu Items (Restaurant) */
.menu-item {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.menu-item:hover {
  transform: scale(1.02);
  box-shadow: var(--shadow-lg);
}

.menu-item-image {
  width: 100px;
  height: 100px;
  border-radius: var(--border-radius);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.menu-item-image svg {
  width: 40px;
  height: 40px;
  color: white;
}

.menu-item-content {
  flex: 1;
}

.menu-item-title {
  margin-bottom: 0.5rem;
}

.menu-item-description {
  color: var(--color-text-muted);
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.menu-item-price {
  font-weight: 700;
  color: var(--color-primary);
}

.menu-cta {
  text-align: center;
  margin-top: 3rem;
}

/* About Story Section */
.about-story-grid,
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.about-story-image,
.about-image {
  position: relative;
}

.image-frame {
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.image-placeholder {
  aspect-ratio: 4/3;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-placeholder svg {
  width: 80px;
  height: 80px;
  color: white;
  opacity: 0.8;
}

.experience-badge {
  position: absolute;
  bottom: -1.5rem;
  right: -1.5rem;
  background: var(--color-primary);
  color: white;
  padding: 1.5rem;
  border-radius: var(--border-radius-lg);
  text-align: center;
  box-shadow: var(--shadow-lg);
}

.experience-number {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  font-family: var(--font-heading);
}

.experience-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.9;
}

.about-story-text,
.about-text {
  font-size: 1.125rem;
  margin-bottom: 2rem;
}

.about-features {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.about-feature {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.about-feature-icon {
  width: 24px;
  height: 24px;
  background: var(--color-primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
}

.about-stats {
  display: flex;
  gap: 2rem;
  margin-top: 2rem;
}

.about-stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  font-family: var(--font-heading);
  color: var(--color-primary);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

/* Results Section */
.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.result-card {
  text-align: center;
  padding: 2rem;
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
}

.result-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  font-family: var(--font-heading);
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

.result-label {
  color: var(--color-text-muted);
}

/* Steps / How It Works */
.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  position: relative;
}

.step-card {
  text-align: center;
  padding: 2rem;
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.step-number {
  width: 60px;
  height: 60px;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
  font-family: var(--font-heading);
  color: var(--color-primary);
  background: var(--color-primary-light);
  border-radius: 50%;
}

.step-title {
  margin-bottom: 0.75rem;
}

.step-description {
  color: var(--color-text-muted);
}

/* Team Cards */
.team-card {
  text-align: center;
  padding: 2rem;
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.team-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.team-avatar {
  width: 100px;
  height: 100px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  background: var(--color-primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
}

.team-avatar svg {
  width: 50px;
  height: 50px;
  color: var(--color-primary);
}

.team-name {
  margin-bottom: 0.25rem;
}

.team-role {
  color: var(--color-primary);
  font-weight: 500;
  margin-bottom: 1rem;
}

.team-bio {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

/* Testimonials */
.testimonial-card {
  padding: 2rem;
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.testimonial-rating {
  color: #f59e0b;
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.testimonial-text {
  font-size: 1.125rem;
  font-style: italic;
  margin-bottom: 1.5rem;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.testimonial-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
}

.testimonial-avatar svg {
  width: 24px;
  height: 24px;
  color: var(--color-primary);
}

.testimonial-name {
  font-weight: 600;
}

.testimonial-role {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

/* Portfolio */
.portfolio-item {
  position: relative;
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  cursor: pointer;
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.portfolio-image {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--transition-slow);
}

.portfolio-image svg {
  width: 48px;
  height: 48px;
  color: white;
  opacity: 0.6;
}

.portfolio-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.5rem;
  opacity: 0;
  transition: opacity var(--transition-base);
}

.portfolio-item:hover .portfolio-image {
  transform: scale(1.1);
}

.portfolio-item:hover .portfolio-overlay {
  opacity: 1;
}

.portfolio-title {
  color: white;
  margin-bottom: 0.25rem;
}

.portfolio-category {
  color: rgba(255,255,255,0.7);
  font-size: 0.875rem;
}

/* Listings (Real Estate) */
.listing-card {
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.listing-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.listing-image {
  position: relative;
  aspect-ratio: 16/10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.listing-image svg {
  width: 48px;
  height: 48px;
  color: white;
  opacity: 0.6;
}

.listing-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  background: var(--color-primary);
  color: white;
  border-radius: var(--border-radius);
}

.listing-content {
  padding: 1.5rem;
}

.listing-title {
  margin-bottom: 0.25rem;
}

.listing-address {
  color: var(--color-text-muted);
  margin-bottom: 1rem;
}

.listing-details {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-primary-light);
}

.listing-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.listing-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
}

/* Products */
.product-card {
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.product-image {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image svg {
  width: 48px;
  height: 48px;
  color: var(--color-primary);
  opacity: 0.5;
}

.product-content {
  padding: 1.5rem;
  text-align: center;
}

.product-title {
  margin-bottom: 0.5rem;
}

.product-price {
  font-weight: 700;
  color: var(--color-primary);
}

/* Pricing */
.pricing-card {
  position: relative;
  padding: 2.5rem;
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  text-align: center;
  transition: all var(--transition-base);
}

.pricing-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.pricing-featured {
  background: var(--color-primary);
  color: white;
}

.pricing-featured .pricing-tier,
.pricing-featured .pricing-price,
.pricing-featured .pricing-features {
  color: white;
}

.pricing-featured .btn-primary {
  background: white;
  color: var(--color-primary);
  border-color: white;
}

.pricing-badge {
  position: absolute;
  top: -0.75rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.375rem 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  background: var(--color-accent);
  color: white;
  border-radius: var(--border-radius);
}

.pricing-tier {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.pricing-price {
  margin-bottom: 2rem;
}

.price-amount {
  font-size: 3rem;
  font-weight: 700;
  font-family: var(--font-heading);
}

.price-period {
  font-size: 1rem;
  color: var(--color-text-muted);
}

.pricing-features {
  list-style: none;
  margin-bottom: 2rem;
}

.pricing-features li {
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--color-primary-light);
}

.pricing-featured .pricing-features li {
  border-color: rgba(255,255,255,0.2);
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  color: white;
}

.cta-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.cta-title {
  color: white;
  margin-bottom: 1rem;
}

.cta-text {
  font-size: 1.125rem;
  opacity: 0.9;
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}

.cta-section .btn-primary {
  background: white;
  color: var(--color-primary);
  border-color: white;
}

.cta-section .btn-secondary {
  background: transparent;
  color: white;
  border-color: white;
}

/* Contact Section */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.contact-text {
  font-size: 1.125rem;
  margin-bottom: 2rem;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.contact-item svg {
  width: 24px;
  height: 24px;
  color: var(--color-primary);
}

.contact-form-container {
  background: var(--color-surface);
  padding: 2.5rem;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.875rem 1rem;
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--color-text);
  background: var(--color-background);
  border: 2px solid var(--color-primary-light);
  border-radius: var(--border-radius);
  transition: border-color var(--transition-fast);
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-primary);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

/* Location Section */
.location-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
}

.location-map {
  aspect-ratio: 16/9;
  border-radius: var(--border-radius-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.location-map svg {
  width: 48px;
  height: 48px;
  color: var(--color-primary);
}

.location-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.location-detail {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.location-icon svg {
  width: 24px;
  height: 24px;
  color: var(--color-primary);
}

/* FAQ */
.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  border-bottom: 1px solid var(--color-primary-light);
}

.faq-question {
  width: 100%;
  padding: 1.5rem 0;
  font-family: var(--font-body);
  font-size: 1.125rem;
  font-weight: 600;
  text-align: left;
  color: var(--color-text);
  background: none;
  border: none;
  cursor: pointer;
  transition: color var(--transition-fast);
}

.faq-question:hover {
  color: var(--color-primary);
}

.faq-answer {
  padding-bottom: 1.5rem;
  color: var(--color-text-muted);
  display: none;
}

.faq-item.active .faq-answer {
  display: block;
}

/* Newsletter */
.newsletter-section {
  background: var(--color-surface);
}

.newsletter-content {
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
}

.newsletter-title {
  margin-bottom: 0.75rem;
}

.newsletter-text {
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
}

.newsletter-form {
  display: flex;
  gap: 0.75rem;
}

.newsletter-form input {
  flex: 1;
  padding: 0.875rem 1rem;
  font-size: 1rem;
  border: 2px solid var(--color-primary-light);
  border-radius: var(--border-radius);
}

.newsletter-form input:focus {
  outline: none;
  border-color: var(--color-primary);
}

/* Integrations */
.integrations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 2rem;
}

.integration-card {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.2s) both;
}

.integration-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.integration-card svg {
  width: 40px;
  height: 40px;
  color: var(--color-text-muted);
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  padding: 4rem 0;
}

.stat-card {
  text-align: center;
}

/* Info Cards */
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.info-card {
  padding: 2rem;
  background: var(--color-surface);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
}

.info-card h3 {
  margin-bottom: 0.75rem;
}

.info-card p {
  color: var(--color-text-muted);
  margin-bottom: 0;
}

/* Footer */
.footer {
  background: var(--color-text);
  color: white;
  padding: 4rem 0 2rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 4rem;
  margin-bottom: 3rem;
}

.footer-logo {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.footer-tagline {
  opacity: 0.7;
}

.footer-links h4,
.footer-contact h4 {
  font-size: 1rem;
  margin-bottom: 1rem;
  opacity: 0.9;
}

.footer-links ul {
  list-style: none;
}

.footer-links li {
  margin-bottom: 0.5rem;
}

.footer-links a {
  color: rgba(255,255,255,0.7);
  transition: color var(--transition-fast);
}

.footer-links a:hover {
  color: white;
}

.footer-contact p {
  opacity: 0.7;
  margin-bottom: 0.5rem;
}

.footer-bottom {
  padding-top: 2rem;
  border-top: 1px solid rgba(255,255,255,0.1);
  text-align: center;
  opacity: 0.7;
  font-size: 0.875rem;
}

/* Footer Logo */
.footer-logo {
  margin-bottom: 0.5rem;
}

.footer-logo-img {
  height: 48px;
  width: auto;
  max-width: 180px;
  object-fit: contain;
}

.footer-logo-text {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
}

/* Social Links */
.footer-social {
  margin-top: 1.5rem;
}

.footer-social h4 {
  font-size: 1rem;
  margin-bottom: 0.75rem;
}

.social-icons {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
  color: var(--color-text-muted);
  transition: all var(--transition-fast);
}

.social-icon:hover {
  background: var(--color-primary);
  color: white;
  transform: translateY(-2px);
}

.social-icon svg {
  width: 20px;
  height: 20px;
}

/* Image Credits */
.image-credits {
  margin-top: 1rem;
  font-size: 0.75rem;
  opacity: 0.5;
}

.image-credits small {
  color: var(--color-text-muted);
}

/* Contact Hours */
.contact-hours {
  font-style: italic;
  opacity: 0.8;
}

/* Form Feedback */
.form-feedback {
  margin-top: 1rem;
  text-align: center;
}

.form-feedback p {
  padding: 0.75rem 1rem;
  border-radius: var(--border-radius);
  font-size: 0.875rem;
  margin: 0;
}

.form-feedback .success {
  background: rgba(34, 197, 94, 0.1);
  color: #16a34a;
  border: 1px solid rgba(34, 197, 94, 0.2);
}

.form-feedback .error {
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.btn.success {
  background: #16a34a;
  border-color: #16a34a;
}

/* Screen Reader Only */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Nav Logo Text */
.nav-logo-text {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text);
}

/* Active Nav Link */
.nav-link.active {
  color: var(--color-primary);
  font-weight: 600;
}

/* ============================================
   HERO LAYOUT VARIANTS
   ============================================ */

/* Split Hero Layout */
.hero-split {
  min-height: 100vh;
  padding-top: 72px;
}

.hero-split-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  min-height: calc(100vh - 72px);
}

.hero-split-content {
  animation: fadeInUp 0.8s ease-out;
}

.hero-split-content .hero-badge {
  display: inline-block;
}

.hero-split-content .hero-title {
  text-align: left;
}

.hero-split-content .hero-subtitle {
  text-align: left;
}

.hero-split-content .hero-cta-group {
  justify-content: flex-start;
}

.hero-split-media {
  position: relative;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-split-image {
  width: 100%;
  height: auto;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);
  object-fit: cover;
  max-height: 600px;
}

.hero-split-placeholder {
  width: 100%;
  height: 400px;
  border-radius: var(--border-radius-lg);
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.placeholder-pattern {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0);
  background-size: 30px 30px;
}

.placeholder-icon {
  position: relative;
  color: rgba(255,255,255,0.9);
}

.hero-trust-horizontal {
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 1.5rem;
}

/* Fullscreen Hero */
.hero-fullscreen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.hero-fullscreen-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.6));
}

.hero-fullscreen-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 900px;
  padding: 2rem;
  animation: fadeInUp 1s ease-out;
}

.hero-fullscreen-content .hero-title {
  color: white;
  font-size: clamp(3rem, 6vw, 5rem);
}

.hero-title-large {
  font-size: clamp(3rem, 7vw, 5.5rem);
  line-height: 1.1;
}

.hero-subtitle-light {
  color: rgba(255,255,255,0.9);
  font-size: 1.35rem;
}

.hero-badge-light {
  background: rgba(255,255,255,0.2);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
}

.hero-cta-centered {
  justify-content: center;
}

.btn-light {
  background: white;
  color: var(--color-primary);
  border-color: white;
}

.btn-light:hover {
  background: rgba(255,255,255,0.9);
  transform: translateY(-3px);
}

.btn-outline-light {
  background: transparent;
  color: white;
  border-color: rgba(255,255,255,0.5);
}

.btn-outline-light:hover {
  background: rgba(255,255,255,0.1);
  border-color: white;
}

.btn-xl {
  padding: 1.25rem 2.5rem;
  font-size: 1.2rem;
}

.hero-scroll-light {
  color: rgba(255,255,255,0.8);
}

.hero-scroll-light svg {
  stroke: rgba(255,255,255,0.8);
}

/* Minimal Hero */
.hero-minimal {
  min-height: 90vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 120px;
  padding-bottom: 80px;
}

.hero-minimal-content {
  max-width: 700px;
  animation: fadeInUp 0.8s ease-out;
}

.hero-badge-minimal {
  font-size: 0.7rem;
  padding: 0.4rem 0.8rem;
}

.hero-title-minimal {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 1.1;
  margin-bottom: 1rem;
}

.hero-divider {
  width: 60px;
  height: 3px;
  background: var(--color-primary);
  margin: 1.5rem 0;
}

.hero-subtitle-minimal {
  font-size: 1.15rem;
  max-width: 500px;
}

.hero-cta-minimal {
  justify-content: flex-start;
  margin-top: 2rem;
}

.btn-text {
  background: transparent;
  border: none;
  padding: 1rem 0;
  color: var(--color-primary);
}

.btn-text:hover {
  color: var(--color-secondary);
  background: transparent;
}

.hero-stats {
  display: flex;
  gap: 3rem;
  margin-top: 4rem;
  animation: fadeInUp 0.8s ease-out 0.3s both;
}

.hero-stat {
  display: flex;
  flex-direction: column;
}

.hero-stat-value {
  font-family: var(--font-heading);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-primary);
}

.hero-stat-label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

/* Gradient Wave Hero */
.hero-gradient-wave {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, var(--color-background) 0%, var(--color-primary-light) 100%);
}

.hero-wave-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.wave {
  position: absolute;
  width: 200%;
  height: 200%;
  top: -50%;
  left: -50%;
  border-radius: 45%;
  opacity: 0.15;
  animation: rotate 25s linear infinite;
}

.wave-1 {
  background: var(--color-primary);
  animation-duration: 25s;
}

.wave-2 {
  background: var(--color-secondary);
  animation-duration: 30s;
  animation-direction: reverse;
}

.wave-3 {
  background: var(--color-accent);
  animation-duration: 35s;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.hero-gradient-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  min-height: calc(100vh - 72px);
  position: relative;
  z-index: 1;
}

.hero-gradient-content {
  animation: fadeInUp 0.8s ease-out;
}

.hero-gradient-content .hero-title {
  text-align: left;
}

.hero-gradient-content .hero-subtitle {
  text-align: left;
}

.hero-gradient-content .hero-cta-group {
  justify-content: flex-start;
}

.hero-gradient-visual {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-image-frame {
  position: relative;
  padding: 1rem;
  background: white;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);
}

.hero-gradient-image {
  width: 100%;
  max-width: 500px;
  height: auto;
  border-radius: var(--border-radius);
  display: block;
}

.hero-abstract-shape {
  position: relative;
  width: 350px;
  height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shape-ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid var(--color-primary);
  animation: pulse-ring 3s ease-in-out infinite;
}

.ring-1 {
  width: 100%;
  height: 100%;
  opacity: 0.2;
}

.ring-2 {
  width: 75%;
  height: 75%;
  opacity: 0.4;
  animation-delay: 0.5s;
}

.ring-3 {
  width: 50%;
  height: 50%;
  opacity: 0.6;
  animation-delay: 1s;
}

.shape-icon {
  position: relative;
  z-index: 1;
  color: var(--color-primary);
}

@keyframes pulse-ring {
  0%, 100% { transform: scale(1); opacity: var(--opacity, 0.2); }
  50% { transform: scale(1.05); opacity: calc(var(--opacity, 0.2) + 0.1); }
}

.btn-glow {
  box-shadow: 0 0 20px var(--color-primary-light);
}

.btn-glow:hover {
  box-shadow: 0 0 30px var(--color-primary);
}

.hero-floating-badges {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
}

.floating-badge {
  position: absolute;
  background: white;
  padding: 0.75rem 1rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  animation: float 6s ease-in-out infinite;
}

.floating-badge-1 {
  top: 25%;
  right: 10%;
  animation-delay: 0s;
}

.floating-badge-2 {
  bottom: 30%;
  left: 5%;
  animation-delay: 2s;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

/* ============================================
   SERVICES LAYOUT VARIANTS
   ============================================ */

/* Horizontal Cards */
.services-horizontal {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.service-horizontal-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: var(--color-surface);
  padding: 1.5rem 2rem;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.1s) both;
}

.service-horizontal-card:hover {
  transform: translateX(10px);
  box-shadow: var(--shadow-lg);
}

.service-horizontal-icon {
  width: 60px;
  height: 60px;
  min-width: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: var(--border-radius);
}

.service-horizontal-content {
  flex: 1;
}

.service-horizontal-content .service-title {
  margin-bottom: 0.5rem;
}

.service-horizontal-content .service-description {
  margin-bottom: 0;
  color: var(--color-text-muted);
}

.service-horizontal-arrow {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: 50%;
  transition: all var(--transition-base);
}

.service-horizontal-arrow:hover {
  background: var(--color-primary);
  color: white;
}

/* Icon List */
.services-icon-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.service-list-item {
  display: flex;
  gap: 1.25rem;
  animation: fadeInUp 0.5s ease-out calc(var(--delay, 0) + 0.1s) both;
}

.service-list-icon {
  width: 50px;
  height: 50px;
  min-width: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  color: white;
  border-radius: 50%;
}

.service-list-content {
  flex: 1;
}

.service-list-title {
  font-size: 1.15rem;
  margin-bottom: 0.5rem;
}

.service-list-description {
  color: var(--color-text-muted);
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}

.service-list-link {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-primary);
}

/* Alternating Layout */
.services-alternating {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.service-alternating-item {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  animation: fadeInUp 0.7s ease-out calc(var(--delay, 0)) both;
}

.service-alternating-reverse {
  direction: rtl;
}

.service-alternating-reverse > * {
  direction: ltr;
}

.service-alternating-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.service-alternating-icon {
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: 50%;
}

.service-alternating-icon svg {
  width: 50px;
  height: 50px;
}

.service-number {
  position: absolute;
  top: -10px;
  right: 30%;
  font-family: var(--font-heading);
  font-size: 4rem;
  font-weight: 700;
  color: var(--color-primary-light);
}

.service-alternating-content .service-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.service-alternating-content .service-description {
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
}

.btn-outline {
  background: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
}

.btn-outline:hover {
  background: var(--color-primary);
  color: white;
}

/* Masonry Layout */
.services-masonry {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.service-masonry-card {
  background: var(--color-surface);
  padding: 1.5rem;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0) + 0.1s) both;
}

.service-masonry-1 { grid-row: span 1; }
.service-masonry-2 { grid-row: span 1; padding: 2rem; }
.service-masonry-3 { grid-row: span 1; }

.service-masonry-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.service-masonry-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.service-masonry-header .service-icon {
  width: 50px;
  height: 50px;
}

.service-tag {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--color-primary);
  background: var(--color-primary-light);
  padding: 0.25rem 0.5rem;
  border-radius: var(--border-radius);
}

.service-masonry-footer {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-primary-light);
}

/* ============================================
   TESTIMONIALS LAYOUT VARIANTS
   ============================================ */

/* Featured Single */
.testimonial-featured {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 3rem;
  align-items: start;
}

.testimonial-featured-content {
  background: var(--color-surface);
  padding: 3rem;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);
  position: relative;
}

.testimonial-quote-mark {
  font-size: 5rem;
  line-height: 1;
  color: var(--color-primary-light);
  position: absolute;
  top: 1rem;
  left: 2rem;
}

.testimonial-featured-text {
  font-size: 1.35rem;
  line-height: 1.7;
  color: var(--color-text);
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
}

.testimonial-featured-author {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.testimonial-avatar-lg {
  width: 70px;
  height: 70px;
}

.testimonial-rating-lg {
  margin-left: auto;
  font-size: 1.25rem;
}

.testimonial-mini-grid {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.testimonial-mini-card {
  background: var(--color-surface);
  padding: 1.5rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
}

.testimonial-mini-text {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin: 0.75rem 0;
}

.testimonial-mini-author {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
}

/* Stacked Layout */
.testimonials-stacked {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.testimonial-stacked-card {
  display: flex;
  gap: 1.5rem;
  background: var(--color-surface);
  padding: 2rem;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0)) both;
}

.testimonial-stacked-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.testimonial-rating-vertical {
  writing-mode: vertical-lr;
  font-size: 0.75rem;
  color: var(--color-accent);
  letter-spacing: 2px;
}

.testimonial-stacked-content {
  flex: 1;
}

/* Minimal Quotes */
.testimonials-minimal {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
}

.testimonial-minimal-item {
  text-align: center;
  animation: fadeInUp 0.6s ease-out calc(var(--delay, 0)) both;
}

.testimonial-minimal-quote {
  font-family: var(--font-heading);
  font-size: 1.1rem;
  font-style: italic;
  line-height: 1.6;
  color: var(--color-text);
  margin-bottom: 1.5rem;
  position: relative;
}

.testimonial-minimal-cite {
  display: flex;
  flex-direction: column;
  font-style: normal;
}

.testimonial-minimal-cite strong {
  color: var(--color-text);
}

.testimonial-minimal-cite span {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

/* Carousel Layout */
.testimonials-carousel {
  position: relative;
  max-width: 700px;
  margin: 0 auto;
}

.testimonials-carousel-track {
  position: relative;
  overflow: hidden;
}

.testimonial-slide {
  display: none;
  animation: fadeIn 0.5s ease-out;
}

.testimonial-slide.active {
  display: block;
}

.testimonial-card-carousel {
  text-align: center;
  padding: 3rem 2rem;
}

.testimonial-card-carousel .testimonial-author {
  justify-content: center;
}

.testimonials-carousel-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 2rem;
}

.carousel-prev,
.carousel-next {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface);
  border: 2px solid var(--color-primary-light);
  border-radius: 50%;
  cursor: pointer;
  transition: all var(--transition-base);
}

.carousel-prev:hover,
.carousel-next:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
}

.carousel-dots {
  display: flex;
  gap: 0.5rem;
}

.carousel-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-primary-light);
  border: none;
  cursor: pointer;
  transition: all var(--transition-base);
}

.carousel-dot.active,
.carousel-dot:hover {
  background: var(--color-primary);
  transform: scale(1.2);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  40% {
    transform: translateX(-50%) translateY(-10px);
  }
  60% {
    transform: translateX(-50%) translateY(-5px);
  }
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .nav-menu {
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    background: var(--color-background);
    flex-direction: column;
    padding: 2rem;
    gap: 1.5rem;
    box-shadow: var(--shadow-lg);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all var(--transition-base);
  }
  
  .nav-menu.active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }
  
  .nav-links {
    flex-direction: column;
    text-align: center;
  }
  
  .nav-toggle {
    display: flex;
  }
  
  .hero-content {
    padding: 1rem;
  }
  
  .hero-trust-signals {
    flex-direction: column;
    gap: 1rem;
  }
  
  .about-story-grid,
  .about-grid,
  .contact-grid,
  .location-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .experience-badge {
    position: static;
    margin-top: 1.5rem;
    display: inline-block;
  }
  
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .newsletter-form {
    flex-direction: column;
  }
  
  .about-stats {
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .menu-item {
    flex-direction: column;
    text-align: center;
  }
  
  .menu-item-image {
    width: 100%;
    height: 150px;
  }
  
  /* Layout Variants Mobile */
  .hero-split-container,
  .hero-gradient-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .hero-split-content .hero-title,
  .hero-split-content .hero-subtitle,
  .hero-gradient-content .hero-title,
  .hero-gradient-content .hero-subtitle {
    text-align: center;
  }
  
  .hero-split-content .hero-cta-group,
  .hero-gradient-content .hero-cta-group {
    justify-content: center;
  }
  
  .hero-trust-horizontal {
    justify-content: center;
  }
  
  .hero-split-image {
    max-height: 300px;
  }
  
  .hero-stats {
    flex-direction: column;
    gap: 1.5rem;
    align-items: flex-start;
  }
  
  .hero-abstract-shape {
    width: 250px;
    height: 250px;
  }
  
  .hero-floating-badges {
    display: none;
  }
  
  .services-icon-list {
    grid-template-columns: 1fr;
  }
  
  .service-alternating-item {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .service-alternating-reverse {
    direction: ltr;
  }
  
  .services-masonry {
    grid-template-columns: 1fr;
  }
  
  .service-horizontal-card {
    flex-direction: column;
    text-align: center;
  }
  
  .service-horizontal-arrow {
    display: none;
  }
  
  .testimonial-featured {
    grid-template-columns: 1fr;
  }
  
  .testimonials-minimal {
    grid-template-columns: 1fr;
  }
  
  .testimonial-stacked-card {
    flex-direction: column;
    text-align: center;
  }
  
  .testimonial-stacked-left {
    flex-direction: row;
    justify-content: center;
  }
  
  .testimonial-rating-vertical {
    writing-mode: horizontal-tb;
  }
}
`;
}

// ============================================
// JAVASCRIPT GENERATOR
// ============================================

function generatePremiumJS(industry: string): string {
  return `
// Premium Template JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      this.classList.toggle('active');
    });
    
    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      // Only prevent default for internal anchor links
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }
    });
  });
  
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
      navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
    } else {
      navbar.classList.remove('scrolled');
      navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
  
  // Active nav link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const navHeight = navbar?.offsetHeight || 0;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - navHeight - 100;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
  
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('[style*="--delay"]').forEach(el => {
    observer.observe(el);
  });
  
  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const faqItem = button.parentElement;
      faqItem.classList.toggle('active');
    });
  });
  
  // Contact form handling with Formspree or fallback
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const btn = this.querySelector('button[type="submit"]');
      const feedback = this.querySelector('.form-feedback');
      const originalText = btn.textContent;
      const formAction = this.getAttribute('action');
      
      // Show loading state
      btn.disabled = true;
      btn.textContent = 'Sending...';
      if (feedback) feedback.innerHTML = '';
      
      try {
        // Check if Formspree is configured (not the placeholder)
        if (formAction && !formAction.includes('YOUR_FORMSPREE_ID')) {
          // Use Formspree
          const response = await fetch(formAction, {
            method: 'POST',
            body: new FormData(this),
            headers: { 'Accept': 'application/json' }
          });
          
          if (response.ok) {
            showFormSuccess(btn, feedback, originalText, this);
          } else {
            throw new Error('Form submission failed');
          }
        } else {
          // Fallback: Simulate success (for demo) or use mailto
          const email = this.querySelector('input[name="email"]')?.value;
          const name = this.querySelector('input[name="name"]')?.value;
          const message = this.querySelector('textarea[name="message"]')?.value;
          
          // Try to open email client as fallback
          const businessEmail = document.querySelector('.contact-item a[href^="mailto:"]')?.href;
          if (businessEmail) {
            const subject = encodeURIComponent('Contact from ' + name);
            const body = encodeURIComponent('Name: ' + name + '\\nEmail: ' + email + '\\n\\nMessage:\\n' + message);
            window.location.href = businessEmail + '?subject=' + subject + '&body=' + body;
          }
          
          showFormSuccess(btn, feedback, originalText, this);
        }
      } catch (error) {
        btn.textContent = 'Error - Try Again';
        if (feedback) {
          feedback.innerHTML = '<p class="error">Something went wrong. Please try again or email us directly.</p>';
        }
        
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 3000);
      }
    });
  }
  
  function showFormSuccess(btn, feedback, originalText, form) {
    btn.textContent = '✓ Message Sent!';
    btn.classList.add('success');
    
    if (feedback) {
      feedback.innerHTML = '<p class="success">Thank you! We\\'ll get back to you soon.</p>';
    }
    
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      btn.classList.remove('success');
      form.reset();
      if (feedback) feedback.innerHTML = '';
    }, 4000);
  }
  
  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = this.querySelector('input');
      const btn = this.querySelector('button');
      
      btn.textContent = '✓ Subscribed!';
      input.value = '';
      
      setTimeout(() => {
        btn.textContent = 'Subscribe';
      }, 3000);
    });
  }
  
  // CTA button tracking
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
      // Add subtle feedback
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
  
  // Testimonials Carousel
  const carousel = document.querySelector('[data-testimonial-carousel]');
  if (carousel) {
    const slides = carousel.querySelectorAll('.testimonial-slide');
    const dots = carousel.querySelectorAll('.carousel-dot');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    let currentSlide = 0;
    let autoPlayInterval;
    
    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
      currentSlide = index;
    }
    
    function nextSlide() {
      showSlide((currentSlide + 1) % slides.length);
    }
    
    function prevSlide() {
      showSlide((currentSlide - 1 + slides.length) % slides.length);
    }
    
    if (nextBtn) nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoPlay();
    });
    
    if (prevBtn) prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoPlay();
    });
    
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showSlide(i);
        resetAutoPlay();
      });
    });
    
    // Auto-play
    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    }
    
    startAutoPlay();
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    carousel.addEventListener('mouseleave', startAutoPlay);
  }
});
`;
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function generateGoogleFontsLink(typography: DesignTokens['typography']): string {
  const fonts: string[] = [];
  
  const extractFontName = (fontStack: string): string | null => {
    const match = fontStack.match(/'([^']+)'/);
    return match ? match[1] : null;
  };
  
  const headingFont = extractFontName(typography.headingFont);
  const bodyFont = extractFontName(typography.bodyFont);
  const accentFont = typography.accentFont ? extractFontName(typography.accentFont) : null;
  
  if (headingFont && !headingFont.includes('system')) fonts.push(headingFont.replace(/ /g, '+') + ':wght@400;600;700');
  if (bodyFont && bodyFont !== headingFont && !bodyFont.includes('system')) fonts.push(bodyFont.replace(/ /g, '+') + ':wght@400;500;600');
  if (accentFont) fonts.push(accentFont.replace(/ /g, '+') + ':wght@400');
  
  if (fonts.length === 0) return '';
  
  return `<link href="https://fonts.googleapis.com/css2?family=${fonts.join('&family=')}&display=swap" rel="stylesheet">`;
}

/**
 * Generate JSON-LD structured data for SEO
 */
function generateJsonLd(data: SectionData, profile: { industry: string; subCategory: string }): string {
  const industrySchemaMap: Record<string, string> = {
    restaurant: 'Restaurant',
    food_service: 'FoodEstablishment',
    cafe: 'CafeOrCoffeeShop',
    bakery: 'Bakery',
    healthcare: 'MedicalBusiness',
    medical: 'MedicalBusiness',
    dental: 'Dentist',
    fitness: 'HealthClub',
    gym: 'ExerciseGym',
    spa: 'DaySpa',
    salon: 'BeautySalon',
    legal: 'LegalService',
    law: 'Attorney',
    accounting: 'AccountingService',
    finance: 'FinancialService',
    real_estate: 'RealEstateAgent',
    education: 'EducationalOrganization',
    school: 'School',
    technology: 'ProfessionalService',
    tech: 'ProfessionalService',
    automotive: 'AutoRepair',
    retail: 'Store',
    ecommerce: 'Store',
    hotel: 'Hotel',
    lodging: 'LodgingBusiness',
    construction: 'GeneralContractor',
    plumbing: 'Plumber',
    electrical: 'Electrician',
    photography: 'Photographer',
    marketing: 'ProfessionalService',
    consulting: 'ProfessionalService',
  };

  const schemaType = industrySchemaMap[profile.industry.toLowerCase()] || 'LocalBusiness';
  
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    name: data.businessName,
    description: data.about || data.tagline,
  };

  // Add contact info
  if (data.contactInfo?.email) {
    jsonLd.email = `mailto:${data.contactInfo.email}`;
  }
  if (data.contactInfo?.phone) {
    jsonLd.telephone = data.contactInfo.phone;
  }
  if (data.contactInfo?.address) {
    jsonLd.address = {
      '@type': 'PostalAddress',
      streetAddress: data.contactInfo.address,
    };
  }
  if (data.contactInfo?.hours) {
    jsonLd.openingHours = data.contactInfo.hours;
  }

  // Add services
  if (data.services && data.services.length > 0) {
    jsonLd.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: data.services.map((service, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service,
        },
        position: index + 1,
      })),
    };
  }

  // Add social links
  if (data.socialLinks) {
    const socialUrls = Object.values(data.socialLinks).filter(Boolean);
    if (socialUrls.length > 0) {
      jsonLd.sameAs = socialUrls;
    }
  }

  return `<script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>`;
}

function escapeHtml(text: string): string {
  const htmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return text.replace(/[&<>"']/g, char => htmlEntities[char] || char);
}

function isColorDark(color: string): boolean {
  const hex = color.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

// SVG Icon generators
function getTrustIcon(index: number): string {
  const icons = [
    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>`,
    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  ];
  return icons[index % icons.length];
}

function getServiceIcon(index: number, industry: string): string {
  const icons = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  ];
  return icons[index % icons.length];
}

function getLegalIcon(index: number): string {
  const icons = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>`,
  ];
  return icons[index % icons.length];
}

function getTechIcon(index: number): string {
  const icons = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
  ];
  return icons[index % icons.length];
}

function getFoodIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`;
}

function getStoryIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
}

function getAvatarIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
}

function getProjectIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`;
}

function getHomeIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>`;
}

function getProductIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
}

function getChartIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
}

function getBuildingIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="22" x2="9" y2="18"/><line x1="15" y1="22" x2="15" y2="18"/><line x1="8" y1="6" x2="8" y2="6.01"/><line x1="16" y1="6" x2="16" y2="6.01"/><line x1="12" y1="6" x2="12" y2="6.01"/><line x1="8" y1="10" x2="8" y2="10.01"/><line x1="16" y1="10" x2="16" y2="10.01"/><line x1="12" y1="10" x2="12" y2="10.01"/><line x1="8" y1="14" x2="8" y2="14.01"/><line x1="16" y1="14" x2="16" y2="14.01"/><line x1="12" y1="14" x2="12" y2="14.01"/></svg>`;
}

function getMapIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`;
}

function getLocationPinIcon(): string {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
}

function getPhoneIcon(): string {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
}

function getEmailIcon(): string {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;
}

function getClockIcon(): string {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
}

function getIntegrationIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`;
}

export const premiumTemplateService = new PremiumTemplateService();
