// config/index.ts - Centralized configuration
import dotenv from 'dotenv';

dotenv.config();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000'),
  
  // Database
  database: {
    url: process.env.DATABASE_URL || 'postgresql://localhost/website-builder',
  },
  
  // JWT
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },
  
  // Redis
  redis: {
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  },
  
  // AI Services
  ai: {
    openai: {
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || 'gpt-4',
    },
    anthropic: {
      apiKey: process.env.ANTHROPIC_API_KEY,
      model: process.env.ANTHROPIC_MODEL || 'claude-3-opus',
    },
  },
  
  // File Uploads
  uploads: {
    maxSize: parseInt(process.env.MAX_FILE_SIZE || String(10 * 1024 * 1024)),
    allowedTypes: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp').split(','),
    storageProvider: process.env.STORAGE_PROVIDER || 's3', // 's3', 'cloudinary', 'local'
  },
  
  // S3 Configuration
  s3: {
    region: process.env.AWS_REGION || 'us-east-1',
    bucket: process.env.AWS_S3_BUCKET || 'website-builder-uploads',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
  
  // Email
  email: {
    from: process.env.EMAIL_FROM || 'noreply@websitebuilder.com',
    provider: process.env.EMAIL_PROVIDER || 'sendgrid', // 'sendgrid', 'mailgun', 'smtp'
  },
  
  // Deployment
  deployment: {
    vercelToken: process.env.VERCEL_TOKEN,
    netlifyToken: process.env.NETLIFY_TOKEN,
    githubToken: process.env.GITHUB_TOKEN,
  },
  
  // CORS - allow both 3000 and 3001 for development
  cors: {
    origin: (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:3001').split(','),
  },
  
  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};

export default config;
