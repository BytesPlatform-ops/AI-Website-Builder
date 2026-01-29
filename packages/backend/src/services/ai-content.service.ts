// AI Content Service - Generates unique, compelling copy using AI
import OpenAI from 'openai';
import { logger } from '@utils/logger.utils';
import { IndustryAnalysis, IndustryProfile } from './industry-analyzer.service';

export interface ContentGenerationInput {
  businessName: string;
  tagline?: string;
  about?: string;
  services: string[];
  industry: string;
  tone: string[];
  targetAudience?: string;
}

export interface GeneratedContent {
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    stats?: { value: string; label: string }[];
  };
  services: {
    headline: string;
    subheadline: string;
    items: { title: string; description: string; icon?: string }[];
  };
  testimonials: {
    headline: string;
    items: { quote: string; author: string; role: string; company?: string }[];
  };
  cta: {
    headline: string;
    subheadline: string;
    buttonText: string;
  };
  faq: {
    headline: string;
    items: { question: string; answer: string }[];
  };
  footer: {
    tagline: string;
    copyright: string;
  };
  metadata: {
    seoTitle: string;
    seoDescription: string;
    keywords: string[];
  };
}

// Industry-specific prompt templates
const INDUSTRY_PROMPTS: Record<string, string> = {
  restaurant: `You are a creative copywriter for restaurants and dining establishments. 
    Write warm, appetizing content that makes readers hungry and eager to visit.
    Use sensory language about food, ambiance, and the dining experience.
    Emphasize freshness, quality ingredients, and culinary passion.`,
  
  legal: `You are a professional copywriter for law firms and legal services.
    Write authoritative, trustworthy content that instills confidence.
    Emphasize experience, track record, and client advocacy.
    Use professional but accessible language - avoid excessive legal jargon.`,
  
  healthcare: `You are a compassionate copywriter for healthcare providers.
    Write caring, reassuring content that puts patients at ease.
    Emphasize expertise, patient-centered care, and positive outcomes.
    Use warm, professional language that builds trust.`,
  
  technology: `You are an innovative copywriter for tech companies and startups.
    Write dynamic, forward-thinking content that showcases innovation.
    Emphasize efficiency, transformation, and cutting-edge solutions.
    Use modern, energetic language without excessive buzzwords.`,
  
  fitness: `You are a motivational copywriter for fitness and wellness brands.
    Write energetic, inspiring content that motivates action.
    Emphasize transformation, strength, and achieving goals.
    Use powerful, action-oriented language that creates urgency.`,
  
  realestate: `You are a sophisticated copywriter for real estate professionals.
    Write aspirational content about homes, lifestyle, and investment.
    Emphasize expertise, market knowledge, and personalized service.
    Use descriptive, evocative language about properties and communities.`,
  
  creative: `You are a creative copywriter for design and creative agencies.
    Write innovative, artistic content that showcases creativity.
    Emphasize unique vision, brand transformation, and creative excellence.
    Use bold, imaginative language that reflects creative thinking.`,
  
  education: `You are an inspiring copywriter for educational institutions.
    Write engaging content about learning, growth, and achievement.
    Emphasize expert instruction, outcomes, and student success.
    Use encouraging, supportive language that inspires learning.`,
  
  ecommerce: `You are a persuasive copywriter for e-commerce brands.
    Write compelling content that drives purchases and brand loyalty.
    Emphasize quality, value, convenience, and customer satisfaction.
    Use benefit-focused language with clear calls to action.`,
  
  consulting: `You are a strategic copywriter for consulting and professional services.
    Write insightful content that demonstrates expertise and value.
    Emphasize results, ROI, and strategic partnership.
    Use confident, professional language that builds credibility.`,
};

class AIContentService {
  private openai: OpenAI | null = null;
  private readonly DEFAULT_MODEL = 'gpt-4';
  private readonly FALLBACK_MODEL = 'gpt-4o-mini';
  private activeModel: string;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (apiKey && !apiKey.includes('your-') && apiKey.length > 20) {
      this.openai = new OpenAI({ apiKey });
      this.activeModel = process.env.OPENAI_MODEL || this.DEFAULT_MODEL;
      logger.info('AI content service initialized with OpenAI', { model: this.activeModel });
    } else {
      logger.warn('OpenAI API key not configured - using template content');
      this.activeModel = this.FALLBACK_MODEL;
    }
  }

  /**
   * Set the AI model to use
   */
  setModel(model: string): void {
    this.activeModel = model;
    logger.info('AI model changed', { model: this.activeModel });
  }

  /**
   * Get the current active model
   */
  getModel(): string {
    return this.activeModel;
  }

  /**
   * Generate all website content using AI
   */
  async generateWebsiteContent(
    input: ContentGenerationInput,
    analysis: IndustryAnalysis
  ): Promise<GeneratedContent> {
    if (!this.openai) {
      return this.generateFallbackContent(input, analysis);
    }

    try {
      const industryPrompt = INDUSTRY_PROMPTS[input.industry] || INDUSTRY_PROMPTS.consulting;
      
      const systemPrompt = `${industryPrompt}

You are generating website content for "${input.businessName}".
${input.tagline ? `Their tagline is: "${input.tagline}"` : ''}
${input.about ? `About them: "${input.about}"` : ''}
${input.services.length > 0 ? `Their services include: ${input.services.join(', ')}` : ''}

The desired tone is: ${input.tone.join(', ')}.
${input.targetAudience ? `Target audience: ${input.targetAudience}` : ''}

Generate compelling, unique website copy that:
1. Captures the brand's unique value proposition
2. Speaks directly to their target audience
3. Uses the appropriate tone and voice
4. Includes specific, relevant details (not generic filler)
5. Creates emotional connection and urgency`;

      const userPrompt = `Generate complete website content in JSON format with the following structure:
{
  "hero": {
    "headline": "A powerful, attention-grabbing headline (8-12 words max)",
    "subheadline": "A compelling supporting statement (15-25 words)",
    "ctaPrimary": "Primary call-to-action button text (2-4 words)",
    "ctaSecondary": "Secondary CTA text (2-4 words)"
  },
  "about": {
    "headline": "About section headline",
    "paragraphs": ["First paragraph about the company/brand", "Second paragraph about values/mission"],
    "stats": [
      {"value": "10+", "label": "Years Experience"},
      {"value": "500+", "label": "Happy Clients"},
      {"value": "98%", "label": "Satisfaction Rate"}
    ]
  },
  "services": {
    "headline": "Services section headline",
    "subheadline": "Brief description of what you offer",
    "items": [
      {"title": "Service 1", "description": "Brief but compelling description"},
      {"title": "Service 2", "description": "Brief but compelling description"},
      {"title": "Service 3", "description": "Brief but compelling description"}
    ]
  },
  "testimonials": {
    "headline": "Testimonials section headline",
    "items": [
      {"quote": "Authentic-sounding testimonial quote", "author": "Full Name", "role": "Job Title", "company": "Company Name"},
      {"quote": "Another testimonial", "author": "Full Name", "role": "Job Title"}
    ]
  },
  "cta": {
    "headline": "Compelling call-to-action headline",
    "subheadline": "Supporting text that creates urgency",
    "buttonText": "Action verb + benefit"
  },
  "faq": {
    "headline": "FAQ section headline",
    "items": [
      {"question": "Common question 1?", "answer": "Helpful, detailed answer"},
      {"question": "Common question 2?", "answer": "Helpful, detailed answer"},
      {"question": "Common question 3?", "answer": "Helpful, detailed answer"}
    ]
  },
  "footer": {
    "tagline": "Short memorable tagline",
    "copyright": "© 2026 ${input.businessName}. All rights reserved."
  },
  "metadata": {
    "seoTitle": "SEO-optimized page title (50-60 chars)",
    "seoDescription": "Meta description for search results (150-160 chars)",
    "keywords": ["keyword1", "keyword2", "keyword3"]
  }
}

Make the content specific to ${input.businessName}, not generic. Use their actual services: ${input.services.join(', ')}.
Return ONLY valid JSON, no markdown formatting or code blocks.`;

      const response = await this.openai.chat.completions.create({
        model: this.activeModel,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error('No content in AI response');
      }

      // Parse the JSON response
      const parsed = this.parseAIResponse(content);
      
      logger.info('AI content generated successfully', { 
        businessName: input.businessName,
        tokensUsed: response.usage?.total_tokens 
      });

      return parsed;
    } catch (error) {
      logger.error('Failed to generate AI content', { error, businessName: input.businessName });
      return this.generateFallbackContent(input, analysis);
    }
  }

  /**
   * Generate content for a specific section only
   */
  async generateSectionContent(
    section: 'hero' | 'about' | 'services' | 'testimonials' | 'cta' | 'faq',
    input: ContentGenerationInput
  ): Promise<Record<string, unknown>> {
    if (!this.openai) {
      return {};
    }

    const industryPrompt = INDUSTRY_PROMPTS[input.industry] || INDUSTRY_PROMPTS.consulting;
    
    const sectionPrompts: Record<string, string> = {
      hero: 'Generate a powerful hero section with headline, subheadline, and CTAs.',
      about: 'Generate an engaging about section with headline, paragraphs, and stats.',
      services: 'Generate a services section showcasing their offerings.',
      testimonials: 'Generate authentic-sounding testimonials from satisfied customers.',
      cta: 'Generate a compelling call-to-action section.',
      faq: 'Generate helpful FAQ items for common customer questions.',
    };

    try {
      const response = await this.openai.chat.completions.create({
        model: this.activeModel,
        messages: [
          { role: 'system', content: `${industryPrompt}\nBusiness: ${input.businessName}` },
          { role: 'user', content: `${sectionPrompts[section]} Return JSON only.` },
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      const content = response.choices[0]?.message?.content;
      return content ? JSON.parse(content) : {};
    } catch (error) {
      logger.error('Failed to generate section content', { error, section });
      return {};
    }
  }

  /**
   * Parse AI response, handling potential JSON issues
   */
  private parseAIResponse(content: string): GeneratedContent {
    // Remove markdown code blocks if present
    let cleaned = content
      .replace(/```json\s*/g, '')
      .replace(/```\s*/g, '')
      .trim();

    try {
      return JSON.parse(cleaned);
    } catch (e) {
      // Try to fix common JSON issues
      cleaned = cleaned
        .replace(/,\s*}/g, '}')
        .replace(/,\s*]/g, ']')
        .replace(/'/g, '"');

      try {
        return JSON.parse(cleaned);
      } catch (e2) {
        logger.error('Failed to parse AI response as JSON', { content: cleaned.slice(0, 200) });
        throw new Error('Invalid JSON in AI response');
      }
    }
  }

  /**
   * Generate fallback content when AI is not available
   */
  private generateFallbackContent(
    input: ContentGenerationInput,
    analysis: IndustryAnalysis
  ): GeneratedContent {
    const { profile, contentSuggestions } = analysis;
    const primaryService = input.services[0] || 'services';
    
    return {
      hero: {
        headline: contentSuggestions.heroHeadlines[0] || 
          `Welcome to ${input.businessName}`,
        subheadline: input.tagline || 
          `Your trusted partner for exceptional ${primaryService.toLowerCase()}. Experience the difference quality makes.`,
        ctaPrimary: contentSuggestions.ctaButtons[0]?.primary || 'Get Started',
        ctaSecondary: contentSuggestions.ctaButtons[0]?.secondary || 'Learn More',
      },
      about: {
        headline: `Why Choose ${input.businessName}?`,
        paragraphs: [
          input.about || `At ${input.businessName}, we're dedicated to delivering exceptional ${primaryService.toLowerCase()} that exceed expectations. Our team combines expertise with passion to serve you better.`,
          `With years of experience in the ${profile.subCategory.toLowerCase()} industry, we understand what it takes to achieve outstanding results. We're committed to your success.`,
        ],
        stats: [
          { value: '10+', label: 'Years Experience' },
          { value: '500+', label: 'Happy Clients' },
          { value: '98%', label: 'Satisfaction Rate' },
        ],
      },
      services: {
        headline: `Our ${profile.industry === 'restaurant' ? 'Specialties' : 'Services'}`,
        subheadline: `Discover how we can help you achieve your goals with our comprehensive ${primaryService.toLowerCase()} solutions.`,
        items: input.services.slice(0, 6).map((service, i) => ({
          title: service,
          description: `Expert ${service.toLowerCase()} tailored to your unique needs and delivered with excellence.`,
          icon: this.getServiceIcon(service, i),
        })),
      },
      testimonials: {
        headline: 'What Our Clients Say',
        items: [
          {
            quote: `${input.businessName} exceeded all our expectations. Their professionalism and attention to detail made all the difference.`,
            author: 'Sarah Johnson',
            role: 'CEO',
            company: 'TechCorp Inc',
          },
          {
            quote: `Working with this team was a game-changer for our business. Highly recommend their ${primaryService.toLowerCase()}.`,
            author: 'Michael Chen',
            role: 'Founder',
            company: 'Innovate Labs',
          },
          {
            quote: `Outstanding service from start to finish. They truly understand their clients' needs.`,
            author: 'Emily Rodriguez',
            role: 'Marketing Director',
            company: 'Growth Partners',
          },
        ],
      },
      cta: {
        headline: `Ready to Get Started with ${input.businessName}?`,
        subheadline: `Take the first step towards exceptional ${primaryService.toLowerCase()}. Contact us today for a free consultation.`,
        buttonText: contentSuggestions.ctaButtons[0]?.primary || 'Contact Us Today',
      },
      faq: {
        headline: 'Frequently Asked Questions',
        items: [
          {
            question: `What makes ${input.businessName} different?`,
            answer: `We combine industry expertise with personalized service to deliver exceptional results. Our commitment to quality and client satisfaction sets us apart.`,
          },
          {
            question: 'How do I get started?',
            answer: `Getting started is easy! Simply contact us through our website or give us a call. We'll schedule a consultation to understand your needs and create a customized plan.`,
          },
          {
            question: 'What areas do you serve?',
            answer: `We proudly serve clients locally and beyond. Contact us to discuss your specific location and how we can help you.`,
          },
        ],
      },
      footer: {
        tagline: input.tagline || `${input.businessName} - Excellence in Every Detail`,
        copyright: `© ${new Date().getFullYear()} ${input.businessName}. All rights reserved.`,
      },
      metadata: {
        seoTitle: `${input.businessName} | ${profile.subCategory} | ${primaryService}`,
        seoDescription: input.about?.slice(0, 160) || 
          `${input.businessName} offers exceptional ${primaryService.toLowerCase()} services. ${input.tagline || 'Contact us today.'}`,
        keywords: [
          input.businessName.toLowerCase(),
          profile.industry,
          ...input.services.slice(0, 5).map(s => s.toLowerCase()),
        ],
      },
    };
  }

  /**
   * Get an appropriate icon name for a service
   */
  private getServiceIcon(service: string, index: number): string {
    const iconMap: Record<string, string> = {
      // Technology
      'web': 'globe', 'website': 'globe', 'software': 'code',
      'app': 'smartphone', 'mobile': 'smartphone', 'cloud': 'cloud',
      'data': 'database', 'analytics': 'bar-chart', 'security': 'shield',
      'ai': 'cpu', 'machine learning': 'brain',
      
      // Business
      'consulting': 'briefcase', 'strategy': 'target', 'marketing': 'trending-up',
      'branding': 'award', 'design': 'palette', 'development': 'tool',
      
      // Healthcare
      'medical': 'heart', 'health': 'activity', 'dental': 'smile',
      'therapy': 'users', 'wellness': 'sun',
      
      // Legal
      'legal': 'scale', 'law': 'book', 'litigation': 'gavel',
      
      // Fitness
      'training': 'zap', 'fitness': 'heart', 'yoga': 'sunrise',
      'nutrition': 'apple',
    };

    const serviceLower = service.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (serviceLower.includes(key)) return icon;
    }

    const defaultIcons = ['star', 'check-circle', 'award', 'target', 'zap', 'shield'];
    return defaultIcons[index % defaultIcons.length];
  }

  /**
   * Check if the service is properly configured
   */
  isConfigured(): boolean {
    return this.openai !== null;
  }
}

export const aiWebsiteContentService = new AIContentService();
