/**
 * Industry Configuration System
 * Defines component preferences, styling, and content strategy for each industry
 */

export interface IndustryConfig {
  name: string;
  subIndustries: string[];
  componentPreferences: {
    heroes: string[];
    services: string[];
    about: string[];
    socialProof: string[];
    cta: string[];
    portfolio: string[];
  };
  colorSchemes: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  }[];
  typography: {
    headingFont: string;
    bodyFont: string;
    style: 'modern' | 'classic' | 'bold' | 'elegant' | 'playful';
  }[];
  contentTone: 'professional' | 'friendly' | 'bold' | 'luxury' | 'casual' | 'technical' | 'warm';
  requiredSections: string[];
  optionalSections: string[];
  animationStyle: 'subtle' | 'moderate' | 'bold' | 'minimal';
}

export const INDUSTRIES: Record<string, IndustryConfig> = {
  'professional-services': {
    name: 'Professional Services',
    subIndustries: [
      'Legal Services',
      'Accounting & Tax',
      'Consulting',
      'Financial Advisory',
      'Real Estate',
      'Insurance',
      'HR Consulting',
      'Business Coaching'
    ],
    componentPreferences: {
      heroes: ['minimal-professional', 'trust-builder', 'credentials-hero', 'video-introduction', 'split-value-prop'],
      services: ['services-cards-detailed', 'services-timeline', 'services-tabs', 'practice-areas'],
      about: ['team-expertise', 'credentials-timeline', 'mission-values', 'stats-trust'],
      socialProof: ['testimonials-detailed', 'case-studies', 'certifications', 'client-logos'],
      cta: ['consultation-cta', 'contact-inline', 'calendar-booking', 'footer-cta'],
      portfolio: ['case-studies-grid', 'success-stories', 'results-showcase']
    },
    colorSchemes: [
      { primary: '#1e3a8a', secondary: '#60a5fa', accent: '#fbbf24', background: '#ffffff', text: '#1f2937' },
      { primary: '#0f172a', secondary: '#94a3b8', accent: '#3b82f6', background: '#f8fafc', text: '#334155' },
      { primary: '#7c3aed', secondary: '#a78bfa', accent: '#fbbf24', background: '#faf5ff', text: '#581c87' },
      { primary: '#064e3b', secondary: '#10b981', accent: '#fcd34d', background: '#ecfdf5', text: '#065f46' }
    ],
    typography: [
      { headingFont: 'Playfair Display', bodyFont: 'Inter', style: 'classic' },
      { headingFont: 'Montserrat', bodyFont: 'Open Sans', style: 'modern' },
      { headingFont: 'Merriweather', bodyFont: 'Lato', style: 'elegant' }
    ],
    contentTone: 'professional',
    requiredSections: ['hero', 'services', 'about', 'testimonials', 'contact'],
    optionalSections: ['team', 'certifications', 'case-studies', 'faq', 'blog-preview'],
    animationStyle: 'subtle'
  },

  'creative': {
    name: 'Creative & Design',
    subIndustries: [
      'Graphic Design',
      'Web Design',
      'Photography',
      'Videography',
      'Interior Design',
      'Fashion Design',
      'Illustration',
      'Animation'
    ],
    componentPreferences: {
      heroes: ['portfolio-showcase', 'creative-bold', 'visual-story', 'fullscreen-video', 'split-creative'],
      services: ['services-creative-cards', 'services-masonry', 'services-visual', 'process-timeline'],
      about: ['creative-story', 'visual-about', 'philosophy', 'awards-showcase'],
      socialProof: ['portfolio-highlights', 'client-testimonials', 'awards', 'press-features'],
      cta: ['project-inquiry', 'portfolio-cta', 'creative-contact', 'collaboration-cta'],
      portfolio: ['masonry-grid', 'justified-grid', 'carousel-showcase', 'filterable-portfolio', 'lightbox-gallery', 'case-study-detail']
    },
    colorSchemes: [
      { primary: '#000000', secondary: '#ffffff', accent: '#ff6b6b', background: '#fafafa', text: '#1a1a1a' },
      { primary: '#6366f1', secondary: '#a855f7', accent: '#ec4899', background: '#ffffff', text: '#0f172a' },
      { primary: '#f97316', secondary: '#fb923c', accent: '#fbbf24', background: '#fffbeb', text: '#78350f' },
      { primary: '#be185d', secondary: '#f472b6', accent: '#fcd34d', background: '#fdf2f8', text: '#831843' }
    ],
    typography: [
      { headingFont: 'Bebas Neue', bodyFont: 'Roboto', style: 'bold' },
      { headingFont: 'Poppins', bodyFont: 'Inter', style: 'modern' },
      { headingFont: 'Abril Fatface', bodyFont: 'Lato', style: 'playful' }
    ],
    contentTone: 'bold',
    requiredSections: ['hero', 'portfolio', 'about', 'services', 'contact'],
    optionalSections: ['testimonials', 'awards', 'process', 'blog', 'social-feed'],
    animationStyle: 'bold'
  },

  'technology': {
    name: 'Technology & Software',
    subIndustries: [
      'SaaS',
      'Mobile Apps',
      'Software Development',
      'IT Services',
      'Cybersecurity',
      'Cloud Services',
      'AI/ML Solutions',
      'Blockchain'
    ],
    componentPreferences: {
      heroes: ['product-hero', 'saas-hero', 'tech-bold', 'animated-product', 'value-proposition'],
      services: ['features-grid', 'features-tabs', 'features-comparison', 'tech-stack'],
      about: ['company-story', 'tech-expertise', 'innovation-focus', 'team-tech'],
      socialProof: ['customer-logos', 'reviews-carousel', 'stats-metrics', 'integrations'],
      cta: ['free-trial', 'demo-request', 'get-started', 'pricing-cta'],
      portfolio: ['product-showcase', 'integrations-grid', 'use-cases', 'customer-stories']
    },
    colorSchemes: [
      { primary: '#2563eb', secondary: '#60a5fa', accent: '#10b981', background: '#ffffff', text: '#111827' },
      { primary: '#7c3aed', secondary: '#a78bfa', accent: '#06b6d4', background: '#f9fafb', text: '#1f2937' },
      { primary: '#0891b2', secondary: '#06b6d4', accent: '#fbbf24', background: '#ecfeff', text: '#164e63' },
      { primary: '#000000', secondary: '#4f46e5', accent: '#10b981', background: '#ffffff', text: '#0f172a' }
    ],
    typography: [
      { headingFont: 'Inter', bodyFont: 'Inter', style: 'modern' },
      { headingFont: 'Space Grotesk', bodyFont: 'Inter', style: 'modern' },
      { headingFont: 'Manrope', bodyFont: 'Open Sans', style: 'modern' }
    ],
    contentTone: 'technical',
    requiredSections: ['hero', 'features', 'about', 'social-proof', 'cta'],
    optionalSections: ['pricing', 'integrations', 'use-cases', 'documentation', 'api-preview'],
    animationStyle: 'moderate'
  },

  'health-wellness': {
    name: 'Health & Wellness',
    subIndustries: [
      'Medical Practice',
      'Dental Care',
      'Mental Health',
      'Fitness Training',
      'Nutrition Coaching',
      'Yoga & Meditation',
      'Physical Therapy',
      'Spa & Wellness'
    ],
    componentPreferences: {
      heroes: ['welcoming-hero', 'care-focused', 'trust-building', 'video-testimonial', 'health-journey'],
      services: ['services-compassionate', 'services-detailed', 'treatment-options', 'programs-grid'],
      about: ['mission-care', 'team-compassion', 'facility-showcase', 'credentials-trust'],
      socialProof: ['patient-testimonials', 'success-transformations', 'certifications', 'ratings'],
      cta: ['appointment-booking', 'consultation-cta', 'contact-caring', 'emergency-contact'],
      portfolio: ['before-after', 'success-stories', 'transformations', 'patient-journeys']
    },
    colorSchemes: [
      { primary: '#059669', secondary: '#34d399', accent: '#fbbf24', background: '#f0fdf4', text: '#065f46' },
      { primary: '#0891b2', secondary: '#67e8f9', accent: '#fb923c', background: '#ecfeff', text: '#164e63' },
      { primary: '#7c3aed', secondary: '#c4b5fd', accent: '#fde047', background: '#faf5ff', text: '#6b21a8' },
      { primary: '#0369a1', secondary: '#7dd3fc', accent: '#fdba74', background: '#f0f9ff', text: '#075985' }
    ],
    typography: [
      { headingFont: 'Poppins', bodyFont: 'Open Sans', style: 'modern' },
      { headingFont: 'Lora', bodyFont: 'Source Sans Pro', style: 'elegant' },
      { headingFont: 'Nunito', bodyFont: 'Lato', style: 'modern' }
    ],
    contentTone: 'warm',
    requiredSections: ['hero', 'services', 'about', 'testimonials', 'contact'],
    optionalSections: ['team', 'insurance', 'faq', 'blog', 'appointment-booking'],
    animationStyle: 'subtle'
  },

  'food-beverage': {
    name: 'Food & Beverage',
    subIndustries: [
      'Restaurant',
      'Cafe',
      'Bakery',
      'Catering',
      'Food Truck',
      'Bar & Lounge',
      'Personal Chef',
      'Meal Prep Service'
    ],
    componentPreferences: {
      heroes: ['visual-appetite', 'fullscreen-gallery', 'video-experience', 'menu-preview', 'ambiance-hero'],
      services: ['menu-showcase', 'services-visual', 'offerings-grid', 'specialties'],
      about: ['story-passion', 'chef-introduction', 'philosophy-food', 'location-ambiance'],
      socialProof: ['reviews-food', 'instagram-feed', 'press-features', 'ratings'],
      cta: ['reservation-cta', 'order-online', 'catering-inquiry', 'visit-us'],
      portfolio: ['food-gallery', 'menu-photos', 'event-showcase', 'behind-scenes']
    },
    colorSchemes: [
      { primary: '#dc2626', secondary: '#f87171', accent: '#fbbf24', background: '#fef2f2', text: '#7f1d1d' },
      { primary: '#ea580c', secondary: '#fb923c', accent: '#fde047', background: '#fff7ed', text: '#7c2d12' },
      { primary: '#0f766e', secondary: '#5eead4', accent: '#fbbf24', background: '#f0fdfa', text: '#134e4a' },
      { primary: '#000000', secondary: '#d4af37', accent: '#ffffff', background: '#fafafa', text: '#1a1a1a' }
    ],
    typography: [
      { headingFont: 'Playfair Display', bodyFont: 'Lato', style: 'elegant' },
      { headingFont: 'Bebas Neue', bodyFont: 'Roboto', style: 'bold' },
      { headingFont: 'Crimson Text', bodyFont: 'Open Sans', style: 'classic' }
    ],
    contentTone: 'friendly',
    requiredSections: ['hero', 'menu', 'about', 'gallery', 'contact'],
    optionalSections: ['reviews', 'reservations', 'events', 'catering', 'hours-location'],
    animationStyle: 'moderate'
  },

  'ecommerce': {
    name: 'E-commerce & Retail',
    subIndustries: [
      'Fashion',
      'Electronics',
      'Home & Garden',
      'Beauty & Cosmetics',
      'Sports & Outdoors',
      'Handmade & Crafts',
      'Jewelry',
      'Books & Media'
    ],
    componentPreferences: {
      heroes: ['product-showcase', 'promo-hero', 'collection-highlight', 'seasonal-campaign', 'brand-story'],
      services: ['features-benefits', 'shipping-returns', 'customer-service', 'guarantees'],
      about: ['brand-story', 'mission-values', 'sustainability', 'craftsmanship'],
      socialProof: ['customer-reviews', 'ugc-gallery', 'ratings-showcase', 'press-mentions'],
      cta: ['shop-now', 'sale-cta', 'newsletter-signup', 'limited-offer'],
      portfolio: ['product-grid', 'collection-showcase', 'lookbook', 'featured-products']
    },
    colorSchemes: [
      { primary: '#be123c', secondary: '#fb7185', accent: '#fbbf24', background: '#ffffff', text: '#1f2937' },
      { primary: '#000000', secondary: '#ffffff', accent: '#ef4444', background: '#fafafa', text: '#0f172a' },
      { primary: '#7c3aed', secondary: '#c4b5fd', accent: '#f472b6', background: '#faf5ff', text: '#581c87' },
      { primary: '#0891b2', secondary: '#67e8f9', accent: '#fbbf24', background: '#ecfeff', text: '#164e63' }
    ],
    typography: [
      { headingFont: 'Oswald', bodyFont: 'Roboto', style: 'bold' },
      { headingFont: 'Montserrat', bodyFont: 'Open Sans', style: 'modern' },
      { headingFont: 'Libre Baskerville', bodyFont: 'Lato', style: 'elegant' }
    ],
    contentTone: 'friendly',
    requiredSections: ['hero', 'products', 'about', 'reviews', 'cta'],
    optionalSections: ['collections', 'featured-products', 'testimonials', 'blog', 'faq'],
    animationStyle: 'moderate'
  },

  'education': {
    name: 'Education & Training',
    subIndustries: [
      'Online Courses',
      'Tutoring',
      'Coaching',
      'Language Learning',
      'Skill Training',
      'Test Prep',
      'Music Lessons',
      'Art Classes'
    ],
    componentPreferences: {
      heroes: ['learning-hero', 'transformation-promise', 'instructor-intro', 'course-preview', 'student-success'],
      services: ['courses-grid', 'programs-tabs', 'curriculum-timeline', 'learning-paths'],
      about: ['instructor-credentials', 'teaching-philosophy', 'success-method', 'mission-education'],
      socialProof: ['student-testimonials', 'success-stories', 'results-stats', 'certifications'],
      cta: ['enroll-now', 'free-trial', 'consultation', 'download-syllabus'],
      portfolio: ['course-catalog', 'student-work', 'success-showcase', 'curriculum-preview']
    },
    colorSchemes: [
      { primary: '#2563eb', secondary: '#60a5fa', accent: '#fbbf24', background: '#eff6ff', text: '#1e3a8a' },
      { primary: '#7c3aed', secondary: '#a78bfa', accent: '#10b981', background: '#faf5ff', text: '#5b21b6' },
      { primary: '#059669', secondary: '#34d399', accent: '#fbbf24', background: '#ecfdf5', text: '#065f46' },
      { primary: '#dc2626', secondary: '#f87171', accent: '#fde047', background: '#fef2f2', text: '#991b1b' }
    ],
    typography: [
      { headingFont: 'Nunito', bodyFont: 'Open Sans', style: 'modern' },
      { headingFont: 'Raleway', bodyFont: 'Lato', style: 'modern' },
      { headingFont: 'Merriweather', bodyFont: 'Source Sans Pro', style: 'classic' }
    ],
    contentTone: 'friendly',
    requiredSections: ['hero', 'courses', 'about', 'testimonials', 'cta'],
    optionalSections: ['instructor', 'curriculum', 'faq', 'pricing', 'blog'],
    animationStyle: 'moderate'
  },

  'local-services': {
    name: 'Local Services',
    subIndustries: [
      'Home Repair',
      'Cleaning Services',
      'Landscaping',
      'Plumbing',
      'Electrical',
      'HVAC',
      'Pet Services',
      'Event Planning'
    ],
    componentPreferences: {
      heroes: ['local-hero', 'service-area', 'trust-local', 'emergency-service', 'family-business'],
      services: ['services-local', 'services-pricing', 'service-areas', 'emergency-services'],
      about: ['family-story', 'local-roots', 'experience-trust', 'team-local'],
      socialProof: ['local-reviews', 'before-after', 'neighborhood-testimonials', 'guarantees'],
      cta: ['call-now', 'quote-request', 'schedule-service', 'emergency-contact'],
      portfolio: ['project-gallery', 'before-after-grid', 'service-examples', 'work-showcase']
    },
    colorSchemes: [
      { primary: '#dc2626', secondary: '#f87171', accent: '#fbbf24', background: '#fef2f2', text: '#7f1d1d' },
      { primary: '#0891b2', secondary: '#67e8f9', accent: '#fbbf24', background: '#ecfeff', text: '#164e63' },
      { primary: '#059669', secondary: '#34d399', accent: '#fb923c', background: '#ecfdf5', text: '#065f46' },
      { primary: '#1e3a8a', secondary: '#60a5fa', accent: '#fbbf24', background: '#eff6ff', text: '#1e40af' }
    ],
    typography: [
      { headingFont: 'Roboto', bodyFont: 'Open Sans', style: 'modern' },
      { headingFont: 'Montserrat', bodyFont: 'Lato', style: 'modern' },
      { headingFont: 'Poppins', bodyFont: 'Inter', style: 'modern' }
    ],
    contentTone: 'friendly',
    requiredSections: ['hero', 'services', 'about', 'testimonials', 'contact'],
    optionalSections: ['service-areas', 'pricing', 'guarantees', 'faq', 'emergency-services'],
    animationStyle: 'subtle'
  }
};

/**
 * Get industry configuration by key
 */
export function getIndustryConfig(industry: string): IndustryConfig | null {
  return INDUSTRIES[industry] || null;
}

/**
 * Get all available industries
 */
export function getAllIndustries(): { key: string; name: string; subIndustries: string[] }[] {
  return Object.entries(INDUSTRIES).map(([key, config]) => ({
    key,
    name: config.name,
    subIndustries: config.subIndustries
  }));
}

/**
 * Detect industry from business description
 */
export function detectIndustry(businessDescription: string, businessType?: string): string {
  const description = businessDescription.toLowerCase();
  const type = businessType?.toLowerCase() || '';
  
  // Professional Services
  if (
    type.includes('law') || type.includes('legal') || type.includes('attorney') ||
    type.includes('accounting') || type.includes('tax') || type.includes('cpa') ||
    type.includes('consulting') || type.includes('advisor') || type.includes('coach') ||
    description.includes('legal') || description.includes('consulting') ||
    description.includes('accounting') || description.includes('financial advisor')
  ) {
    return 'professional-services';
  }
  
  // Creative & Design
  if (
    type.includes('design') || type.includes('photography') || type.includes('video') ||
    type.includes('creative') || type.includes('art') || type.includes('illustration') ||
    description.includes('design') || description.includes('creative') ||
    description.includes('photography') || description.includes('portfolio')
  ) {
    return 'creative';
  }
  
  // Technology
  if (
    type.includes('software') || type.includes('tech') || type.includes('saas') ||
    type.includes('app') || type.includes('digital') || type.includes('it') ||
    description.includes('software') || description.includes('technology') ||
    description.includes('saas') || description.includes('digital solution')
  ) {
    return 'technology';
  }
  
  // Health & Wellness
  if (
    type.includes('health') || type.includes('medical') || type.includes('wellness') ||
    type.includes('fitness') || type.includes('therapy') || type.includes('clinic') ||
    description.includes('health') || description.includes('medical') ||
    description.includes('wellness') || description.includes('fitness')
  ) {
    return 'health-wellness';
  }
  
  // Food & Beverage
  if (
    type.includes('restaurant') || type.includes('cafe') || type.includes('food') ||
    type.includes('catering') || type.includes('bakery') || type.includes('bar') ||
    description.includes('restaurant') || description.includes('food') ||
    description.includes('catering') || description.includes('dining')
  ) {
    return 'food-beverage';
  }
  
  // E-commerce
  if (
    type.includes('shop') || type.includes('store') || type.includes('ecommerce') ||
    type.includes('retail') || type.includes('fashion') || type.includes('boutique') ||
    description.includes('shop') || description.includes('store') ||
    description.includes('ecommerce') || description.includes('online store')
  ) {
    return 'ecommerce';
  }
  
  // Education
  if (
    type.includes('education') || type.includes('training') || type.includes('course') ||
    type.includes('tutoring') || type.includes('teaching') || type.includes('coaching') ||
    description.includes('education') || description.includes('training') ||
    description.includes('course') || description.includes('learning')
  ) {
    return 'education';
  }
  
  // Local Services
  if (
    type.includes('service') || type.includes('repair') || type.includes('cleaning') ||
    type.includes('plumbing') || type.includes('electrical') || type.includes('hvac') ||
    description.includes('service') || description.includes('repair') ||
    description.includes('home') || description.includes('local')
  ) {
    return 'local-services';
  }
  
  // Default to professional services
  return 'professional-services';
}

/**
 * Select random items from an array
 */
export function selectRandom<T>(items: T[], count: number): T[] {
  const shuffled = [...items].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
