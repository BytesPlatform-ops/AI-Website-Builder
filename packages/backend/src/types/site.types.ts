/**
 * Site Generation Types
 * Type definitions for website generation API
 */

/**
 * Social links structure
 */
export interface SocialLinks {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
}

/**
 * Section visibility configuration
 */
export interface SectionVisibility {
  hero?: boolean;
  about?: boolean;
  services?: boolean;
  features?: boolean;
  testimonials?: boolean;
  faq?: boolean;
  contact?: boolean;
}

/**
 * Contact information structure
 */
export interface ContactInfo {
  email: string;
  phone?: string;
  address?: string;
  hours?: string;
  social?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

/**
 * Request body for site generation
 */
export interface GenerateSiteRequest {
  businessName: string;
  tagline: string;
  about: string;
  services: string[];
  contactInfo: ContactInfo;
  socialLinks?: SocialLinks;
  sectionVisibility?: SectionVisibility;
  templateId?: string; // Optional: User can choose template
  useEnhancedTemplate?: boolean; // Optional: enable enhanced (GSAP) templates
}

/**
 * Logo file information
 */
export interface LogoFile {
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  url?: string;
}

/**
 * Generated site data (to be expanded)
 */
export interface GeneratedSiteData {
  siteId: string;
  businessName: string;
  tagline: string;
  about: string;
  services: string[];
  contactInfo: ContactInfo;
  logo?: LogoFile;
  theme?: {
    primaryColor?: string;
    secondaryColor?: string;
    accentColor?: string;
  };
  status: 'draft' | 'generating' | 'ready' | 'deployed';
  createdAt: string;
  templateId?: string;
  deploymentUrl?: string;
  folderPath?: string; // Path to generated site folder
}

/**
 * Response for site generation
 */
export interface GenerateSiteResponse {
  success: boolean;
  message: string;
  data?: GeneratedSiteData;
}

/**
 * AI Content Enhancement (placeholder for future)
 */
export interface AIEnhancementOptions {
  enhanceTagline?: boolean;
  enhanceAbout?: boolean;
  generateServiceDescriptions?: boolean;
  tone?: 'professional' | 'casual' | 'fun' | 'technical';
}

/**
 * Color extraction result (placeholder for future)
 */
export interface ColorPalette {
  dominant: string;
  palette: string[];
  vibrant?: string;
  muted?: string;
}

/**
 * Deployment options (placeholder for future)
 */
export interface DeploymentOptions {
  provider: 'netlify' | 'vercel' | 'github-pages';
  customDomain?: string;
  autoPublish?: boolean;
}
