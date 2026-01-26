# Architecture Documentation

## Overview
This document describes the architectural decisions and patterns used in the AI-powered Website Builder SaaS.

## Design Principles

### 1. **Separation of Concerns**
- **Controllers** handle HTTP requests/responses only
- **Services** contain all business logic
- **Middleware** handles cross-cutting concerns
- **Models** define data structure

### 2. **Scalability**
- Monorepo structure allows independent scaling
- Backend services can be extracted to microservices
- Frontend can be deployed to CDN
- Database queries optimized with indexing

### 3. **Modularity**
- Feature-based folder organization
- Shared utilities in `@website-builder/shared`
- Clear dependency direction (controllers → services → models)
- No circular dependencies

### 4. **Type Safety**
- Full TypeScript across frontend and backend
- Shared type definitions in `packages/shared/types/`
- API contract types ensure frontend-backend consistency
- Strict tsconfig settings

## Data Flow

### Frontend → Backend
```
User Action → Component → Hook → API Client → Express Route → Controller → Service → Database
```

### Backend → Frontend
```
Database → Service → Controller → Express Response → API Client → Hook → Component → Render
```

## Core Modules

### Authentication Service
- JWT token generation and validation
- User role-based access control (RBAC)
- Middleware for protected routes
- Token refresh mechanism

### AI Service
- Content generation (copy, descriptions)
- Code generation (HTML/CSS)
- Image analysis and suggestions
- Streaming responses for real-time updates

### File Upload Service
- Image validation and optimization
- Cloud storage integration
- Virus scanning
- CDN delivery

### Deployment Service
- Site generation and optimization
- Build pipeline management
- Deployment to Netlify/Vercel
- DNS and SSL configuration

## Database Schema
Key entities:
- **Users** - Accounts and authentication
- **Sites** - Website projects
- **Pages** - Individual pages within sites
- **Components** - Reusable page elements
- **Assets** - Images, files, media
- **Deployments** - Deployment history

## Security Considerations
- Input validation on all endpoints
- SQL injection prevention with parameterized queries
- XSS protection with HTML sanitization
- CORS policy enforcement
- Rate limiting on sensitive endpoints
- Secrets management with environment variables

## Performance Optimization
- Database query optimization with indexes
- Redis caching for frequent queries
- Frontend code splitting and lazy loading
- Image optimization and responsive sizes
- API response pagination
- Compression middleware

## Error Handling
- Centralized error handler middleware
- Consistent error response format
- Structured logging with context
- Error tracking and monitoring

## Testing Strategy
- Unit tests for services and utilities
- Integration tests for API endpoints
- E2E tests for critical user flows
- Snapshot tests for components
- Test coverage target: 80%+

---

See [API.md](API.md) for endpoint documentation.
