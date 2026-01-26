/**
 * Backend Quick Reference
 * Common commands and patterns
 */

# Backend Quick Reference Card

## Commands

### Development
```bash
npm run dev              # Start with hot reload
npm run build            # Compile TypeScript
npm run start            # Run compiled server
npm run type-check       # Check types without emitting
```

### Testing
```bash
npm run test             # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
```

### Code Quality
```bash
npm run lint             # Check linting issues
npm run lint:fix         # Auto-fix linting
npm run format           # Format with Prettier
npm run format:check     # Check formatting
```

### Utilities
```bash
npm run clean            # Remove dist & coverage
npm install              # Install dependencies
```

---

## Error Classes Reference

```typescript
// Import
import {
  AppError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  ConflictError,
  TooManyRequestsError,
} from '@utils/error.utils';

// Usage
throw new ValidationError('Email is invalid');        // 400
throw new AuthenticationError('Token invalid');      // 401
throw new AuthorizationError('Insufficient access'); // 403
throw new NotFoundError('User not found');           // 404
throw new ConflictError('Email already exists');     // 409
throw new TooManyRequestsError('Rate limited');      // 429
```

---

## Logger Usage Reference

```typescript
import { logger } from '@utils/logger.utils';

// Info logging
logger.info('User created', {
  userId: user.id,
  email: user.email,
});

// Warning
logger.warn('Slow query detected', {
  duration: 5000,
  query: sql,
});

// Error logging
logger.error('Database connection failed', error, {
  retries: 3,
  requestId: req.id,
});

// Debug
logger.debug('Processing user batch', {
  count: 100,
  filter: 'active',
});
```

---

## Validation Utilities Reference

```typescript
import {
  isValidEmail,
  isValidSlug,
  isValidUrl,
  isValidUUID,
  validateFileSize,
  isValidMimeType,
} from '@utils/validation.utils';

// Validation
if (!isValidEmail(email)) throw new ValidationError('Invalid email');
if (!isValidSlug(slug)) throw new ValidationError('Invalid slug');
if (!isValidUUID(id)) throw new ValidationError('Invalid ID');
if (!isValidUrl(url)) throw new ValidationError('Invalid URL');

// File validation
if (!validateFileSize(file.size, 10 * 1024 * 1024)) {
  throw new ValidationError('File too large');
}

if (!isValidMimeType(file.type, ['image/jpeg', 'image/png'])) {
  throw new ValidationError('Invalid file type');
}
```

---

## Route Creation Pattern

### 1. Create Route File
```typescript
// src/routes/example.routes.ts
import { Router, Request, Response } from 'express';
import { asyncHandler } from '@middleware/error.middleware';

const router = Router();

router.get('/', asyncHandler(async (req, res) => {
  // Your logic here
  res.json({
    success: true,
    data: { /* ... */ },
    timestamp: new Date().toISOString(),
  });
}));

export default router;
```

### 2. Register in Routes Index
```typescript
// src/routes/index.ts
import exampleRoutes from './example.routes';
router.use('/examples', exampleRoutes);
```

### 3. Access via API
```
GET /api/examples
```

---

## Middleware Usage Pattern

### Custom Middleware
```typescript
import { Request, Response, NextFunction } from 'express';

export function myMiddleware(req: Request, res: Response, next: NextFunction) {
  // Do something
  next(); // Continue to next middleware
}

// In main server:
app.use(myMiddleware);
```

### Protected Route
```typescript
import { authMiddleware } from '@middleware/auth.middleware';

router.get('/profile', authMiddleware, (req, res) => {
  // req.user is now available
  res.json({
    success: true,
    data: req.user,
  });
});
```

---

## Testing Pattern

### Unit Test
```typescript
// tests/unit/services/my-service.test.ts
import { MyService } from '../../../src/services/my.service';

describe('MyService', () => {
  it('should do something', () => {
    const result = MyService.doSomething();
    expect(result).toBe(expectedValue);
  });
});
```

### Integration Test
```typescript
// tests/integration/routes/example.test.ts
import request from 'supertest';
import app from '../../../src/index';

describe('Example Endpoints', () => {
  it('GET /api/examples should return 200', async () => {
    const response = await request(app)
      .get('/api/examples')
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data).toBeDefined();
  });
});
```

---

## Response Format Reference

### Success Response
```json
{
  "success": true,
  "data": {
    // Your data here
  },
  "timestamp": "2026-01-26T10:30:45.123Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Invalid email format",
    "details": {} // Optional
  },
  "requestId": "550e8400-e29b-41d4-a716-446655440000",
  "timestamp": "2026-01-26T10:30:45.123Z"
}
```

---

## Environment Variables

```bash
# Core
NODE_ENV=development                    # Environment
PORT=5000                              # Server port
LOG_LEVEL=info                         # Log level

# Security
JWT_SECRET=your-secret-key             # JWT signing key
CORS_ORIGIN=http://localhost:3000      # CORS origins

# Database (when setup)
DATABASE_URL=postgresql://...          # DB connection

# Redis (optional)
REDIS_URL=redis://localhost:6379       # Redis connection

# AI Services
OPENAI_API_KEY=sk-...                 # OpenAI key
OPENAI_MODEL=gpt-4                    # Model choice

# File Uploads
MAX_FILE_SIZE=10485760                # 10MB
ALLOWED_FILE_TYPES=image/jpeg,...     # Mime types
STORAGE_PROVIDER=s3                    # Storage backend
```

---

## Debugging Tips

### Check Request ID
```typescript
// In your code
console.log('Request ID:', req.id);

// In logs (automatically included)
[timestamp] INFO: Message | {"requestId":"550e8400..."}

// In response headers
curl -i http://localhost:5000/api/users
# X-Request-ID: 550e8400-e29b-41d4-a716-446655440000
```

### Enable Debug Logging
```bash
LOG_LEVEL=debug npm run dev
```

### Type Checking Only
```bash
npm run type-check
```

---

## Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| `CORS error` | Frontend origin not allowed | Update `CORS_ORIGIN` in `.env` |
| `Middleware not found` | Import path wrong | Check `@middleware/` alias |
| `Connection refused` | Server not running | `npm run dev` |
| `Type error` | Missing types | `npm run type-check` |
| `Port in use` | Another app on port 5000 | Change `PORT` in `.env` |

---

## File Paths & Aliases

```
@/              → src/
@types/         → src/types/
@models/        → src/models/
@services/      → src/services/
@controllers/   → src/controllers/
@middleware/    → src/middleware/
@utils/         → src/utils/
```

Example imports:
```typescript
import config from '@/config';
import { AppError } from '@utils/error.utils';
import { authMiddleware } from '@middleware/auth.middleware';
```

---

## Documentation Files

- **BACKEND_GUIDE.md** - Full development guide
- **BOOTSTRAP_SUMMARY.md** - What's been implemented
- **ARCHITECTURE_DIAGRAM.md** - Visual diagrams
- **This file** - Quick reference (this file)

---

**Last Updated:** January 26, 2026  
**Status:** Production-Ready ✅
