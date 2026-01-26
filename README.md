# AI-Powered Website Builder SaaS - Monorepo

A production-ready monorepo architecture for building an AI-powered website builder with Next.js frontend, Express backend, and scalable deployment capabilities.

## 📁 Folder Structure

```
website-builder/
├── packages/
│   ├── frontend/              # Next.js 14+ SaaS application
│   │   ├── app/               # App Router (Next.js 13+)
│   │   ├── components/        # Reusable React components
│   │   │   ├── builder/       # Page builder-specific components
│   │   │   ├── ui/            # Base UI components (buttons, cards, etc.)
│   │   │   └── layout/        # Layout components (header, sidebar, etc.)
│   │   ├── hooks/             # Custom React hooks (useEditor, useLayout, etc.)
│   │   ├── lib/               # External library integrations & utilities
│   │   │   ├── api/           # API client functions
│   │   │   └── ai/            # AI service integrations
│   │   ├── styles/            # Global styles & Tailwind configuration
│   │   ├── utils/             # Frontend utilities (validation, formatting)
│   │   ├── public/            # Static assets
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── next.config.js
│   │
│   ├── backend/               # Express.js REST API server
│   │   ├── src/
│   │   │   ├── controllers/   # HTTP request handlers (SiteController, UserController)
│   │   │   ├── routes/        # Express route definitions
│   │   │   ├── services/      # Business logic (SiteService, AIService, DeploymentService)
│   │   │   ├── middleware/    # Express middleware (auth, validation, logging)
│   │   │   ├── models/        # Database schemas/models (User, Site, Page, Component)
│   │   │   ├── config/        # Configuration files (database, AI, deployment)
│   │   │   ├── ai/            # AI integration modules (content gen, code gen)
│   │   │   ├── uploads/       # File upload handling & storage
│   │   │   ├── deployment/    # Static site generation & deployment logic
│   │   │   ├── templates/     # HTML & email templates
│   │   │   └── utils/         # Helper utilities (validators, formatters)
│   │   ├── tests/             # Unit & integration tests
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── .env.example
│   │
│   └── shared/                # Shared code between frontend & backend
│       ├── types/             # TypeScript types & interfaces
│       ├── constants/         # Shared constants (API endpoints, limits)
│       └── utils/             # Shared utility functions
│
├── docs/                      # Project documentation
│   ├── ARCHITECTURE.md        # Architecture decisions & patterns
│   ├── API.md                 # API documentation
│   ├── DEPLOYMENT.md          # Deployment guides
│   └── CONTRIBUTING.md        # Contribution guidelines
│
├── .gitignore
├── pnpm-workspace.yaml        # PNPM monorepo configuration (or package.json for npm)
└── README.md                  # This file
```

## 🏗️ Key Directories Explained

### Frontend (`packages/frontend/`)
- **app/** - Next.js 13+ App Router pages & layouts
- **components/** - Modular React components organized by feature
- **hooks/** - Custom React hooks for shared logic
- **lib/api/** - API client with typed requests
- **lib/ai/** - AI service wrappers (content generation, suggestions)
- **styles/** - Tailwind CSS configuration & global styles
- **utils/** - Form validation, string formatting, file handling

### Backend (`packages/backend/`)
- **controllers/** - Route handlers with business logic orchestration
- **routes/** - Express route definitions & middleware chaining
- **services/** - Core business logic (separated from HTTP concerns)
- **middleware/** - Authentication, validation, error handling, CORS
- **models/** - Database models (Mongoose, Prisma, Sequelize schemas)
- **ai/** - OpenAI/Claude API wrappers, prompt templates, content generation
- **uploads/** - Multer configuration, image optimization, S3/storage integration
- **deployment/** - Static site generation, netlify/vercel deployments, DNS management
- **templates/** - HTML email templates, default site templates
- **utils/** - JWT validation, file hashing, URL generators

### Shared (`packages/shared/`)
- **types/** - Shared TypeScript interfaces (User, Site, Page, Component)
- **constants/** - API routes, validation rules, error codes
- **utils/** - Shared functions (date formatting, string manipulation)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or 20+
- pnpm or npm
- Database (PostgreSQL/MongoDB recommended)
- AI API keys (OpenAI, Claude, etc.)

### Installation

```bash
# Install dependencies for all packages
pnpm install

# Or with npm
npm install
```

### Development

```bash
# Start frontend dev server (http://localhost:3000)
pnpm -F frontend dev

# Start backend dev server (http://localhost:5000)
pnpm -F backend dev

# Run both concurrently
pnpm dev
```

### Building

```bash
# Build all packages
pnpm build

# Build specific package
pnpm -F frontend build
pnpm -F backend build
```

## 🔑 Key Features

### AI Integration Ready
- Dedicated `ai/` modules in both frontend and backend
- Support for content generation, code generation, and design suggestions
- Streaming responses for real-time updates
- Prompt management and versioning

### File Uploads
- Optimized image processing and resizing
- Cloud storage integration (S3, Cloudinary, etc.)
- Virus scanning support
- Rate limiting for file uploads

### Static Site Deployment
- One-click deploy to Netlify/Vercel
- GitHub integration for CI/CD
- DNS management
- SSL/TLS automation
- Version history and rollbacks

### Security
- JWT-based authentication
- CORS middleware
- Input validation & sanitization
- Rate limiting
- Database encryption

### Scalability
- Microservices-ready architecture
- Queue system for long-running tasks (Bull/RabbitMQ)
- Caching layer (Redis)
- Database connection pooling
- Horizontal scaling support

## 📦 Package Management

This monorepo uses **pnpm workspaces**. Key commands:

```bash
pnpm install              # Install all dependencies
pnpm -F frontend add lib  # Add package to frontend
pnpm -W add -D typescript # Add dev dependency to root
pnpm build                # Build all packages
pnpm test                 # Test all packages
```

## 🔐 Environment Variables

Each package has its own `.env` file:
- `packages/frontend/.env.local`
- `packages/backend/.env`

See `.env.example` files for required variables.

## 📚 Technology Stack

**Frontend:**
- Next.js 14+ (React 19)
- TypeScript
- Tailwind CSS
- React Query (data fetching)
- Zustand (state management)

**Backend:**
- Node.js + Express
- TypeScript
- PostgreSQL/MongoDB
- Prisma/Mongoose (ORM)
- Jest (testing)

**DevOps:**
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- Vercel/Netlify (Frontend)
- Heroku/Railway/DigitalOcean (Backend)

## 🤝 Contributing

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

## 📄 License

MIT

---

**Last Updated:** January 2026
