/**
 * Site Validation Schemas
 * Input validation for site generation
 */

import { ValidationError } from '@utils/error.utils';
import { isValidEmail } from '@utils/validation.utils';
import type { GenerateSiteRequest } from '../types/site.types';

/**
 * Validation rules
 */
const VALIDATION_RULES = {
  businessName: {
    minLength: 2,
    maxLength: 100,
  },
  tagline: {
    minLength: 5,
    maxLength: 200,
  },
  about: {
    minLength: 20,
    maxLength: 2000,
  },
  services: {
    minItems: 1,
    maxItems: 20,
    itemMinLength: 2,
    itemMaxLength: 100,
  },
  phone: {
    pattern: /^[\d\s\-\+\(\)]+$/,
  },
  url: {
    pattern: /^https?:\/\/.+/i,
  },
};

/**
 * Validate business name
 */
function validateBusinessName(businessName: string): void {
  if (!businessName || typeof businessName !== 'string') {
    throw new ValidationError('Business name is required');
  }

  const trimmed = businessName.trim();
  if (trimmed.length < VALIDATION_RULES.businessName.minLength) {
    throw new ValidationError(
      `Business name must be at least ${VALIDATION_RULES.businessName.minLength} characters`,
    );
  }

  if (trimmed.length > VALIDATION_RULES.businessName.maxLength) {
    throw new ValidationError(
      `Business name must not exceed ${VALIDATION_RULES.businessName.maxLength} characters`,
    );
  }
}

/**
 * Validate tagline
 */
function validateTagline(tagline: string): void {
  if (!tagline || typeof tagline !== 'string') {
    throw new ValidationError('Tagline is required');
  }

  const trimmed = tagline.trim();
  if (trimmed.length < VALIDATION_RULES.tagline.minLength) {
    throw new ValidationError(
      `Tagline must be at least ${VALIDATION_RULES.tagline.minLength} characters`,
    );
  }

  if (trimmed.length > VALIDATION_RULES.tagline.maxLength) {
    throw new ValidationError(
      `Tagline must not exceed ${VALIDATION_RULES.tagline.maxLength} characters`,
    );
  }
}

/**
 * Validate about section
 */
function validateAbout(about: string): void {
  if (!about || typeof about !== 'string') {
    throw new ValidationError('About section is required');
  }

  const trimmed = about.trim();
  if (trimmed.length < VALIDATION_RULES.about.minLength) {
    throw new ValidationError(
      `About section must be at least ${VALIDATION_RULES.about.minLength} characters`,
    );
  }

  if (trimmed.length > VALIDATION_RULES.about.maxLength) {
    throw new ValidationError(
      `About section must not exceed ${VALIDATION_RULES.about.maxLength} characters`,
    );
  }
}

/**
 * Validate services array
 */
function validateServices(services: any): void {
  if (!Array.isArray(services)) {
    throw new ValidationError('Services must be an array');
  }

  if (services.length < VALIDATION_RULES.services.minItems) {
    throw new ValidationError(
      `At least ${VALIDATION_RULES.services.minItems} service is required`,
    );
  }

  if (services.length > VALIDATION_RULES.services.maxItems) {
    throw new ValidationError(
      `Maximum ${VALIDATION_RULES.services.maxItems} services allowed`,
    );
  }

  services.forEach((service, index) => {
    if (typeof service !== 'string') {
      throw new ValidationError(`Service at index ${index} must be a string`);
    }

    const trimmed = service.trim();
    if (trimmed.length < VALIDATION_RULES.services.itemMinLength) {
      throw new ValidationError(
        `Service at index ${index} must be at least ${VALIDATION_RULES.services.itemMinLength} characters`,
      );
    }

    if (trimmed.length > VALIDATION_RULES.services.itemMaxLength) {
      throw new ValidationError(
        `Service at index ${index} must not exceed ${VALIDATION_RULES.services.itemMaxLength} characters`,
      );
    }
  });
}

/**
 * Validate contact info
 */
function validateContactInfo(contactInfo: any): void {
  if (!contactInfo || typeof contactInfo !== 'object') {
    throw new ValidationError('Contact info is required');
  }

  // Validate email (required)
  if (!contactInfo.email) {
    throw new ValidationError('Email is required in contact info');
  }

  if (!isValidEmail(contactInfo.email)) {
    throw new ValidationError('Invalid email format');
  }

  // Validate phone (optional)
  if (contactInfo.phone) {
    if (typeof contactInfo.phone !== 'string') {
      throw new ValidationError('Phone must be a string');
    }

    if (!VALIDATION_RULES.phone.pattern.test(contactInfo.phone)) {
      throw new ValidationError('Invalid phone format');
    }
  }

  // Validate address (optional)
  if (contactInfo.address && typeof contactInfo.address !== 'string') {
    throw new ValidationError('Address must be a string');
  }

  // Validate social links (optional)
  if (contactInfo.social) {
    if (typeof contactInfo.social !== 'object') {
      throw new ValidationError('Social links must be an object');
    }

    const socialFields = ['facebook', 'twitter', 'instagram', 'linkedin'];
    socialFields.forEach((field) => {
      if (contactInfo.social[field]) {
        if (typeof contactInfo.social[field] !== 'string') {
          throw new ValidationError(`${field} must be a string`);
        }

        if (!VALIDATION_RULES.url.pattern.test(contactInfo.social[field])) {
          throw new ValidationError(`${field} must be a valid URL`);
        }
      }
    });
  }
}

/**
 * Main validation function for site generation request
 */
export function validateGenerateSiteRequest(data: any): GenerateSiteRequest {
  // Parse services if they come as JSON string from multipart/form-data
  let services = data.services;
  if (typeof services === 'string') {
    try {
      services = JSON.parse(services);
    } catch (e) {
      throw new ValidationError('Services must be a valid JSON array');
    }
  }

  // Parse contactInfo if it comes as JSON string from multipart/form-data
  let contactInfo = data.contactInfo;
  if (typeof contactInfo === 'string') {
    try {
      contactInfo = JSON.parse(contactInfo);
    } catch (e) {
      throw new ValidationError('Contact info must be a valid JSON object');
    }
  }

  // Parse socialLinks if it comes as JSON string from multipart/form-data
  let socialLinks = data.socialLinks;
  if (typeof socialLinks === 'string') {
    try {
      socialLinks = JSON.parse(socialLinks);
    } catch (e) {
      throw new ValidationError('Social links must be a valid JSON object');
    }
  }

  // Parse sectionVisibility if it comes as JSON string from multipart/form-data
  let sectionVisibility = data.sectionVisibility;
  if (typeof sectionVisibility === 'string') {
    try {
      sectionVisibility = JSON.parse(sectionVisibility);
    } catch (e) {
      throw new ValidationError('Section visibility must be a valid JSON object');
    }
  }

  // Validate social links if provided
  if (socialLinks && typeof socialLinks === 'object') {
    const socialFields = ['facebook', 'twitter', 'instagram', 'linkedin', 'youtube'];
    socialFields.forEach((field) => {
      if (socialLinks[field]) {
        if (typeof socialLinks[field] !== 'string') {
          throw new ValidationError(`${field} must be a string`);
        }

        if (!VALIDATION_RULES.url.pattern.test(socialLinks[field])) {
          throw new ValidationError(`${field} must be a valid URL`);
        }
      }
    });
  }

  // Now validate with parsed values
  validateBusinessName(data.businessName);
  validateTagline(data.tagline);
  validateAbout(data.about);
  validateServices(services);
  validateContactInfo(contactInfo);

  // Return sanitized data
  return {
    businessName: data.businessName.trim(),
    tagline: data.tagline.trim(),
    about: data.about.trim(),
    services: services.map((s: string) => s.trim()),
    contactInfo: {
      email: contactInfo.email.trim(),
      phone: contactInfo.phone?.trim(),
      address: contactInfo.address?.trim(),
      hours: contactInfo.hours?.trim(),
      social: contactInfo.social,
    },
    socialLinks: socialLinks ? {
      facebook: socialLinks.facebook?.trim(),
      twitter: socialLinks.twitter?.trim(),
      instagram: socialLinks.instagram?.trim(),
      linkedin: socialLinks.linkedin?.trim(),
      youtube: socialLinks.youtube?.trim(),
    } : undefined,
    sectionVisibility: sectionVisibility ? {
      hero: sectionVisibility.hero !== false,
      about: sectionVisibility.about !== false,
      services: sectionVisibility.services !== false,
      features: sectionVisibility.features !== false,
      testimonials: sectionVisibility.testimonials !== false,
      faq: sectionVisibility.faq !== false,
      contact: sectionVisibility.contact !== false,
    } : undefined,
    templateId: data.templateId || 'modern-business',
  };
}
