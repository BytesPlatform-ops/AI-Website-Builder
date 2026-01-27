// Industry Analyzer Service - Detects business type and generates design tokens
import { logger } from '@utils/logger.utils';

export interface IndustryProfile {
  industry: string;
  subCategory: string;
  tone: string[];
  keywords: string[];
  suggestedSections: string[];
  ctaTypes: string[];
  trustSignals: string[];
}

export interface DesignTokens {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textMuted: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    accentFont?: string;
  };
  style: {
    borderRadius: 'none' | 'subtle' | 'rounded' | 'pill';
    shadowStyle: 'none' | 'subtle' | 'medium' | 'dramatic';
    spacing: 'compact' | 'comfortable' | 'spacious';
    mood: string;
  };
}

export interface ContentSuggestions {
  heroHeadlines: string[];
  ctaButtons: { primary: string; secondary: string }[];
  aboutIntro: string;
  serviceDescriptionStyle: string;
  testimonialStyle: string;
}

export interface IndustryAnalysis {
  profile: IndustryProfile;
  designTokens: DesignTokens;
  contentSuggestions: ContentSuggestions;
  sectionOrder: string[];
}

// Industry definitions with design profiles
const INDUSTRY_PROFILES: Record<string, Omit<IndustryProfile, 'industry'> & { patterns: string[] }> = {
  restaurant: {
    patterns: ['restaurant', 'cafe', 'bakery', 'bistro', 'diner', 'pizzeria', 'food', 'dining', 'kitchen', 'chef', 'catering', 'bar', 'grill', 'sushi', 'cuisine'],
    subCategory: 'Food & Dining',
    tone: ['warm', 'inviting', 'appetizing', 'friendly'],
    keywords: ['menu', 'reservations', 'order', 'fresh', 'delicious', 'authentic'],
    suggestedSections: ['hero', 'featured-menu', 'about-story', 'full-menu', 'testimonials', 'location', 'reservation-cta', 'footer'],
    ctaTypes: ['Order Online', 'Reserve a Table', 'View Menu', 'Call Us'],
    trustSignals: ['Yelp Rating', 'Years in Business', 'Local Favorite', 'Chef Credentials'],
  },
  
  legal: {
    patterns: ['law', 'legal', 'attorney', 'lawyer', 'firm', 'litigation', 'counsel', 'advocate', 'barrister', 'solicitor', 'paralegal', 'justice'],
    subCategory: 'Legal Services',
    tone: ['professional', 'trustworthy', 'authoritative', 'confident'],
    keywords: ['experience', 'justice', 'representation', 'consultation', 'expertise', 'results'],
    suggestedSections: ['hero', 'practice-areas', 'attorney-profiles', 'case-results', 'testimonials', 'free-consultation', 'contact', 'footer'],
    ctaTypes: ['Free Consultation', 'Schedule a Call', 'Get Legal Help', 'Contact Us'],
    trustSignals: ['Years of Experience', 'Cases Won', 'Super Lawyers', 'Bar Association'],
  },

  healthcare: {
    patterns: ['health', 'medical', 'clinic', 'doctor', 'hospital', 'dental', 'dentist', 'therapy', 'wellness', 'care', 'physician', 'nurse', 'pharmacy', 'chiropractic', 'optometry'],
    subCategory: 'Healthcare',
    tone: ['caring', 'professional', 'reassuring', 'clean'],
    keywords: ['care', 'health', 'wellness', 'treatment', 'patient', 'comfort'],
    suggestedSections: ['hero', 'services', 'team', 'patient-info', 'testimonials', 'insurance', 'appointment', 'location', 'footer'],
    ctaTypes: ['Book Appointment', 'Call Now', 'Patient Portal', 'Learn More'],
    trustSignals: ['Board Certified', 'Years of Care', 'Patient Reviews', 'Accreditations'],
  },

  technology: {
    patterns: ['tech', 'software', 'app', 'digital', 'saas', 'startup', 'ai', 'cloud', 'cyber', 'data', 'dev', 'code', 'web', 'mobile', 'it', 'innovation'],
    subCategory: 'Technology',
    tone: ['innovative', 'modern', 'cutting-edge', 'dynamic'],
    keywords: ['innovation', 'solutions', 'transform', 'scale', 'automate', 'optimize'],
    suggestedSections: ['hero', 'features', 'how-it-works', 'pricing', 'testimonials', 'integrations', 'cta', 'footer'],
    ctaTypes: ['Get Started', 'Start Free Trial', 'Book a Demo', 'Learn More'],
    trustSignals: ['Trusted by X Companies', 'Uptime SLA', 'Security Certified', 'Customer Count'],
  },

  fitness: {
    patterns: ['gym', 'fitness', 'workout', 'training', 'personal trainer', 'yoga', 'pilates', 'crossfit', 'athletic', 'sports', 'martial arts', 'boxing'],
    subCategory: 'Fitness & Wellness',
    tone: ['energetic', 'motivating', 'powerful', 'inspiring'],
    keywords: ['transform', 'strength', 'goals', 'results', 'energy', 'motivation'],
    suggestedSections: ['hero', 'programs', 'trainers', 'schedule', 'pricing', 'testimonials', 'trial-cta', 'location', 'footer'],
    ctaTypes: ['Start Your Journey', 'Free Trial', 'Join Now', 'Book a Session'],
    trustSignals: ['Certified Trainers', 'Success Stories', 'Member Count', 'Years Transforming'],
  },

  realestate: {
    patterns: ['real estate', 'realty', 'property', 'home', 'house', 'apartment', 'condo', 'broker', 'agent', 'mortgage', 'listing'],
    subCategory: 'Real Estate',
    tone: ['trustworthy', 'sophisticated', 'welcoming', 'professional'],
    keywords: ['dream home', 'investment', 'property', 'market', 'neighborhood', 'lifestyle'],
    suggestedSections: ['hero', 'featured-listings', 'services', 'about-agent', 'testimonials', 'market-stats', 'contact', 'footer'],
    ctaTypes: ['View Listings', 'Schedule Viewing', 'Get Home Value', 'Contact Agent'],
    trustSignals: ['Homes Sold', 'Years Experience', 'Top Producer', 'Client Reviews'],
  },

  creative: {
    patterns: ['design', 'photography', 'photo', 'creative', 'art', 'studio', 'portfolio', 'graphic', 'brand', 'visual', 'video', 'film', 'media', 'agency'],
    subCategory: 'Creative Services',
    tone: ['artistic', 'elegant', 'creative', 'bold'],
    keywords: ['vision', 'creative', 'story', 'design', 'capture', 'brand'],
    suggestedSections: ['hero', 'portfolio-grid', 'services', 'about', 'process', 'testimonials', 'contact', 'footer'],
    ctaTypes: ['View Portfolio', 'Get a Quote', 'Start a Project', 'Book a Session'],
    trustSignals: ['Projects Completed', 'Happy Clients', 'Awards', 'Featured In'],
  },

  education: {
    patterns: ['school', 'education', 'tutor', 'teaching', 'learning', 'academy', 'course', 'training', 'university', 'college', 'instructor'],
    subCategory: 'Education',
    tone: ['inspiring', 'knowledgeable', 'supportive', 'professional'],
    keywords: ['learn', 'grow', 'success', 'knowledge', 'skills', 'future'],
    suggestedSections: ['hero', 'programs', 'instructors', 'success-stories', 'enrollment', 'faq', 'contact', 'footer'],
    ctaTypes: ['Enroll Now', 'Learn More', 'Get Course Info', 'Schedule Tour'],
    trustSignals: ['Students Taught', 'Success Rate', 'Certifications', 'Industry Partners'],
  },

  ecommerce: {
    patterns: ['shop', 'store', 'retail', 'boutique', 'ecommerce', 'products', 'fashion', 'clothing', 'jewelry', 'accessories', 'marketplace'],
    subCategory: 'Retail & E-commerce',
    tone: ['trendy', 'appealing', 'trustworthy', 'exciting'],
    keywords: ['collection', 'style', 'quality', 'exclusive', 'new arrivals', 'bestseller'],
    suggestedSections: ['hero', 'featured-products', 'categories', 'bestsellers', 'about-brand', 'reviews', 'newsletter', 'footer'],
    ctaTypes: ['Shop Now', 'View Collection', 'Get 10% Off', 'Explore'],
    trustSignals: ['Free Shipping', 'Easy Returns', 'Secure Checkout', 'Customer Reviews'],
  },

  consulting: {
    patterns: ['consult', 'advisor', 'coach', 'mentor', 'strategy', 'management', 'business', 'financial', 'accounting', 'cpa', 'bookkeep'],
    subCategory: 'Business Consulting',
    tone: ['professional', 'expert', 'results-driven', 'strategic'],
    keywords: ['strategy', 'growth', 'results', 'expertise', 'solutions', 'optimize'],
    suggestedSections: ['hero', 'services', 'process', 'case-studies', 'about', 'testimonials', 'consultation-cta', 'footer'],
    ctaTypes: ['Book Consultation', 'Get Started', 'Learn More', 'Contact Us'],
    trustSignals: ['Years Experience', 'Clients Served', 'Revenue Generated', 'Industry Expert'],
  },
};

// Design token presets for different industries
const DESIGN_PRESETS: Record<string, Partial<DesignTokens>> = {
  restaurant: {
    colors: {
      primary: '#8B4513',      // Warm brown
      secondary: '#D2691E',    // Chocolate
      accent: '#FF6B35',       // Appetizing orange
      background: '#FFF8F0',   // Cream
      surface: '#FFFFFF',
      text: '#3D2914',
      textMuted: '#8B7355',
    },
    typography: {
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'Lato', -apple-system, sans-serif",
      accentFont: "'Sacramento', cursive",
    },
    style: {
      borderRadius: 'rounded',
      shadowStyle: 'subtle',
      spacing: 'comfortable',
      mood: 'warm and inviting',
    },
  },

  legal: {
    colors: {
      primary: '#1a365d',      // Deep navy
      secondary: '#2c5282',    // Royal blue
      accent: '#c9a227',       // Gold
      background: '#f7f8fa',   // Light gray
      surface: '#FFFFFF',
      text: '#1a202c',
      textMuted: '#718096',
    },
    typography: {
      headingFont: "'Merriweather', Georgia, serif",
      bodyFont: "'Source Sans Pro', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'subtle',
      shadowStyle: 'subtle',
      spacing: 'spacious',
      mood: 'professional and trustworthy',
    },
  },

  healthcare: {
    colors: {
      primary: '#0891b2',      // Teal
      secondary: '#06b6d4',    // Cyan
      accent: '#10b981',       // Green
      background: '#f0fdfa',   // Light teal
      surface: '#FFFFFF',
      text: '#134e4a',
      textMuted: '#5eead4',
    },
    typography: {
      headingFont: "'Poppins', -apple-system, sans-serif",
      bodyFont: "'Open Sans', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'rounded',
      shadowStyle: 'subtle',
      spacing: 'spacious',
      mood: 'clean and caring',
    },
  },

  technology: {
    colors: {
      primary: '#6366f1',      // Indigo
      secondary: '#8b5cf6',    // Purple
      accent: '#06b6d4',       // Cyan
      background: '#0f172a',   // Dark slate
      surface: '#1e293b',
      text: '#f1f5f9',
      textMuted: '#94a3b8',
    },
    typography: {
      headingFont: "'Inter', -apple-system, sans-serif",
      bodyFont: "'Inter', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'rounded',
      shadowStyle: 'dramatic',
      spacing: 'comfortable',
      mood: 'modern and innovative',
    },
  },

  fitness: {
    colors: {
      primary: '#dc2626',      // Red
      secondary: '#f97316',    // Orange
      accent: '#facc15',       // Yellow
      background: '#18181b',   // Dark
      surface: '#27272a',
      text: '#fafafa',
      textMuted: '#a1a1aa',
    },
    typography: {
      headingFont: "'Bebas Neue', Impact, sans-serif",
      bodyFont: "'Roboto', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'subtle',
      shadowStyle: 'dramatic',
      spacing: 'compact',
      mood: 'energetic and powerful',
    },
  },

  realestate: {
    colors: {
      primary: '#0f766e',      // Teal
      secondary: '#115e59',    // Dark teal
      accent: '#d4af37',       // Gold
      background: '#f8fafc',   // Light
      surface: '#FFFFFF',
      text: '#1e293b',
      textMuted: '#64748b',
    },
    typography: {
      headingFont: "'Cormorant Garamond', Georgia, serif",
      bodyFont: "'Nunito', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'subtle',
      shadowStyle: 'medium',
      spacing: 'spacious',
      mood: 'sophisticated and trustworthy',
    },
  },

  creative: {
    colors: {
      primary: '#1a1a1a',      // Black
      secondary: '#404040',    // Dark gray
      accent: '#ff3366',       // Pink
      background: '#fafafa',   // Off-white
      surface: '#FFFFFF',
      text: '#1a1a1a',
      textMuted: '#737373',
    },
    typography: {
      headingFont: "'Space Grotesk', -apple-system, sans-serif",
      bodyFont: "'DM Sans', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'none',
      shadowStyle: 'none',
      spacing: 'spacious',
      mood: 'minimal and artistic',
    },
  },

  education: {
    colors: {
      primary: '#4f46e5',      // Indigo
      secondary: '#7c3aed',    // Purple
      accent: '#f59e0b',       // Amber
      background: '#fef3c7',   // Light amber
      surface: '#FFFFFF',
      text: '#1f2937',
      textMuted: '#6b7280',
    },
    typography: {
      headingFont: "'Quicksand', -apple-system, sans-serif",
      bodyFont: "'Nunito', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'rounded',
      shadowStyle: 'subtle',
      spacing: 'comfortable',
      mood: 'friendly and inspiring',
    },
  },

  ecommerce: {
    colors: {
      primary: '#000000',      // Black
      secondary: '#171717',    // Near black
      accent: '#f43f5e',       // Rose
      background: '#ffffff',   // White
      surface: '#f5f5f5',
      text: '#171717',
      textMuted: '#737373',
    },
    typography: {
      headingFont: "'Montserrat', -apple-system, sans-serif",
      bodyFont: "'Open Sans', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'subtle',
      shadowStyle: 'subtle',
      spacing: 'comfortable',
      mood: 'clean and trendy',
    },
  },

  consulting: {
    colors: {
      primary: '#1e3a5f',      // Navy
      secondary: '#2563eb',    // Blue
      accent: '#10b981',       // Emerald
      background: '#f8fafc',   // Light
      surface: '#FFFFFF',
      text: '#0f172a',
      textMuted: '#64748b',
    },
    typography: {
      headingFont: "'IBM Plex Sans', -apple-system, sans-serif",
      bodyFont: "'IBM Plex Sans', -apple-system, sans-serif",
    },
    style: {
      borderRadius: 'subtle',
      shadowStyle: 'subtle',
      spacing: 'spacious',
      mood: 'professional and strategic',
    },
  },
};

// Default design tokens for unclassified businesses
const DEFAULT_DESIGN_TOKENS: DesignTokens = {
  colors: {
    primary: '#3b82f6',
    secondary: '#6366f1',
    accent: '#f59e0b',
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#1e293b',
    textMuted: '#64748b',
  },
  typography: {
    headingFont: "'Inter', -apple-system, sans-serif",
    bodyFont: "'Inter', -apple-system, sans-serif",
  },
  style: {
    borderRadius: 'rounded',
    shadowStyle: 'subtle',
    spacing: 'comfortable',
    mood: 'modern and professional',
  },
};

class IndustryAnalyzerService {
  /**
   * Analyze business and return industry profile with design tokens
   */
  analyzeBusinessDescription(
    businessName: string,
    description: string,
    services: string[]
  ): IndustryAnalysis {
    // Combine all text for analysis
    const textToAnalyze = `${businessName} ${description} ${services.join(' ')}`.toLowerCase();
    
    // Detect industry
    const industry = this.detectIndustry(textToAnalyze);
    
    logger.info('Industry detected', { businessName, industry });

    // Get profile and design tokens
    const profile = this.getIndustryProfile(industry);
    const designTokens = this.getDesignTokens(industry);
    const contentSuggestions = this.generateContentSuggestions(industry, businessName, services);
    const sectionOrder = profile.suggestedSections;

    return {
      profile,
      designTokens,
      contentSuggestions,
      sectionOrder,
    };
  }

  /**
   * Detect industry from text
   */
  private detectIndustry(text: string): string {
    let bestMatch = 'consulting'; // Default fallback
    let highestScore = 0;

    for (const [industry, data] of Object.entries(INDUSTRY_PROFILES)) {
      let score = 0;
      for (const pattern of data.patterns) {
        if (text.includes(pattern.toLowerCase())) {
          // Give higher weight to more specific matches
          score += pattern.length > 5 ? 2 : 1;
        }
      }
      
      if (score > highestScore) {
        highestScore = score;
        bestMatch = industry;
      }
    }

    return bestMatch;
  }

  /**
   * Get industry profile
   */
  private getIndustryProfile(industry: string): IndustryProfile {
    const data = INDUSTRY_PROFILES[industry] || INDUSTRY_PROFILES.consulting;
    return {
      industry,
      subCategory: data.subCategory,
      tone: data.tone,
      keywords: data.keywords,
      suggestedSections: data.suggestedSections,
      ctaTypes: data.ctaTypes,
      trustSignals: data.trustSignals,
    };
  }

  /**
   * Get design tokens for industry
   */
  private getDesignTokens(industry: string): DesignTokens {
    const preset = DESIGN_PRESETS[industry];
    if (!preset) {
      return DEFAULT_DESIGN_TOKENS;
    }

    return {
      colors: { ...DEFAULT_DESIGN_TOKENS.colors, ...preset.colors },
      typography: { ...DEFAULT_DESIGN_TOKENS.typography, ...preset.typography },
      style: { ...DEFAULT_DESIGN_TOKENS.style, ...preset.style },
    } as DesignTokens;
  }

  /**
   * Generate content suggestions based on industry
   */
  private generateContentSuggestions(
    industry: string,
    businessName: string,
    services: string[]
  ): ContentSuggestions {
    const profile = INDUSTRY_PROFILES[industry] || INDUSTRY_PROFILES.consulting;
    
    // Generate industry-specific headlines
    const heroHeadlines = this.generateHeadlines(industry, businessName, profile.tone);
    
    // Generate CTAs
    const ctaButtons = this.generateCTAs(profile.ctaTypes);
    
    // Generate about intro style
    const aboutIntro = this.generateAboutIntro(industry, businessName);
    
    return {
      heroHeadlines,
      ctaButtons,
      aboutIntro,
      serviceDescriptionStyle: this.getServiceDescriptionStyle(industry),
      testimonialStyle: this.getTestimonialStyle(industry),
    };
  }

  private generateHeadlines(industry: string, businessName: string, tone: string[]): string[] {
    const templates: Record<string, string[]> = {
      restaurant: [
        `Where Every Bite Tells a Story`,
        `Crafted with Passion, Served with Love`,
        `Experience Culinary Excellence`,
        `Your Neighborhood's Favorite Gathering Place`,
      ],
      legal: [
        `Justice. Integrity. Results.`,
        `Experienced Legal Representation You Can Trust`,
        `Fighting for Your Rights Since Day One`,
        `Your Case Deserves Dedicated Advocates`,
      ],
      healthcare: [
        `Compassionate Care, Exceptional Results`,
        `Your Health, Our Priority`,
        `Where Healing Begins`,
        `Dedicated to Your Wellbeing`,
      ],
      technology: [
        `Innovation That Drives Results`,
        `Transform Your Business with Technology`,
        `Building the Future, Today`,
        `Smart Solutions for Modern Challenges`,
      ],
      fitness: [
        `Transform Your Body. Transform Your Life.`,
        `Unleash Your Potential`,
        `Where Champions Are Made`,
        `Your Journey to Greatness Starts Here`,
      ],
      realestate: [
        `Find Your Dream Home`,
        `Opening Doors to New Beginnings`,
        `Your Perfect Space Awaits`,
        `Home is Where Your Story Begins`,
      ],
      creative: [
        `Bringing Visions to Life`,
        `Where Creativity Meets Excellence`,
        `Stories Worth Telling`,
        `Elevate Your Brand`,
      ],
      education: [
        `Unlock Your Potential`,
        `Where Learning Comes to Life`,
        `Empowering Tomorrow's Leaders`,
        `Your Success Story Starts Here`,
      ],
      ecommerce: [
        `Discover Your New Favorites`,
        `Curated for the Modern You`,
        `Quality Meets Style`,
        `Shop the Difference`,
      ],
      consulting: [
        `Strategic Solutions for Real Results`,
        `Elevate Your Business`,
        `Expert Guidance, Proven Results`,
        `Partner in Your Success`,
      ],
    };

    return templates[industry] || templates.consulting;
  }

  private generateCTAs(ctaTypes: string[]): { primary: string; secondary: string }[] {
    return [
      { primary: ctaTypes[0] || 'Get Started', secondary: ctaTypes[1] || 'Learn More' },
      { primary: ctaTypes[1] || 'Contact Us', secondary: ctaTypes[2] || 'View More' },
    ];
  }

  private generateAboutIntro(industry: string, businessName: string): string {
    const intros: Record<string, string> = {
      restaurant: `At ${businessName}, we believe that great food brings people together. Every dish we serve is crafted with passion, using the finest ingredients sourced from local suppliers.`,
      legal: `${businessName} was founded on the principle that everyone deserves exceptional legal representation. With decades of combined experience, our team is committed to fighting for your rights.`,
      healthcare: `At ${businessName}, your health and comfort are our top priorities. Our dedicated team of professionals combines cutting-edge medicine with compassionate care.`,
      technology: `${businessName} is on a mission to transform how businesses operate in the digital age. We combine innovative technology with deep industry expertise.`,
      fitness: `At ${businessName}, we're more than just a gym—we're a community dedicated to helping you become the best version of yourself.`,
      realestate: `${businessName} has been helping families find their perfect homes for years. We combine market expertise with a personalized approach.`,
      creative: `${businessName} is a creative studio dedicated to bringing bold visions to life. We craft compelling visual stories that resonate.`,
      education: `At ${businessName}, we believe in the transformative power of education. Our programs are designed to inspire curiosity and foster growth.`,
      ecommerce: `${businessName} was born from a passion for quality and style. We curate exceptional products that elevate your everyday life.`,
      consulting: `${businessName} partners with organizations to solve their most complex challenges. We bring strategic insight and proven methodologies.`,
    };

    return intros[industry] || intros.consulting;
  }

  private getServiceDescriptionStyle(industry: string): string {
    const styles: Record<string, string> = {
      restaurant: 'appetizing and sensory',
      legal: 'authoritative and reassuring',
      healthcare: 'caring and informative',
      technology: 'innovative and benefit-focused',
      fitness: 'motivating and action-oriented',
      realestate: 'aspirational and detailed',
      creative: 'artistic and expressive',
      education: 'inspiring and growth-focused',
      ecommerce: 'appealing and value-driven',
      consulting: 'strategic and results-oriented',
    };
    return styles[industry] || styles.consulting;
  }

  private getTestimonialStyle(industry: string): string {
    const styles: Record<string, string> = {
      restaurant: 'casual and enthusiastic',
      legal: 'grateful and professional',
      healthcare: 'heartfelt and personal',
      technology: 'results-focused and specific',
      fitness: 'transformative and inspiring',
      realestate: 'emotional and story-driven',
      creative: 'appreciative and descriptive',
      education: 'proud and achievement-focused',
      ecommerce: 'satisfied and specific',
      consulting: 'professional and outcome-focused',
    };
    return styles[industry] || styles.consulting;
  }

  /**
   * Override design tokens with user-provided colors
   */
  mergeWithUserColors(
    tokens: DesignTokens,
    userColors?: { primary?: string; secondary?: string; accent?: string }
  ): DesignTokens {
    if (!userColors) return tokens;

    return {
      ...tokens,
      colors: {
        ...tokens.colors,
        ...(userColors.primary && { primary: userColors.primary }),
        ...(userColors.secondary && { secondary: userColors.secondary }),
        ...(userColors.accent && { accent: userColors.accent }),
      },
    };
  }
}

export const industryAnalyzerService = new IndustryAnalyzerService();
