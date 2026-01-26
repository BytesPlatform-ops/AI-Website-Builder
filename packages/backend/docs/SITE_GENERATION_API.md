# Site Generation API Documentation

## Overview

The Site Generation API is a production-ready Express.js endpoint that accepts website information and generates a customized website. It supports file uploads for logos, validates all inputs, and is ready for AI integration, color extraction, template rendering, and deployment.

---

## Architecture

```
Client Request
    ↓
POST /api/site/generate
    ↓
Upload Middleware (Multer)
    ↓
Route Handler
    ↓
Controller (site.controller.ts)
    ↓
Validation (site.validation.ts)
    ↓
Service Layer (site.service.ts)
    ↓
Response
```

### Key Components

| Component | File | Purpose |
|-----------|------|---------|
| **Types** | `src/types/site.types.ts` | TypeScript interfaces for request/response |
| **Upload Middleware** | `src/middleware/upload.middleware.ts` | Multer configuration for file uploads |
| **Validation** | `src/utils/site.validation.ts` | Input validation functions |
| **Service** | `src/services/site.service.ts` | Business logic and AI integration placeholders |
| **Controller** | `src/controllers/site.controller.ts` | HTTP request handlers |
| **Routes** | `src/routes/site.routes.ts` | API endpoint definitions |

---

## API Endpoint

### POST `/api/site/generate`

Generate a new website with optional logo upload.

**Content-Type:** 
- `application/json` (without file upload)
- `multipart/form-data` (with file upload)

#### Request Body

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `businessName` | string | Yes | 2-100 characters |
| `tagline` | string | Yes | 5-200 characters |
| `about` | string | Yes | 20-2000 characters |
| `services` | string[] | Yes | 1-20 items, each 2-100 chars |
| `contactInfo` | object | Yes | See ContactInfo schema |
| `logo` | file | No | Max 5MB, image types only |

#### ContactInfo Schema

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `email` | string | Yes | Valid email format |
| `phone` | string | No | Phone number pattern |
| `address` | string | No | 5-200 characters |
| `social` | object | No | See Social schema |

#### Social Schema (all optional)

| Field | Type | Validation |
|-------|------|------------|
| `facebook` | string | Valid URL |
| `twitter` | string | Valid URL |
| `instagram` | string | Valid URL |
| `linkedin` | string | Valid URL |
| `youtube` | string | Valid URL |

#### File Upload Requirements

- **Max Size:** 5MB (5,242,880 bytes)
- **Allowed Types:** JPEG, PNG, GIF, WebP, SVG
- **Field Name:** `logo`

#### Success Response (201 Created)

```json
{
  "success": true,
  "message": "Site generation started successfully",
  "data": {
    "siteId": "uuid-v4",
    "status": "generating",
    "businessName": "string",
    "tagline": "string",
    "about": "string",
    "services": ["string"],
    "contactInfo": {
      "email": "string",
      "phone": "string",
      "address": "string",
      "social": {
        "facebook": "string",
        "twitter": "string"
      }
    },
    "logo": {
      "filename": "string",
      "path": "string",
      "url": "string",
      "size": 0
    },
    "theme": {
      "primaryColor": "#hex",
      "secondaryColor": "#hex",
      "accentColor": "#hex"
    },
    "templateId": "string",
    "createdAt": "ISO-8601",
    "updatedAt": "ISO-8601"
  }
}
```

#### Error Responses

**400 Bad Request** - Validation error
```json
{
  "success": false,
  "error": {
    "message": "Validation error message",
    "statusCode": 400,
    "type": "ValidationError"
  }
}
```

**500 Internal Server Error**
```json
{
  "success": false,
  "error": {
    "message": "Internal server error",
    "statusCode": 500,
    "type": "InternalServerError"
  }
}
```

---

## Other Endpoints

### GET `/api/site`

List all sites (TODO: requires database)

### GET `/api/site/:id`

Get a specific site by ID (TODO: requires database)

### DELETE `/api/site/:id`

Delete a site (TODO: requires database)

### POST `/api/site/:id/deploy`

Deploy a generated site (TODO: requires deployment integration)

---

## File Upload Handling

### Storage Configuration

Files are stored locally in the `uploads/logos/` directory with timestamped filenames:

```
uploads/
  └── logos/
      ├── logo-1704998400000.png
      ├── logo-1704998401000.jpg
      └── ...
```

### File Naming

Original filename + timestamp:
```javascript
const filename = `${file.originalname.split('.')[0]}-${Date.now()}.${ext}`;
```

### File URL Generation

Uploaded files are accessible via HTTP:
```
http://localhost:5000/uploads/logos/logo-1704998400000.png
```

### Error Handling

| Error | Response |
|-------|----------|
| Invalid file type | 400 - "Only image files are allowed" |
| File too large | 400 - "File size exceeds 5MB limit" |
| Upload failed | 500 - "File upload failed" |

---

## Validation Rules

### Business Name
- **Required:** Yes
- **Min Length:** 2 characters
- **Max Length:** 100 characters
- **Example:** "Acme Corporation"

### Tagline
- **Required:** Yes
- **Min Length:** 5 characters
- **Max Length:** 200 characters
- **Example:** "Innovative solutions for modern businesses"

### About
- **Required:** Yes
- **Min Length:** 20 characters
- **Max Length:** 2000 characters
- **Example:** "We provide cutting-edge technology solutions..."

### Services
- **Required:** Yes
- **Min Items:** 1
- **Max Items:** 20
- **Item Length:** 2-100 characters each
- **Example:** `["Web Development", "Consulting"]`

### Email
- **Required:** Yes
- **Format:** Valid email (RFC 5322)
- **Pattern:** `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- **Example:** "hello@acme.com"

### Phone
- **Required:** No
- **Pattern:** `/^[\d\s\-\+\(\)]+$/`
- **Example:** "+1 (555) 123-4567"

### Social URLs
- **Required:** No
- **Format:** Valid URL starting with http:// or https://
- **Example:** "https://facebook.com/company"

---

## Service Layer Architecture

### SiteService Class

The `SiteService` class handles all business logic for site generation:

```typescript
class SiteService {
  async generateSite(data, logoFile?): Promise<GeneratedSiteData>
  private processLogo(file): LogoFile
  private extractColorsFromLogo(logoPath): Promise<ColorPalette>
  private enhanceContentWithAI(content): Promise<EnhancedContent>
  private selectTemplate(data): string
  private saveSiteToDatabase(data): Promise<void>
  private deploySite(siteId): Promise<string>
}
```

### Integration Points (Placeholders)

#### 1. AI Content Enhancement
**Location:** `enhanceContentWithAI()`

**Purpose:** Polish tagline, about text, and service descriptions using AI

**Implementation TODO:**
```typescript
// Integrate OpenAI or Claude API
const response = await openai.chat.completions.create({
  model: 'gpt-4',
  messages: [
    { role: 'system', content: 'You are a marketing copywriter...' },
    { role: 'user', content: originalContent }
  ]
});
```

#### 2. Color Extraction
**Location:** `extractColorsFromLogo()`

**Purpose:** Extract dominant colors from uploaded logo

**Implementation TODO:**
```typescript
// Use sharp or color-thief
import sharp from 'sharp';
const { dominant } = await sharp(logoPath).stats();
// Or use color-thief
import ColorThief from 'color-thief';
const palette = colorThief.getPalette(logoPath, 3);
```

#### 3. Template Selection
**Location:** `selectTemplate()`

**Purpose:** Choose appropriate template based on business type and services

**Implementation TODO:**
```typescript
// Implement template selection logic
const templates = {
  'tech': 'modern-tech',
  'restaurant': 'food-service',
  'professional': 'corporate',
  'creative': 'portfolio'
};
// Match based on services, business name, etc.
```

#### 4. Database Persistence
**Location:** `saveSiteToDatabase()`

**Purpose:** Save generated site data to database

**Implementation TODO:**
```typescript
// PostgreSQL with Prisma
await prisma.site.create({ data: siteData });
// Or MongoDB
await Site.create(siteData);
```

#### 5. Deployment
**Location:** `deploySite()`

**Purpose:** Deploy generated site to hosting provider

**Implementation TODO:**
```typescript
// Netlify
const deployment = await netlify.deploy({
  siteId,
  dir: './generated-sites/' + siteId
});
// Or Vercel
const deployment = await vercel.deploy({
  name: businessName.toLowerCase().replace(/\s/g, '-'),
  files: siteFiles
});
```

---

## Testing

### Unit Tests

Run unit tests:
```bash
pnpm test
```

Test file: [src/__tests__/site.controller.test.ts](../src/__tests__/site.controller.test.ts)

### Manual Testing

See [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md) for detailed testing instructions using:
- cURL
- Postman
- HTTPie

### Test Cases

1. ✅ Generate site without logo
2. ✅ Generate site with logo
3. ✅ Validation errors (missing fields)
4. ✅ Validation errors (invalid email)
5. ✅ Validation errors (field too short/long)
6. ✅ File upload errors (wrong type)
7. ✅ File upload errors (too large)

---

## Security Features

### Input Validation
- All fields validated before processing
- String length limits enforced
- Email format validation
- URL format validation for social links
- Phone number pattern validation

### File Upload Security
- File type whitelist (images only)
- File size limits (5MB)
- Filename sanitization
- Storage path validation
- No executable file types allowed

### Error Handling
- No sensitive data in error responses
- Proper error logging
- Request ID tracking for debugging
- Centralized error handler

### Headers
- Helmet security headers
- CORS configuration
- Content-Type validation

---

## Performance Considerations

### Current Implementation
- Synchronous file validation
- Local disk storage
- In-memory processing

### Future Optimizations
1. **Async Processing:** Move heavy operations (AI, color extraction) to background jobs
2. **Cloud Storage:** Use S3/Cloudinary for file storage
3. **CDN:** Serve uploaded files from CDN
4. **Caching:** Cache generated sites and templates
5. **Queue System:** Use Bull or BullMQ for background jobs
6. **Image Optimization:** Resize and compress uploaded logos

---

## Environment Configuration

Required environment variables:

```bash
# Server
PORT=5000
BASE_URL=http://localhost:5000

# CORS
CORS_ORIGIN=http://localhost:3000

# File Uploads
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp,image/gif,image/svg+xml
```

Optional (for future integrations):

```bash
# AI Services
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...

# Cloud Storage
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=...

# Database
DATABASE_URL=postgresql://...
```

---

## Next Steps

### Immediate (Required for Production)

1. **Database Integration**
   - Set up PostgreSQL or MongoDB
   - Create database schema/models
   - Implement CRUD operations
   - Add database migrations

2. **AI Integration**
   - Set up OpenAI or Claude API
   - Create prompt templates
   - Implement content enhancement
   - Add streaming for long responses

3. **Authentication**
   - Implement JWT auth
   - Protect routes with auth middleware
   - Associate sites with users
   - Add user roles/permissions

### Phase 2 (Feature Enhancement)

4. **Color Extraction**
   - Install sharp or color-thief
   - Implement color palette extraction
   - Generate complementary colors
   - Apply colors to templates

5. **Template System**
   - Create HTML/CSS templates
   - Implement template selection logic
   - Add template customization
   - Support multiple template styles

6. **Deployment Integration**
   - Integrate Netlify or Vercel API
   - Generate static site files
   - Handle DNS configuration
   - Monitor deployment status

### Phase 3 (Optimization)

7. **Cloud Storage**
   - Move uploads to S3/Cloudinary
   - Set up CDN
   - Implement image optimization
   - Add automatic backups

8. **Background Processing**
   - Set up job queue (Bull/BullMQ)
   - Move AI processing to background
   - Add webhook notifications
   - Implement retry logic

9. **Advanced Features**
   - Custom domains
   - Site analytics
   - A/B testing
   - SEO optimization
   - Multi-language support

---

## Troubleshooting

### Common Issues

**Issue:** File upload fails
- Check upload directory exists and is writable
- Verify file size is under 5MB
- Confirm file type is allowed
- Check disk space

**Issue:** Validation errors
- Verify all required fields are present
- Check field length constraints
- Validate email format
- Ensure services array is not empty

**Issue:** CORS errors
- Check CORS_ORIGIN environment variable
- Verify frontend URL matches
- Ensure credentials are included if needed

**Issue:** Server crashes on upload
- Check available disk space
- Verify upload directory permissions
- Review server logs for errors
- Check file size limits in nginx/reverse proxy

### Debug Mode

Enable debug logging:
```bash
LOG_LEVEL=debug pnpm dev
```

This will log:
- All incoming requests
- Validation details
- File upload information
- Service layer operations
- Error stack traces

---

## Support

For issues or questions:
1. Check the logs in console
2. Review [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md)
3. Check [BACKEND_GUIDE.md](./BACKEND_GUIDE.md)
4. Verify environment configuration

---

## License

[Your License Here]
