# API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.websitebuilder.com/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer {JWT_TOKEN}
```

## Response Format
All API responses follow this format:
```json
{
  "success": true,
  "data": { /* response data */ },
  "error": null,
  "timestamp": "2026-01-26T00:00:00Z"
}
```

## Core Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh JWT token
- `POST /auth/logout` - Logout user

### Sites
- `GET /sites` - List user's sites
- `POST /sites` - Create new site
- `GET /sites/:id` - Get site details
- `PUT /sites/:id` - Update site
- `DELETE /sites/:id` - Delete site
- `POST /sites/:id/deploy` - Deploy site

### Pages
- `GET /sites/:siteId/pages` - List pages
- `POST /sites/:siteId/pages` - Create page
- `GET /sites/:siteId/pages/:id` - Get page
- `PUT /sites/:siteId/pages/:id` - Update page
- `DELETE /sites/:siteId/pages/:id` - Delete page

### AI Services
- `POST /ai/generate-content` - Generate content with AI
- `POST /ai/generate-code` - Generate HTML/CSS code
- `POST /ai/suggestions` - Get design suggestions
- `POST /ai/image-analysis` - Analyze image

### File Uploads
- `POST /uploads` - Upload file
- `DELETE /uploads/:id` - Delete uploaded file
- `GET /uploads/:id` - Get file info

### Deployments
- `GET /deployments` - List deployment history
- `POST /deployments/:siteId` - Create deployment
- `GET /deployments/:id` - Get deployment status

## Error Codes
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `429` - Too Many Requests (rate limited)
- `500` - Internal Server Error

---

See [ARCHITECTURE.md](ARCHITECTURE.md) for system design details.
