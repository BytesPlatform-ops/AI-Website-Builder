// Premium Template Service - Modular, industry-aware templates
import { DesignTokens, IndustryAnalysis } from './industry-analyzer.service';
import { GeneratedContent } from './ai-content.service';
import { StockImage } from './stock-image.service';
import { logger } from '@utils/logger.utils';

export interface SectionData {
  businessName: string;
  tagline?: string;
  about?: string;
  services: string[];
  contactInfo: {
    email?: string;
    phone?: string;
    address?: string;
  };
  logoUrl?: string;
  // AI-generated content
  aiContent?: GeneratedContent;
  // Stock images for sections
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
   * Generate complete HTML for a website
   */
  generateHTML(data: SectionData, analysis: IndustryAnalysis): string {
    const { designTokens, sectionOrder, profile } = analysis;
    
    logger.info('Generating premium template', { 
      industry: profile.industry, 
      sections: sectionOrder.length 
    });

    // Generate each section
    const sectionsHtml = sectionOrder
      .map(sectionId => {
        const generator = SECTION_GENERATORS[sectionId];
        if (generator) {
          return generator(data, analysis);
        }
        logger.warn('Unknown section', { sectionId });
        return '';
      })
      .filter(Boolean)
      .join('\n\n');

    // Assemble full HTML
    return this.assembleHTML(data, sectionsHtml, analysis);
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
    <meta name="description" content="${escapeHtml(seoDescription)}">
    <meta name="keywords" content="${escapeHtml(keywords)}">
    <meta property="og:title" content="${escapeHtml(seoTitle)}">
    <meta property="og:description" content="${escapeHtml(seoDescription)}">
    <meta property="og:type" content="website">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(seoTitle)}">
    <meta name="twitter:description" content="${escapeHtml(seoDescription)}">
    <title>${escapeHtml(seoTitle)}</title>
    
    <!-- Preconnect to Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    
    <!-- Google Fonts -->
    ${generateGoogleFontsLink(designTokens.typography)}
    
    <!-- Styles -->
    <style>
      ${generatePremiumCSS(designTokens)}
    </style>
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
  
  // Use AI-generated content if available, otherwise fall back to suggestions
  const aiHero = data.aiContent?.hero;
  const headline = aiHero?.headline || contentSuggestions.heroHeadlines[0];
  const subheadline = aiHero?.subheadline || data.about?.substring(0, 150) || `Welcome to ${data.businessName}.`;
  const ctaPrimary = aiHero?.ctaPrimary || contentSuggestions.ctaButtons[0]?.primary;
  const ctaSecondary = aiHero?.ctaSecondary || contentSuggestions.ctaButtons[0]?.secondary;
  
  // Use stock image for hero background if available
  const heroImage = data.stockImages?.hero;
  const heroBackgroundStyle = heroImage 
    ? `background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('${heroImage.url}'); background-size: cover; background-position: center;`
    : '';
  
  const isDark = isColorDark(designTokens.colors.background);
  
  return `
    <section class="hero" id="home" style="${heroBackgroundStyle}">
      <div class="hero-background">
        <div class="hero-gradient"></div>
        ${!heroImage ? '<div class="hero-pattern"></div>' : ''}
      </div>
      <div class="hero-content">
        <div class="hero-badge">${profile.subCategory}</div>
        <h1 class="hero-title">${escapeHtml(headline)}</h1>
        <p class="hero-subtitle">${escapeHtml(subheadline)}</p>
        <div class="hero-cta-group">
          <a href="#contact" class="btn btn-primary btn-lg">${ctaPrimary}</a>
          <a href="#about" class="btn btn-secondary btn-lg">${ctaSecondary}</a>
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
      ${heroImage ? `<div class="hero-image-credit">Photo by <a href="${heroImage.photographerUrl}" target="_blank" rel="noopener">${heroImage.photographer}</a></div>` : ''}
      <div class="hero-scroll-indicator">
        <span>Scroll</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>`;
}

function generateServicesSection(data: SectionData, analysis: IndustryAnalysis): string {
  const { profile } = analysis;
  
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
  
  return `
    <section class="services-section" id="services">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">What We Offer</span>
          <h2 class="section-title">${escapeHtml(headline)}</h2>
          <p class="section-subtitle">${escapeHtml(subheadline)}</p>
        </div>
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
        </div>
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
  
  return `
    <section class="testimonials-section" id="testimonials">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Testimonials</span>
          <h2 class="section-title">${escapeHtml(headline)}</h2>
          <p class="section-subtitle">Real stories from satisfied customers</p>
        </div>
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
        </div>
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
                  <span>${escapeHtml(data.contactInfo.email)}</span>
                </div>
              ` : ''}
              ${data.contactInfo.phone ? `
                <div class="contact-item">
                  ${getPhoneIcon()}
                  <span>${escapeHtml(data.contactInfo.phone)}</span>
                </div>
              ` : ''}
              ${data.contactInfo.address ? `
                <div class="contact-item">
                  ${getLocationPinIcon()}
                  <span>${escapeHtml(data.contactInfo.address)}</span>
                </div>
              ` : ''}
            </div>
          </div>
          <div class="contact-form-container">
            <form class="contact-form" id="contact-form">
              <div class="form-group">
                <label for="name">Your Name</label>
                <input type="text" id="name" name="name" required placeholder="John Doe">
              </div>
              <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" required placeholder="john@example.com">
              </div>
              <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" name="message" rows="5" required placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-block">${cta.primary}</button>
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
  
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h3 class="footer-logo">${escapeHtml(data.businessName)}</h3>
            <p class="footer-tagline">${escapeHtml(tagline)}</p>
          </div>
          <div class="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div class="footer-contact">
            <h4>Contact</h4>
            ${data.contactInfo.email ? `<p>${escapeHtml(data.contactInfo.email)}</p>` : ''}
            ${data.contactInfo.phone ? `<p>${escapeHtml(data.contactInfo.phone)}</p>` : ''}
            ${data.contactInfo.address ? `<p>${escapeHtml(data.contactInfo.address)}</p>` : ''}
          </div>
        </div>
        <div class="footer-bottom">
          <p>${escapeHtml(copyright)}</p>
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
  
  // Create nav links from sections
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return `
    <nav class="navbar" id="navbar">
      <div class="container nav-container">
        <a href="#home" class="nav-brand">
          ${data.logoUrl ? `<img src="${escapeHtml(data.logoUrl)}" alt="${escapeHtml(data.businessName)}" class="nav-logo">` : ''}
          <span class="nav-brand-text">${escapeHtml(data.businessName)}</span>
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
  opacity: 0.5;
  font-size: 0.875rem;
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
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
    } else {
      navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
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
  
  // Form handling
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Show success message
      const btn = this.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.disabled = true;
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        this.reset();
      }, 3000);
    });
  }
  
  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = this.querySelector('input');
      const btn = this.querySelector('button');
      
      btn.textContent = 'Subscribed!';
      input.value = '';
      
      setTimeout(() => {
        btn.textContent = 'Subscribe';
      }, 3000);
    });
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

function getIntegrationIcon(): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`;
}

export const premiumTemplateService = new PremiumTemplateService();
