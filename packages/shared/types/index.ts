// Core entity types
export interface User {
  id: string;
  email: string;
  password: string; // hashed
  firstName: string;
  lastName: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface Site {
  id: string;
  userId: string;
  name: string;
  slug: string;
  description?: string;
  favicon?: string;
  metadata: SiteMetadata;
  createdAt: Date;
  updatedAt: Date;
}

export interface SiteMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  socialLinks?: Record<string, string>;
}

export interface Page {
  id: string;
  siteId: string;
  title: string;
  slug: string;
  isPublished: boolean;
  isDraft: boolean;
  components: PageComponent[];
  seo?: PageSEO;
  createdAt: Date;
  updatedAt: Date;
}

export interface PageComponent {
  id: string;
  type: 'heading' | 'text' | 'button' | 'image' | 'section' | 'form' | 'custom';
  content: Record<string, any>;
  styling?: Record<string, string>;
  children?: PageComponent[];
}

export interface PageSEO {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export interface Asset {
  id: string;
  siteId: string;
  fileName: string;
  url: string;
  type: 'image' | 'video' | 'document' | 'font';
  size: number; // in bytes
  mimeType: string;
  createdAt: Date;
}

export interface Deployment {
  id: string;
  siteId: string;
  status: 'pending' | 'building' | 'deploying' | 'success' | 'failed';
  url?: string;
  deployedAt?: Date;
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Request/Response types
export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
  refreshToken: string;
}

export interface CreateSiteRequest {
  name: string;
  description?: string;
}

export interface CreatePageRequest {
  title: string;
  slug: string;
}

export interface GenerateContentRequest {
  prompt: string;
  type: 'heading' | 'description' | 'cta' | 'body';
  tone?: 'professional' | 'casual' | 'fun' | 'technical';
  maxLength?: number;
}

export interface GenerateContentResponse {
  content: string;
  alternatives?: string[];
  tokens: number;
}

export interface UploadAssetRequest {
  file: File;
  siteId: string;
}

export interface DeployRequest {
  siteId: string;
  customDomain?: string;
}
