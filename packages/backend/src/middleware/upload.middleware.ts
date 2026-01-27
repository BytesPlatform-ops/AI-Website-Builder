/**
 * File Upload Middleware
 * Multer configuration for logo and asset uploads
 */

import multer, { FileFilterCallback } from 'multer';
import path from 'path';
import fs from 'fs';
import { Request } from 'express';
import { ValidationError } from '@utils/error.utils';

// Upload directory
const UPLOAD_DIR = path.join(process.cwd(), 'uploads', 'logos');

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

/**
 * Multer storage configuration
 */
const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req: Request, file: Express.Multer.File, cb) => {
    // Generate unique filename: timestamp-random-originalname
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    const basename = path.basename(file.originalname, ext);
    const sanitizedBasename = basename.replace(/[^a-zA-Z0-9-_]/g, '_');
    cb(null, `${sanitizedBasename}-${uniqueSuffix}${ext}`);
  },
});

/**
 * File filter for logo uploads
 * Only allow image files
 */
const logoFileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
): void => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/svg+xml',
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new ValidationError(
        `Invalid file type. Allowed types: ${allowedMimeTypes.join(', ')}`,
      ),
    );
  }
};

/**
 * Multer configuration for logo uploads
 */
export const logoUpload = multer({
  storage,
  fileFilter: logoFileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max file size
    files: 1, // Only 1 file
  },
});

/**
 * Multer configuration for site generation with multiple images
 * Handles: logo, heroImage, aboutImage, and up to 6 gallery images
 */
export const siteUpload = multer({
  storage,
  fileFilter: logoFileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max per file
    files: 10, // Max 10 files total (1 logo + 1 hero + 1 about + 6 gallery)
  },
});

/**
 * Field configuration for site generation uploads
 */
export const siteUploadFields = siteUpload.fields([
  { name: 'logo', maxCount: 1 },
  { name: 'heroImage', maxCount: 1 },
  { name: 'aboutImage', maxCount: 1 },
  { name: 'galleryImage0', maxCount: 1 },
  { name: 'galleryImage1', maxCount: 1 },
  { name: 'galleryImage2', maxCount: 1 },
  { name: 'galleryImage3', maxCount: 1 },
  { name: 'galleryImage4', maxCount: 1 },
  { name: 'galleryImage5', maxCount: 1 },
]);

/**
 * Middleware to handle logo upload errors
 */
export function handleUploadError(
  err: any,
  req: Request,
  res: any,
  next: any,
): void {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      throw new ValidationError('File size too large. Maximum size is 5MB');
    } else if (err.code === 'LIMIT_FILE_COUNT') {
      throw new ValidationError('Too many files. Only 1 file is allowed');
    } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      throw new ValidationError('Unexpected file field');
    } else {
      throw new ValidationError(`Upload error: ${err.message}`);
    }
  }
  next(err);
}

/**
 * Helper to get file URL from uploaded file
 */
export function getFileUrl(file: Express.Multer.File): string {
  // In production, this would be a CDN URL or S3 URL
  const baseUrl = process.env.BASE_URL || 'http://localhost:5000';
  return `${baseUrl}/uploads/logos/${file.filename}`;
}

/**
 * Helper to delete uploaded file
 */
export async function deleteUploadedFile(filePath: string): Promise<void> {
  try {
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  } catch (error) {
    console.error('Error deleting file:', error);
  }
}
