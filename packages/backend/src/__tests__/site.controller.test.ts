import { Request, Response } from 'express';
import { generateSite } from '../controllers/site.controller';

// Mock siteService
jest.mock('../services/site.service', () => ({
  siteService: {
    generateSite: jest.fn().mockResolvedValue({
      siteId: '123e4567-e89b-12d3-a456-426614174000',
      status: 'draft',
      businessName: 'Acme Corp',
      tagline: 'We build amazing products',
      about: 'A leading company in innovative solutions with over 10 years of experience',
      services: ['Web Development', 'Mobile Apps', 'Consulting'],
      contactInfo: {
        email: 'hello@acme.com',
        phone: '555-1234',
      },
      logo: {
        filename: 'logo.png',
        originalName: 'logo.png',
        path: '/uploads/logos/logo.png',
        mimeType: 'image/png',
        url: 'http://localhost:5000/uploads/logos/logo.png',
        size: 102400,
      },
      theme: {
        primaryColor: '#3B82F6',
        secondaryColor: '#10B981',
        accentColor: '#F59E0B',
      },
      templateId: 'modern-business',
      createdAt: new Date().toISOString(),
    }),
  },
}));

// Mock logger
jest.mock('../utils/logger.utils', () => ({
  logger: {
    info: jest.fn(),
    debug: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  },
}));

// Mock validation
jest.mock('../utils/site.validation', () => ({
  validateGenerateSiteRequest: jest.fn((data) => data),
}));

describe('Site Controller - generateSite', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockRequest = {
      body: {
        businessName: 'Acme Corp',
        tagline: 'We build amazing products',
        about: 'A leading company in innovative solutions with over 10 years of experience',
        services: ['Web Development', 'Mobile Apps', 'Consulting'],
        contactInfo: {
          email: 'hello@acme.com',
          phone: '555-1234',
        },
      },
      file: {
        filename: 'logo.png',
        originalname: 'logo.png',
        path: '/uploads/logos/logo.png',
        mimetype: 'image/png',
        size: 102400,
      } as Express.Multer.File,
    };

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return 201 when site generation succeeds', async () => {
    await generateSite(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(201);
    expect(mockResponse.json).toHaveBeenCalled();
  });

  it('should return success response with site data', async () => {
    await generateSite(mockRequest as Request, mockResponse as Response);

    const jsonCall = (mockResponse.json as jest.Mock).mock.calls[0]?.[0];
    expect(jsonCall).toHaveProperty('success', true);
    expect(jsonCall).toHaveProperty('data');
    expect(jsonCall.data).toHaveProperty('siteId');
  });

  it('should work without logo file', async () => {
    delete mockRequest.file;

    await generateSite(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(201);
  });
});
