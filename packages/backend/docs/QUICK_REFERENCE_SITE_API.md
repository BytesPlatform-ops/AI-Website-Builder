# Site Generation API - Quick Reference

## 🚀 Quick Start

```bash
# Install dependencies
cd packages/backend && pnpm install

# Start server
pnpm dev

# Test endpoint
curl -X POST http://localhost:5000/api/site/generate \
  -H "Content-Type: application/json" \
  -d '{"businessName":"Acme","tagline":"Great products","about":"We make great products for businesses","services":["Web Dev"],"contactInfo":{"email":"hi@acme.com"}}'
```

---

## 📋 Endpoint Summary

| Method | Endpoint | Status | Purpose |
|--------|----------|--------|---------|
| POST | `/api/site/generate` | ✅ Ready | Generate new website |
| GET | `/api/site` | 🔨 TODO | List all sites |
| GET | `/api/site/:id` | 🔨 TODO | Get site by ID |
| DELETE | `/api/site/:id` | 🔨 TODO | Delete site |
| POST | `/api/site/:id/deploy` | 🔨 TODO | Deploy site |

---

## ✅ Validation Cheatsheet

| Field | Required | Min | Max | Notes |
|-------|----------|-----|-----|-------|
| businessName | ✅ | 2 | 100 | Company name |
| tagline | ✅ | 5 | 200 | Marketing tagline |
| about | ✅ | 20 | 2000 | Company description |
| services | ✅ | 1 item | 20 items | Array of services |
| contactInfo.email | ✅ | - | - | Valid email |
| contactInfo.phone | ❌ | - | - | Phone pattern |
| contactInfo.address | ❌ | 5 | 200 | Physical address |
| logo | ❌ | - | 5MB | JPEG/PNG/GIF/WebP/SVG |

---

## 📁 File Upload

**Field name:** `logo`  
**Max size:** 5MB (5,242,880 bytes)  
**Allowed types:** JPEG, PNG, GIF, WebP, SVG  
**Storage:** `uploads/logos/`

```bash
# With file upload (use -F for multipart)
curl -X POST http://localhost:5000/api/site/generate \
  -F "businessName=Acme" \
  -F "tagline=Great products" \
  -F "about=We make great products" \
  -F 'services=["Web Dev","Design"]' \
  -F 'contactInfo={"email":"hi@acme.com"}' \
  -F "logo=@./logo.png"
```

---

## 🎨 Response Structure

```json
{
  "success": true,
  "message": "Site generation started successfully",
  "data": {
    "siteId": "uuid",
    "status": "generating",
    "businessName": "...",
    "tagline": "...",
    "about": "...",
    "services": [],
    "contactInfo": {},
    "logo": { "url": "...", "size": 0 },
    "theme": {
      "primaryColor": "#3B82F6",
      "secondaryColor": "#10B981",
      "accentColor": "#F59E0B"
    },
    "templateId": "modern-business",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

---

## 🚨 Common Errors

| Code | Message | Solution |
|------|---------|----------|
| 400 | Business name is required | Include businessName field |
| 400 | Invalid email address | Use valid email format |
| 400 | Field too short/long | Check length constraints |
| 400 | Only image files allowed | Use JPEG/PNG/GIF/WebP/SVG |
| 400 | File too large | Keep under 5MB |
| 500 | Internal server error | Check logs |

---

## 🔌 Integration Points (TODO)

| Feature | Location | Library |
|---------|----------|---------|
| AI Enhancement | `enhanceContentWithAI()` | OpenAI/Claude |
| Color Extraction | `extractColorsFromLogo()` | sharp/color-thief |
| Template Selection | `selectTemplate()` | Custom logic |
| Database | `saveSiteToDatabase()` | Prisma/Mongoose |
| Deployment | `deploySite()` | Netlify/Vercel |

---

## 📂 Project Structure

```
src/
├── types/site.types.ts          # Type definitions
├── middleware/upload.middleware.ts  # Multer config
├── utils/site.validation.ts     # Validation functions
├── services/site.service.ts     # Business logic
├── controllers/site.controller.ts  # Request handlers
└── routes/site.routes.ts        # Route definitions
```

---

## 🧪 Testing

```bash
# Run tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage
pnpm test:coverage
```

Test file: `src/__tests__/site.controller.test.ts`

---

## 🔧 Environment Variables

```env
# Required
PORT=5000
BASE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:3000

# File Uploads
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp,image/gif,image/svg+xml

# Optional (future)
OPENAI_API_KEY=sk-...
DATABASE_URL=postgresql://...
```

---

## 📖 Documentation

- [Full API Docs](./SITE_GENERATION_API.md)
- [Testing Guide](./API_TESTING_GUIDE.md)
- [Backend Guide](./BACKEND_GUIDE.md)
- [Architecture](./ARCHITECTURE_DIAGRAM.md)

---

## ⚡ Next Steps

1. ✅ **Done:** API endpoint created
2. 🔨 **Next:** Database integration (PostgreSQL/MongoDB)
3. 🔨 **Then:** AI content enhancement (OpenAI/Claude)
4. 🔨 **Then:** Color extraction from logo
5. 🔨 **Then:** Template system
6. 🔨 **Then:** Deployment integration

---

## 💡 Tips

- Use Postman for easier testing with file uploads
- Check logs with `LOG_LEVEL=debug`
- File uploads require `multipart/form-data`
- Services array must be valid JSON when using form-data
- Contact info must be valid JSON when using form-data
