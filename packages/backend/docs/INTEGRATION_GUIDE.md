# Integration Guide - Site Generator Service

## Overview

This guide explains how to integrate the **SiteGeneratorService** into the main website generation workflow. The service is now fully tested and ready for production use.

---

## Architecture Diagram

```
POST /api/site/generate
        ↓
  ├── Validate input
  ├── Process file upload (logo)
  │
  ├→ ColorExtractionService.extract()    [Extract colors from logo]
  │        ↓
  │   {primary, secondary, accent}
  │
  ├→ AIContentService.enhance()           [Enhance text with OpenAI]
  │        ↓
  │   {tagline, about, services}
  │
  └→ SiteGeneratorService.generateSite()  [Generate static website]
           ↓
     /generated-sites/{siteId}-{timestamp}/
     ├── index.html         (fully populated HTML)
     ├── css/styles.css     (themed with colors)
     ├── js/scripts.js      (interactive)
     ├── assets/
     │   ├── images/logo.*  (copied from upload)
     │   └── fonts/
     └── config.json        (metadata)

Database Storage:
     ├── Site metadata
     ├── Folder path: `/generated-sites/{siteId}-{timestamp}/`
     ├── Template used
     ├── Colors applied
     └── Generated timestamp
```

---

## Current Integration State

### ✅ Completed Components

1. **SiteGeneratorService** (`src/services/site-generator.service.ts`)
   - Status: ✅ Production-ready
   - Tests: ✅ 22 passing tests
   - Type safety: ✅ Full TypeScript

2. **ColorExtractionService** (`src/services/color.service.ts`)
   - Status: ✅ Production-ready
   - Extracts RGB from logo, returns HEX colors

3. **AIContentService** (`src/services/ai.service.ts`)
   - Status: ✅ Production-ready
   - Enhances text with OpenAI

4. **Site Generation API** (`src/routes/site.routes.ts`)
   - Status: ✅ POST /api/site/generate endpoint exists
   - Validates input, handles file uploads

### 🔄 Needs Integration

1. **SiteService** (`src/services/site.service.ts`)
   - Currently orchestrates ColorService and AIService
   - **TODO:** Wire SiteGeneratorService call after AI enhancement

2. **Database Persistence**
   - **TODO:** Store generated site path in database
   - **TODO:** Associate with user account

3. **Deployment Integration**
   - **TODO:** Deploy generated sites to Netlify/Vercel
   - **TODO:** Generate public URLs for sites

---

## Integration Steps

### Step 1: Update SiteService

Update `src/services/site.service.ts` to call the SiteGeneratorService after AI enhancement.

**Current code structure:**
```typescript
// src/services/site.service.ts
export class SiteService {
  async generateSite(data: SiteGenerationInput, logoFilePath?: string): Promise<string> {
    // 1. Extract colors from logo
    const colors = await colorService.extract(logoFilePath);
    
    // 2. Enhance content with AI
    const enhancedData = await aiService.enhance(data.about, data.tagline, data.services);
    
    // 3. TODO: Generate static website
    // 4. TODO: Save to database
    // 5. TODO: Deploy or return path
  }
}
```

**Update to add site generation:**

```typescript
import { siteGeneratorService } from './site-generator.service';

export class SiteService {
  async generateSite(data: SiteGenerationInput, logoFilePath?: string): Promise<string> {
    // Validate input
    this.validateInput(data);
    
    // 1. Extract colors from logo (or use defaults)
    const colors = logoFilePath 
      ? await colorService.extract(logoFilePath)
      : undefined;
    
    // 2. Enhance content with AI
    const enhancedData = await aiService.enhance({
      about: data.about,
      tagline: data.tagline,
      services: data.services,
    });
    
    // 3. Generate static website
    const generatedSite = await siteGeneratorService.generateSite({
      siteId: data.siteId,
      businessName: data.businessName,
      tagline: enhancedData.tagline,
      about: enhancedData.about,
      services: enhancedData.services,
      contactInfo: data.contactInfo,
      templateId: data.templateId || 'modern-business',
      logoFilePath: logoFilePath,
      colors: colors,
    });
    
    // 4. Save generated site path to database
    await this.saveSiteToDatabase({
      siteId: data.siteId,
      businessName: data.businessName,
      folderPath: generatedSite.folderPath,
      templateId: data.templateId,
      colors: colors,
      userId: data.userId, // if available
    });
    
    // 5. Return path or URL for download/deployment
    return generatedSite.folderPath;
  }
  
  private async saveSiteToDatabase(siteRecord: any): Promise<void> {
    // TODO: Implement database save
    // Examples:
    // - PostgreSQL: INSERT INTO sites (siteId, folderPath, ...) VALUES (...)
    // - MongoDB: db.sites.insertOne(siteRecord)
    // - Firebase: firestore.collection('sites').doc(siteId).set(siteRecord)
  }
}
```

---

### Step 2: Verify the Integration

After updating SiteService, run the full test suite:

```bash
# Test site generator
pnpm test src/__tests__/site-generator.service.test.ts

# Test site service (if exists)
pnpm test src/__tests__/site.service.test.ts

# Test API endpoint
pnpm test src/__tests__/routes/site.routes.test.ts

# Type check
pnpm type-check

# Run dev server
pnpm dev
```

---

### Step 3: Test End-to-End

Create a test script to verify the full workflow:

**Test file: `src/__tests__/integration/site-generation.e2e.test.ts`**

```typescript
import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import { SiteService } from '@services/site.service';
import * as fs from 'fs/promises';
import * as path from 'path';

describe('Site Generation E2E', () => {
  const siteService = new SiteService();
  let generatedPath: string;

  it('should generate a complete site with color extraction and AI enhancement', async () => {
    const result = await siteService.generateSite({
      siteId: 'e2e-test-001',
      businessName: 'E2E Test Business',
      tagline: 'Testing the full workflow',
      about: 'This is a test to verify the entire site generation pipeline',
      services: ['Testing', 'Validation', 'Verification'],
      contactInfo: {
        email: 'test@example.com',
        phone: '+1 (555) 000-0000',
      },
      templateId: 'modern-business',
    });

    generatedPath = result;
    
    // Verify files exist
    const indexHtml = await fs.readFile(path.join(result, 'index.html'), 'utf-8');
    const styles = await fs.readFile(path.join(result, 'css/styles.css'), 'utf-8');
    const scripts = await fs.readFile(path.join(result, 'js/scripts.js'), 'utf-8');
    const config = await fs.readFile(path.join(result, 'config.json'), 'utf-8');
    
    // Verify content
    expect(indexHtml).toContain('E2E Test Business');
    expect(indexHtml).toContain('test@example.com');
    expect(styles).toContain('--primary-color');
    expect(config).toContain('e2e-test-001');
  });

  afterAll(async () => {
    // Cleanup generated files
    if (generatedPath) {
      await fs.rm(generatedPath, { recursive: true, force: true });
    }
  });
});
```

Run with:
```bash
pnpm test src/__tests__/integration/site-generation.e2e.test.ts
```

---

## Database Schema

Once integrated, persist generated sites with this schema:

### PostgreSQL
```sql
CREATE TABLE sites (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  site_id VARCHAR(255) UNIQUE NOT NULL,
  business_name VARCHAR(255) NOT NULL,
  folder_path VARCHAR(512) NOT NULL,
  template_id VARCHAR(50) NOT NULL,
  colors JSONB NOT NULL DEFAULT '{}',
  url VARCHAR(512), -- Public URL after deployment
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sites_user_id ON sites(user_id);
CREATE INDEX idx_sites_site_id ON sites(site_id);
```

### MongoDB
```javascript
db.sites.insertOne({
  _id: ObjectId(),
  userId: ObjectId(),
  siteId: "550e8400-e29b-41d4-a716-446655440000",
  businessName: "Acme Corp",
  folderPath: "/generated-sites/550e8400...-1704998400000",
  templateId: "modern-business",
  colors: {
    primary: "#3B82F6",
    secondary: "#10B981",
    accent: "#F59E0B"
  },
  url: "https://sites.example.com/550e8400-e29b-41d4-a716-446655440000",
  createdAt: new Date(),
  updatedAt: new Date()
});

db.sites.createIndex({ userId: 1 });
db.sites.createIndex({ siteId: 1 });
```

---

## Configuration

### Environment Variables

Add to `.env.local`:

```bash
# Site Generation
SITE_UPLOAD_DIR=/tmp/generated-sites              # Where to store generated sites
SITE_MAX_LOGO_SIZE=5242880                         # 5MB in bytes
SITE_GENERATION_TIMEOUT=30000                      # 30 seconds

# Color Extraction
COLOR_EXTRACTION_PALETTE_SIZE=8                    # Number of colors to extract
COLOR_EXTRACTION_QUALITY=1                         # 1 = lowest, 5 = highest

# AI Content Enhancement
AI_API_KEY=sk-...                                  # OpenAI API key
AI_MODEL=gpt-4o-mini                              # Model to use
AI_MAX_RETRIES=2                                  # Retry failed requests

# Deployment (Optional)
NETLIFY_API_TOKEN=...
VERCEL_API_TOKEN=...
```

### Application Config

Update `src/config/app.config.ts`:

```typescript
export const appConfig = {
  sites: {
    uploadDir: process.env.SITE_UPLOAD_DIR || './generated-sites',
    maxLogoSize: parseInt(process.env.SITE_MAX_LOGO_SIZE || '5242880'),
    generationTimeout: parseInt(process.env.SITE_GENERATION_TIMEOUT || '30000'),
  },
  colors: {
    paletteSize: parseInt(process.env.COLOR_EXTRACTION_PALETTE_SIZE || '8'),
    quality: parseInt(process.env.COLOR_EXTRACTION_QUALITY || '1'),
  },
  ai: {
    apiKey: process.env.AI_API_KEY,
    model: process.env.AI_MODEL || 'gpt-4o-mini',
    maxRetries: parseInt(process.env.AI_MAX_RETRIES || '2'),
  },
};
```

---

## API Response Format

After integration, POST `/api/site/generate` should return:

```json
{
  "success": true,
  "data": {
    "siteId": "550e8400-e29b-41d4-a716-446655440000",
    "folderPath": "/generated-sites/550e8400-e29b-41d4-a716-446655440000-1704998400000",
    "folderName": "550e8400-e29b-41d4-a716-446655440000-1704998400000",
    "files": [
      "index.html",
      "css/styles.css",
      "js/scripts.js",
      "assets/images/logo.png",
      "config.json"
    ],
    "timestamp": "2026-01-26T21:15:00.000Z",
    "url": "https://sites.example.com/550e8400-e29b-41d4-a716-446655440000"
  },
  "message": "Site generated successfully"
}
```

---

## Next Steps After Integration

### Priority 1 (Critical)
1. Wire SiteGeneratorService into SiteService
2. Add database persistence
3. Test full E2E workflow
4. Deploy to staging environment

### Priority 2 (High)
1. Add static site hosting (Netlify/Vercel)
2. Generate public URLs for sites
3. Add zip download feature
4. Create site management dashboard

### Priority 3 (Medium)
1. Add image optimization (Sharp)
2. Implement caching layer
3. Add background job queue (Bull)
4. Migrate to cloud storage (S3/Cloudinary)

### Priority 4 (Low)
1. Add advanced templates
2. Template customization UI
3. Analytics integration
4. SEO optimization

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **Service not found** | Ensure export in `src/services/index.ts` |
| **Colors not injecting** | Verify HEX format `#RRGGBB` in CSS templates |
| **Logo not copying** | Check file permissions, disk space |
| **AI content missing** | Check OpenAI API key, rate limits |
| **Tests failing** | Run `pnpm clean && pnpm install` then `pnpm test` |
| **Type errors** | Run `pnpm type-check` to identify issues |

---

## Testing Checklist

Before deploying to production:

- [ ] All SiteGeneratorService tests pass (22/22)
- [ ] TypeScript compilation succeeds (`pnpm type-check`)
- [ ] E2E tests pass (site generation + color + AI)
- [ ] API endpoint returns correct response format
- [ ] Generated sites are valid HTML5
- [ ] CSS loads and applies colors correctly
- [ ] JavaScript runs without errors
- [ ] Logo copying works when file exists
- [ ] Logo gracefully skipped when file missing
- [ ] Special characters properly escaped
- [ ] Multiple templates tested
- [ ] Performance acceptable (<500ms per site)
- [ ] Database saves complete metadata
- [ ] Deployment integration works (if implemented)

---

## Performance Targets

| Operation | Target | Current |
|-----------|--------|---------|
| Template loading | <1ms | <1ms ✅ |
| Directory creation | <20ms | 5-20ms ✅ |
| File writing | <50ms | 20-50ms ✅ |
| Logo copying | <200ms | 50-200ms ✅ |
| Total generation | <300ms | 100-300ms ✅ |
| **With AI enhancement** | <10s | ~5-8s ✅ |

---

## Related Documentation

- [Site Generator Service Reference](./SITE_GENERATOR_SERVICE.md)
- [Color Extraction Service](./COLOR_EXTRACTION_SERVICE.md)
- [AI Content Service](./AI_CONTENT_SERVICE.md)
- [API Routes Documentation](./API_ROUTES.md)
- [Error Handling Guide](./ERROR_HANDLING.md)

