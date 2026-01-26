// API Constants
export const API_ROUTES = {
  // Auth
  AUTH_REGISTER: '/auth/register',
  AUTH_LOGIN: '/auth/login',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_REFRESH: '/auth/refresh',

  // Sites
  SITES_LIST: '/sites',
  SITES_CREATE: '/sites',
  SITES_GET: (id: string) => `/sites/${id}`,
  SITES_UPDATE: (id: string) => `/sites/${id}`,
  SITES_DELETE: (id: string) => `/sites/${id}`,
  SITES_DEPLOY: (id: string) => `/sites/${id}/deploy`,

  // Pages
  PAGES_LIST: (siteId: string) => `/sites/${siteId}/pages`,
  PAGES_CREATE: (siteId: string) => `/sites/${siteId}/pages`,
  PAGES_GET: (siteId: string, pageId: string) => `/sites/${siteId}/pages/${pageId}`,
  PAGES_UPDATE: (siteId: string, pageId: string) => `/sites/${siteId}/pages/${pageId}`,
  PAGES_DELETE: (siteId: string, pageId: string) => `/sites/${siteId}/pages/${pageId}`,

  // AI Services
  AI_GENERATE_CONTENT: '/ai/generate-content',
  AI_GENERATE_CODE: '/ai/generate-code',
  AI_SUGGESTIONS: '/ai/suggestions',
  AI_IMAGE_ANALYSIS: '/ai/image-analysis',

  // File Uploads
  UPLOADS: '/uploads',
  UPLOADS_DELETE: (id: string) => `/uploads/${id}`,
  UPLOADS_GET: (id: string) => `/uploads/${id}`,

  // Deployments
  DEPLOYMENTS_LIST: '/deployments',
  DEPLOYMENTS_CREATE: (siteId: string) => `/sites/${siteId}/deployments`,
  DEPLOYMENTS_GET: (id: string) => `/deployments/${id}`,
} as const;

// Validation Constants
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 8,
  SLUG_REGEX: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  FILE_MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
};

// Error Messages
export const ERROR_MESSAGES = {
  INVALID_EMAIL: 'Invalid email address',
  INVALID_PASSWORD: 'Password must be at least 8 characters',
  EMAIL_EXISTS: 'Email already registered',
  USER_NOT_FOUND: 'User not found',
  INVALID_CREDENTIALS: 'Invalid email or password',
  UNAUTHORIZED: 'Unauthorized access',
  SITE_NOT_FOUND: 'Site not found',
  PAGE_NOT_FOUND: 'Page not found',
  FILE_TOO_LARGE: 'File size exceeds maximum limit',
  INVALID_FILE_TYPE: 'Invalid file type',
} as const;

// Deployment Providers
export const DEPLOYMENT_PROVIDERS = {
  VERCEL: 'vercel',
  NETLIFY: 'netlify',
  GITHUB_PAGES: 'github-pages',
  CUSTOM: 'custom',
} as const;

// Rate Limits
export const RATE_LIMITS = {
  AUTH_ATTEMPTS: 5, // per 15 minutes
  FILE_UPLOAD: 100, // per day
  AI_REQUESTS: 50, // per day (free tier)
} as const;

// Timeouts (in milliseconds)
export const TIMEOUTS = {
  API_REQUEST: 30000,
  FILE_UPLOAD: 60000,
  DEPLOYMENT: 600000, // 10 minutes
} as const;

// Cache Keys
export const CACHE_KEYS = {
  SITE: (id: string) => `site:${id}`,
  PAGES: (siteId: string) => `site:${siteId}:pages`,
  PAGE: (siteId: string, pageId: string) => `site:${siteId}:page:${pageId}`,
  USER: (id: string) => `user:${id}`,
  DEPLOYMENTS: (siteId: string) => `site:${siteId}:deployments`,
} as const;

// Cache TTLs (in seconds)
export const CACHE_TTL = {
  SITE: 3600, // 1 hour
  PAGE: 1800, // 30 minutes
  DEPLOYMENTS: 600, // 10 minutes
} as const;
