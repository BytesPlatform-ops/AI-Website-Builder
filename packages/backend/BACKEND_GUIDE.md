/**
 * Backend Development Guide
 * Quick start and architectural overview
 */

# Backend Development Guide

## Quick Start

### Prerequisites
- Node.js 18+
- npm or pnpm
- PostgreSQL (optional, for future use)
- Redis (optional, for caching)

### Installation

```bash
cd packages/backend
npm install
# or
pnpm install
```

### Environment Setup

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Configure your environment variables in `.env`:

```env
NODE_ENV=development
PORT=5000
JWT_SECRET=your-secret-key
LOG_LEVEL=info
```

### Running the Server

**Development mode** (with hot reload):
```bash
npm run dev
# or
pnpm dev
```

**Production mode**:
```bash
npm run build
npm start
# or
npm run start:prod
```

## Project Structure

```
src/
├── index.ts              # Server bootstrap
├── config/               # Configuration management
├── middleware/           # Express middleware
│   ├── auth.middleware.ts
│   ├── error.middleware.ts
│   ├── logging.middleware.ts
│   ├── cors.middleware.ts
│   └── validation.middleware.ts
├── routes/               # API routes
│   ├── health.routes.ts  # Health checks
│   └── index.ts          # Route orchestrator
├── controllers/          # HTTP request handlers (placeholder)
├── services/             # Business logic (placeholder)
├── models/               # Database models (placeholder)
├── utils/                # Utility functions
│   ├── error.utils.ts    # Error classes & handling
│   ├── logger.utils.ts   # Structured logging
│   ├── jwt.utils.ts      # JWT utilities
│   └── validation.utils.ts
├── types/                # TypeScript definitions
│   └── express.d.ts      # Express extensions
├── ai/                   # AI service integrations (placeholder)
├── uploads/              # File upload handling (placeholder)
├── deployment/           # Deployment services (placeholder)
└── templates/            # HTML/Email templates (placeholder)
```

## Key Features

### ✅ Middleware Stack
- **CORS** - Cross-origin request handling
- **Helmet** - Security headers
- **Request Logging** - Structured request tracking with unique IDs
- **Error Handling** - Centralized error middleware
- **Request Tracking** - Auto-generated request IDs for debugging

### ✅ Error Handling
- Custom error classes (`AppError`, `ValidationError`, etc.)
- Centralized error middleware
- Structured error responses with error codes
- Async error wrapper for route handlers

### ✅ Logging
- Structured logging with context
- Request/response timing
- Log levels (debug, info, warn, error)
- Request ID tracking for debugging

### ✅ Health Checks
- `/health` - Basic health check
- `/health/live` - Liveness probe (K8s ready)
- `/health/ready` - Readiness probe (K8s ready)
- `/health/info` - Detailed server information

### ✅ Type Safety
- Full TypeScript with strict mode
- Custom Express request/response types
- Service result types
- API response interfaces

## Middleware Order

The middleware is registered in this order:

```
1. helmet() - Security headers
2. cors() - CORS handling
3. express.json() - JSON parsing
4. express.urlencoded() - URL parsing
5. loggingMiddleware - Request tracking
6. requestIdHeaderMiddleware - Add X-Request-ID header
7. Routes (health, /api/*)
8. 404 handler
9. errorMiddleware - Error handling (LAST)
```

## Adding New Routes

### 1. Create a Route File

```typescript
// src/routes/example.routes.ts
import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: { message: 'Example route' },
    timestamp: new Date().toISOString(),
  });
});

export default router;
```

### 2. Register in Route Orchestrator

```typescript
// src/routes/index.ts
import exampleRoutes from './example.routes';

router.use('/examples', exampleRoutes);
```

## Error Handling Best Practices

### Throwing Errors in Controllers

```typescript
import { ValidationError, NotFoundError } from '@utils/error.utils';

// Validation error
if (!email) {
  throw new ValidationError('Email is required');
}

// Not found error
const user = await getUserById(id);
if (!user) {
  throw new NotFoundError('User not found');
}
```

### Using Async Error Wrapper

```typescript
import { asyncHandler } from '@middleware/error.middleware';

router.get(
  '/users/:id',
  asyncHandler(async (req, res) => {
    const user = await userService.findById(req.params.id);
    res.json({ success: true, data: user });
  })
);
```

## Logging Best Practices

### Logging in Services

```typescript
import { logger } from '@utils/logger.utils';

logger.info('User created', {
  userId: user.id,
  email: user.email,
});

logger.error('Database error', error, {
  query: sql,
  requestId: req.id,
});
```

## Testing

### Run Tests

```bash
# All tests
npm run test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### Test Structure

```
tests/
├── setup.ts                  # Jest setup
├── unit/                     # Unit tests
│   └── utils/
│       └── error.utils.test.ts
└── integration/              # Integration tests
    └── health.test.ts
```

## Building for Production

### 1. Build TypeScript

```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` folder.

### 2. Run Production Server

```bash
npm run start:prod
```

Or set environment variables and run:

```bash
NODE_ENV=production node dist/index.js
```

### 3. Docker Build (Optional)

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 5000
CMD ["node", "dist/index.js"]
```

## Environment Variables Reference

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | development | Environment (development, production, test) |
| `PORT` | 5000 | Server port |
| `JWT_SECRET` | - | Secret key for JWT signing (required) |
| `CORS_ORIGIN` | http://localhost:3000 | Allowed origins for CORS |
| `LOG_LEVEL` | info | Logging level (debug, info, warn, error) |
| `DATABASE_URL` | - | PostgreSQL connection string |
| `REDIS_URL` | - | Redis connection string |

## Common Tasks

### Format Code

```bash
npm run format      # Format with Prettier
npm run lint:fix    # Fix linting issues
```

### Type Check

```bash
npm run type-check  # Check TypeScript
```

### Clean Build

```bash
npm run clean       # Remove dist and coverage
npm run build       # Rebuild
```

## Next Steps

1. **Implement Services** - Create business logic in `src/services/`
2. **Add Controllers** - Create HTTP handlers in `src/controllers/`
3. **Setup Database** - Configure Prisma/Sequelize in `src/models/`
4. **Add AI Integration** - Implement AI services in `src/ai/`
5. **File Uploads** - Setup upload handling in `src/uploads/`
6. **Deployment** - Implement deployment logic in `src/deployment/`

---

For questions, see [ARCHITECTURE.md](../../../docs/ARCHITECTURE.md) or [API.md](../../../docs/API.md).
