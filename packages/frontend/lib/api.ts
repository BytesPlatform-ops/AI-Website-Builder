/**
 * API Service
 * Axios setup and API methods for Website Builder
 */

import axios, { AxiosError } from 'axios';
import type {
  GenerateSiteRequest,
  GenerateSiteResponse,
  GetSiteResponse,
  ListSitesResponse,
  UpdateSiteRequest,
} from '@/types/site.types';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      // Server responded with error
      const message =
        (error.response.data as { message?: string })?.message ||
        'An error occurred';
      console.error('API Error:', message);
      throw new Error(message);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message);
      throw new Error('Network error. Please check your connection.');
    } else {
      // Something else happened
      console.error('Error:', error.message);
      throw new Error(error.message);
    }
  },
);

/**
 * Generate a new website
 */
export async function generateSite(
  data: GenerateSiteRequest,
  logoFile?: File,
  sectionImages?: {
    hero?: File;
    about?: File;
    gallery?: File[];
  },
): Promise<GenerateSiteResponse> {
  const formData = new FormData();
  formData.append('businessName', data.businessName);
  formData.append('tagline', data.tagline);
  formData.append('about', data.about);
  formData.append('services', JSON.stringify(data.services));
  formData.append('contactInfo', JSON.stringify(data.contactInfo));

  if (data.templateId) {
    formData.append('templateId', data.templateId);
  }

  if (data.socialLinks) {
    formData.append('socialLinks', JSON.stringify(data.socialLinks));
  }

  if (data.sectionVisibility) {
    formData.append('sectionVisibility', JSON.stringify(data.sectionVisibility));
  }

  if (logoFile) {
    formData.append('logo', logoFile);
  }

  // Add section images
  if (sectionImages?.hero) {
    formData.append('heroImage', sectionImages.hero);
  }
  if (sectionImages?.about) {
    formData.append('aboutImage', sectionImages.about);
  }
  if (sectionImages?.gallery) {
    sectionImages.gallery.forEach((file, index) => {
      formData.append(`galleryImage${index}`, file);
    });
    formData.append('galleryImageCount', String(sectionImages.gallery.length));
  }

  const response = await api.post<GenerateSiteResponse>(
    '/api/site/generate',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  return response.data;
}

/**
 * Get site by ID
 */
export async function getSiteById(id: string): Promise<GetSiteResponse> {
  const response = await api.get<GetSiteResponse>(`/api/site/${id}`);
  return response.data;
}

/**
 * List all sites
 */
export async function listSites(params?: {
  skip?: number;
  take?: number;
}): Promise<ListSitesResponse> {
  const response = await api.get<ListSitesResponse>('/api/site', {
    params,
  });
  return response.data;
}

/**
 * Update an existing site (regenerates assets)
 */
export async function updateSite(
  id: string,
  data: UpdateSiteRequest,
  logoFile?: File,
  sectionImages?: {
    hero?: File;
    about?: File;
    gallery?: File[];
  },
): Promise<GenerateSiteResponse> {
  const formData = new FormData();
  formData.append('businessName', data.businessName);
  formData.append('tagline', data.tagline);
  formData.append('about', data.about);
  formData.append('services', JSON.stringify(data.services));
  formData.append('contactInfo', JSON.stringify(data.contactInfo));

  if (data.templateId) {
    formData.append('templateId', data.templateId);
  }

  if (data.socialLinks) {
    formData.append('socialLinks', JSON.stringify(data.socialLinks));
  }

  if (data.sectionVisibility) {
    formData.append('sectionVisibility', JSON.stringify(data.sectionVisibility));
  }

  if (data.theme) {
    formData.append('theme', JSON.stringify(data.theme));
  }

  if (logoFile) {
    formData.append('logo', logoFile);
  }

  if (sectionImages?.hero) {
    formData.append('heroImage', sectionImages.hero);
  }
  if (sectionImages?.about) {
    formData.append('aboutImage', sectionImages.about);
  }
  if (sectionImages?.gallery) {
    sectionImages.gallery.forEach((file, index) => {
      formData.append(`galleryImage${index}`, file);
    });
    formData.append('galleryImageCount', String(sectionImages.gallery.length));
  }

  const response = await api.patch<GenerateSiteResponse>(`/api/site/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}

/**
 * Deploy site to hosting provider
 */
export async function deploySite(
  id: string,
  provider: 'netlify' | 'vercel',
): Promise<{ deploymentUrl: string }>{
  const response = await api.post(`/api/site/${id}/deploy`, { provider });
  return response.data?.data;
}

export default api;
