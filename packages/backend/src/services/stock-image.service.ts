// Stock Image Service - Fetches industry-relevant images from Unsplash
import { createApi } from 'unsplash-js';
import nodeFetch from 'node-fetch';
import { logger } from '@utils/logger.utils';

// Industry-specific search queries for different sections
const INDUSTRY_IMAGE_QUERIES: Record<string, Record<string, string[]>> = {
  restaurant: {
    hero: ['restaurant interior elegant', 'fine dining ambiance', 'cozy restaurant'],
    menu: ['gourmet food plating', 'restaurant dishes', 'culinary presentation'],
    about: ['chef cooking kitchen', 'restaurant kitchen prep', 'culinary team'],
    team: ['professional chef portrait', 'restaurant staff', 'culinary team'],
    location: ['restaurant exterior storefront', 'cafe street view'],
    testimonial: ['happy diners restaurant', 'people enjoying food'],
  },
  legal: {
    hero: ['modern law office', 'professional office building', 'courthouse architecture'],
    about: ['professional office workspace', 'legal books library'],
    team: ['professional business portrait', 'lawyer office'],
    services: ['legal documents contract', 'business handshake professional'],
    testimonial: ['professional client meeting', 'business success'],
    contact: ['modern office reception', 'professional meeting room'],
  },
  healthcare: {
    hero: ['modern medical clinic', 'healthcare facility bright', 'medical office welcoming'],
    about: ['caring doctor patient', 'medical team professional'],
    team: ['medical professional portrait', 'doctor smiling', 'healthcare staff'],
    services: ['medical equipment modern', 'healthcare technology'],
    testimonial: ['happy patient healthcare', 'family health wellness'],
    location: ['medical building exterior', 'clinic entrance'],
  },
  technology: {
    hero: ['modern tech office', 'futuristic technology workspace', 'digital innovation'],
    about: ['tech team collaboration', 'startup office modern'],
    team: ['tech professional portrait', 'software developer workspace'],
    features: ['abstract technology digital', 'data visualization', 'cloud computing'],
    pricing: ['business technology laptop', 'saas dashboard screen'],
    testimonial: ['business professional technology', 'startup success'],
  },
  fitness: {
    hero: ['modern gym interior', 'fitness training workout', 'gym equipment professional'],
    about: ['personal training session', 'fitness motivation gym'],
    team: ['fitness trainer portrait', 'personal trainer athlete'],
    programs: ['workout exercise fitness', 'strength training gym', 'group fitness class'],
    testimonial: ['fitness transformation success', 'athlete achievement'],
    location: ['modern gym facility', 'fitness center exterior'],
  },
  realestate: {
    hero: ['luxury home interior', 'modern house exterior', 'real estate property'],
    about: ['real estate agent professional', 'property showing'],
    team: ['real estate agent portrait', 'property professional'],
    listings: ['modern home interior', 'luxury property', 'house exterior beautiful'],
    testimonial: ['happy homeowners keys', 'family new home'],
    contact: ['real estate office', 'property consultation'],
  },
  creative: {
    hero: ['creative studio workspace', 'design agency office', 'artistic workspace'],
    about: ['creative team working', 'design process collaboration'],
    team: ['creative professional portrait', 'designer artist'],
    portfolio: ['creative design work', 'branding project', 'graphic design showcase'],
    testimonial: ['creative client meeting', 'design presentation'],
    contact: ['creative agency office', 'design studio'],
  },
  education: {
    hero: ['modern classroom education', 'learning environment', 'educational institution'],
    about: ['students learning engaged', 'education collaboration'],
    team: ['teacher educator portrait', 'professor academic'],
    courses: ['online learning education', 'student studying', 'educational technology'],
    testimonial: ['successful student graduate', 'education achievement'],
    contact: ['school campus building', 'educational facility'],
  },
  ecommerce: {
    hero: ['online shopping modern', 'ecommerce lifestyle', 'product showcase elegant'],
    about: ['warehouse fulfillment', 'ecommerce team packing'],
    products: ['product photography lifestyle', 'shopping products display'],
    categories: ['retail shopping modern', 'product collection display'],
    testimonial: ['happy customer unboxing', 'online shopping satisfaction'],
    shipping: ['package delivery fast', 'shipping logistics'],
  },
  consulting: {
    hero: ['business consulting meeting', 'corporate office professional', 'strategy planning'],
    about: ['consulting team discussion', 'business strategy whiteboard'],
    team: ['business consultant portrait', 'professional executive'],
    services: ['business presentation meeting', 'corporate consulting'],
    casestudies: ['business success growth', 'corporate achievement'],
    testimonial: ['client meeting success', 'business partnership'],
  },
  default: {
    hero: ['professional business modern', 'corporate office elegant'],
    about: ['team collaboration professional', 'business workspace'],
    team: ['professional portrait business', 'corporate team'],
    services: ['business service professional', 'corporate solutions'],
    testimonial: ['client satisfaction business', 'professional success'],
    contact: ['modern office contact', 'business reception'],
  },
};

export interface StockImage {
  id: string;
  url: string;
  urlSmall: string;
  urlThumb: string;
  alt: string;
  photographer: string;
  photographerUrl: string;
  blurHash?: string;
  width: number;
  height: number;
}

export interface ImageSearchResult {
  images: StockImage[];
  total: number;
  query: string;
}

class StockImageService {
  private unsplash: ReturnType<typeof createApi> | null = null;
  private cache: Map<string, ImageSearchResult> = new Map();
  private readonly CACHE_TTL = 1000 * 60 * 60; // 1 hour

  constructor() {
    const accessKey = process.env.UNSPLASH_ACCESS_KEY;
    
    if (accessKey && accessKey !== 'your-unsplash-access-key') {
      this.unsplash = createApi({
        accessKey,
        fetch: nodeFetch as unknown as typeof fetch,
      });
      logger.info('Stock image service initialized with Unsplash');
    } else {
      logger.warn('Unsplash API key not configured - using placeholder images');
    }
  }

  /**
   * Get images for a specific industry and section
   */
  async getIndustryImages(
    industry: string,
    section: string,
    count: number = 3
  ): Promise<StockImage[]> {
    const industryQueries = INDUSTRY_IMAGE_QUERIES[industry] || INDUSTRY_IMAGE_QUERIES.default;
    const queries = industryQueries[section] || industryQueries.hero || ['professional business'];
    
    // Randomly select one of the queries for variety
    const query = queries[Math.floor(Math.random() * queries.length)];
    
    return this.searchImages(query, count);
  }

  /**
   * Search for images with a specific query
   */
  async searchImages(query: string, count: number = 5): Promise<StockImage[]> {
    // Check cache first
    const cacheKey = `${query}:${count}`;
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached.images;
    }

    // If no Unsplash API, return placeholder images
    if (!this.unsplash) {
      return this.getPlaceholderImages(query, count);
    }

    try {
      const result = await this.unsplash.search.getPhotos({
        query,
        perPage: count,
        orientation: 'landscape',
      });

      if (result.errors) {
        logger.error('Unsplash API error', { errors: result.errors });
        return this.getPlaceholderImages(query, count);
      }

      const images: StockImage[] = result.response.results.map(photo => ({
        id: photo.id,
        url: photo.urls.regular,
        urlSmall: photo.urls.small,
        urlThumb: photo.urls.thumb,
        alt: photo.alt_description || photo.description || query,
        photographer: photo.user.name,
        photographerUrl: photo.user.links.html,
        blurHash: photo.blur_hash || undefined,
        width: photo.width,
        height: photo.height,
      }));

      // Cache the results
      this.cache.set(cacheKey, { images, total: result.response.total, query });
      
      // Clear old cache entries periodically
      setTimeout(() => this.cache.delete(cacheKey), this.CACHE_TTL);

      return images;
    } catch (error) {
      logger.error('Failed to fetch stock images', { error, query });
      return this.getPlaceholderImages(query, count);
    }
  }

  /**
   * Get a single hero image for an industry
   */
  async getHeroImage(industry: string): Promise<StockImage> {
    const images = await this.getIndustryImages(industry, 'hero', 1);
    return images[0];
  }

  /**
   * Get team/profile images
   */
  async getTeamImages(industry: string, count: number = 4): Promise<StockImage[]> {
    return this.getIndustryImages(industry, 'team', count);
  }

  /**
   * Get testimonial background images
   */
  async getTestimonialImages(industry: string, count: number = 3): Promise<StockImage[]> {
    return this.getIndustryImages(industry, 'testimonial', count);
  }

  /**
   * Generate placeholder images when Unsplash is not available
   */
  private getPlaceholderImages(query: string, count: number): StockImage[] {
    const placeholders: StockImage[] = [];
    
    // Use picsum.photos as a fallback (no API key required)
    for (let i = 0; i < count; i++) {
      const seed = this.hashString(`${query}-${i}`);
      placeholders.push({
        id: `placeholder-${seed}`,
        url: `https://picsum.photos/seed/${seed}/1200/800`,
        urlSmall: `https://picsum.photos/seed/${seed}/600/400`,
        urlThumb: `https://picsum.photos/seed/${seed}/300/200`,
        alt: query,
        photographer: 'Picsum Photos',
        photographerUrl: 'https://picsum.photos',
        width: 1200,
        height: 800,
      });
    }
    
    return placeholders;
  }

  /**
   * Generate curated image URLs for specific industries (high-quality defaults)
   */
  getCuratedImageUrl(industry: string, section: string, index: number = 0): string {
    const curatedImages: Record<string, Record<string, string[]>> = {
      restaurant: {
        hero: [
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200',
          'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200',
        ],
        food: [
          'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
          'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
        ],
      },
      technology: {
        hero: [
          'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200',
          'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200',
        ],
        features: [
          'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
          'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
        ],
      },
      fitness: {
        hero: [
          'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200',
          'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200',
        ],
        training: [
          'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=800',
          'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
        ],
      },
      healthcare: {
        hero: [
          'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200',
          'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200',
        ],
        team: [
          'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800',
          'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800',
        ],
      },
      legal: {
        hero: [
          'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200',
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200',
        ],
        office: [
          'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
          'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800',
        ],
      },
    };

    const industryImages = curatedImages[industry] || curatedImages.technology;
    const sectionImages = industryImages[section] || industryImages.hero;
    
    return sectionImages[index % sectionImages.length];
  }

  /**
   * Simple hash function for generating consistent seeds
   */
  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }

  /**
   * Check if the service is properly configured
   */
  isConfigured(): boolean {
    return this.unsplash !== null;
  }
}

export const stockImageService = new StockImageService();
