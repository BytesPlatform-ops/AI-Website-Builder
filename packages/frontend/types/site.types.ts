/**
 * Site Types
 * TypeScript interfaces for Website Builder API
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

export interface SocialLinks {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
}

export interface SectionVisibility {
  hero?: boolean;
  about?: boolean;
  services?: boolean;
  features?: boolean;
  testimonials?: boolean;
  faq?: boolean;
  contact?: boolean;
}

export interface LogoFile {
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
}

export interface SiteTheme {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
}

export interface Site {
  id: string;
  businessName: string;
  tagline?: string;
  about?: string;
  services: string[];
  contactInfo?: ContactInfo;
  socialLinks?: SocialLinks;
  templateId: string;
  theme?: SiteTheme;
  folderPath?: string;
  deploymentUrl?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface GenerateSiteRequest {
  businessName: string;
  tagline: string;
  about: string;
  services: string[];
  contactInfo: ContactInfo;
  socialLinks?: SocialLinks;
  sectionVisibility?: SectionVisibility;
  templateId?: string;
}

export interface UpdateSiteRequest extends GenerateSiteRequest {
  theme?: SiteTheme;
}

export interface GenerateSiteResponse {
  success: boolean;
  message: string;
  data: {
    siteId: string;
    businessName: string;
    tagline?: string;
    about?: string;
    services: string[];
    contactInfo?: ContactInfo;
    logo?: LogoFile;
    theme?: SiteTheme;
    status: string;
    createdAt: string;
    templateId?: string;
    folderPath?: string;
  };
}

export interface ListSitesResponse {
  success: boolean;
  message: string;
  data: {
    sites: Site[];
    total: number;
    skip: number;
    take: number;
  };
}

export interface GetSiteResponse {
  success: boolean;
  message: string;
  data: Site;
}
