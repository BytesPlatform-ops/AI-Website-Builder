# Deployment Guide

## Prerequisites
- Docker installed
- Cloud account (AWS, Vercel, Netlify, etc.)
- Database (PostgreSQL recommended)
- Redis (for caching and queues)

## Frontend Deployment

### Vercel (Recommended)
```bash
pnpm -F frontend build
# Connect to Vercel via CLI or dashboard
vercel deploy
```

### Netlify
```bash
pnpm -F frontend build
# outputs to packages/frontend/.next
netlify deploy --prod --dir=packages/frontend/.next
```

### Self-hosted
```bash
pnpm -F frontend build
docker build -t website-builder-frontend packages/frontend
docker run -p 3000:3000 website-builder-frontend
```

## Backend Deployment

### Heroku
```bash
git push heroku main
```

### Railway
```bash
railway deploy
```

### DigitalOcean App Platform
```bash
doctl apps create --spec spec.yaml
```

### Docker
```bash
docker build -t website-builder-backend packages/backend
docker run -p 5000:5000 \
  -e DATABASE_URL=postgres://... \
  -e JWT_SECRET=... \
  website-builder-backend
```

## Environment Variables

**Frontend** (`packages/frontend/.env.production`):
```
NEXT_PUBLIC_API_URL=https://api.websitebuilder.com
NEXT_PUBLIC_APP_NAME=Website Builder
```

**Backend** (`packages/backend/.env.production`):
```
NODE_ENV=production
PORT=5000
DATABASE_URL=postgres://user:pass@host:5432/db
JWT_SECRET=your-secret-key
REDIS_URL=redis://...
OPENAI_API_KEY=sk-...
```

## Database Migration
```bash
cd packages/backend
npx prisma migrate deploy
```

## CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: 20
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm build
      - run: pnpm test
      
      - name: Deploy frontend
        run: vercel deploy --prod
      
      - name: Deploy backend
        run: railway up
```

## Monitoring & Logging
- Use Sentry for error tracking
- CloudWatch for logs (AWS)
- Datadog for performance monitoring
- New Relic for APM

---

See [ARCHITECTURE.md](ARCHITECTURE.md) for system design.
