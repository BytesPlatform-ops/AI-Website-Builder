# Phase 2 Implementation Guide

## 🎯 Quick Start (5-Minute Overview)

Phase 2 expands the website builder from 8 to 63 components with multi-page support and blog/CMS functionality.

**What you'll build:**
- 15 hero components (vs 5 in Phase 1)
- 12 service components (vs 3 in Phase 1)
- 10 about sections (new)
- 8 testimonial sections (new)
- 10 CTA sections (new)
- 8 portfolio sections (new)
- 6 full pages per site (vs 1 in Phase 1)
- Blog/CMS system (new)
- Advanced customization UI (new)

**Timeline:** 3-4 weeks | **Code:** 6,600+ lines | **Total:** 12,500+ lines codebase

---

## 📋 Pre-Implementation Checklist

### Code Review (2-3 hours)
- [ ] Read `PHASE_1A_COMPLETE.md` - Understand Phase 1 foundation
- [ ] Read `PHASE_1B_COMPLETE.md` - Understand AI integration
- [ ] Review `packages/backend/src/config/industry-config.ts` - Understand industry system
- [ ] Review `packages/backend/src/components/heroes/hero-variations.ts` - Understand component patterns
- [ ] Review `packages/backend/src/services/enhanced-template.service.ts` - Understand generation service
- [ ] Review `packages/backend/src/services/variation-generation.service.ts` - Understand variation logic
- [ ] Review `packages/backend/src/services/ai-content.service.ts` - Understand AI integration

### Environment Setup
```bash
# 1. Create feature branch
git checkout -b phase-2-development
git pull origin main

# 2. Install dependencies
cd packages/backend && npm install

# 3. Verify existing build
npm run build
# Expected: 0 TypeScript errors ✅

# 4. Run Phase 1b tests
npm test -- phase1b.test.ts
# Expected: All tests passing ✅

# 5. Verify database
npx prisma studio
# Expected: Can see User, Site, Component models ✅
```

### Database Preparation
```bash
# 1. Create new migration file
npx prisma migrate dev --name add_phase2_models

# 2. This creates migration in: prisma/migrations/{timestamp}-add_phase2_models/

# 3. Edit schema in: prisma/schema.prisma
# Add Phase 2 models (see schema section below)

# 4. Apply migration
npx prisma migrate deploy

# 5. Verify in Prisma Studio
npx prisma studio
```

---

## 🗂️ Prisma Schema Updates

Add these models to `packages/backend/prisma/schema.prisma`:

```prisma
// ============ PHASE 2 ADDITIONS ============

// BLOG/CMS MODELS
model Article {
  id          String     @id @default(cuid())
  siteId      String
  site        Site       @relation(fields: [siteId], references: [id], onDelete: Cascade)
  authorId    String
  author      User       @relation(fields: [authorId], references: [id], onDelete: SetNull)
  title       String
  slug        String
  content     String     @db.Text
  excerpt     String?
  image       String?
  categories  Category[]
  tags        Tag[]
  comments    Comment[]
  status      ArticleStatus @default(DRAFT)
  featured    Boolean   @default(false)
  views       Int       @default(0)
  createdAt   DateTime  @default(now())
  publishedAt DateTime?
  updatedAt   DateTime  @updatedAt

  @@unique([siteId, slug])
  @@index([siteId])
  @@index([status])
}

enum ArticleStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

model Comment {
  id        String   @id @default(cuid())
  articleId String
  article   Article  @relation(fields: [articleId], references: [id], onDelete: Cascade)
  authorId  String?
  author    User?    @relation(fields: [authorId], references: [id], onDelete: SetNull)
  content   String
  approved  Boolean  @default(false)
  createdAt DateTime @default(now())

  @@index([articleId])
}

model Category {
  id       String    @id @default(cuid())
  siteId   String
  site     Site      @relation(fields: [siteId], references: [id], onDelete: Cascade)
  name     String
  slug     String
  articles Article[]
  createdAt DateTime @default(now())

  @@unique([siteId, slug])
  @@index([siteId])
}

model Tag {
  id       String    @id @default(cuid())
  siteId   String
  site     Site      @relation(fields: [siteId], references: [id], onDelete: Cascade)
  name     String
  slug     String
  articles Article[]
  createdAt DateTime @default(now())

  @@unique([siteId, slug])
  @@index([siteId])
}

// Update existing Site model to include relations
model Site {
  // ... existing fields ...
  
  articles    Article[]
  categories  Category[]
  tags        Tag[]
}

// Update existing User model
model User {
  // ... existing fields ...
  
  articles    Article[]
  comments    Comment[]
}
```

---

## 🚀 Week 1: Component Library Implementation

### Step 1: Setup Component Structure

```bash
# Create component directories
mkdir -p packages/backend/src/components/{about,portfolio,cta,testimonials}

# Create component type files
touch packages/backend/src/components/about/about-sections.ts
touch packages/backend/src/components/portfolio/portfolio-sections.ts
touch packages/backend/src/components/cta/cta-sections.ts
touch packages/backend/src/components/testimonials/testimonial-sections.ts
```

### Step 2: Create Advanced Heroes (advanced-heroes.ts)

**File:** `packages/backend/src/components/heroes/advanced-heroes.ts`

Start with this template:

```typescript
import { GsapConfig } from '@types/gsap';

interface AdvancedHeroConfig {
  html: string;
  css: string;
  js: string;
  gsapConfig: GsapConfig[];
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const advancedHeroes = {
  parallax: {
    html: `
      <section class="hero-parallax">
        <div class="hero-background" style="background-image: url({imageUrl})"></div>
        <div class="hero-content">
          <h1 class="hero-title">{title}</h1>
          <p class="hero-subtitle">{subtitle}</p>
          <button class="hero-cta">{ctaText}</button>
        </div>
      </section>
    `,
    css: `
      .hero-parallax {
        position: relative;
        height: 100vh;
        overflow: hidden;
      }
      
      .hero-background {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 120%;
        background-size: cover;
        background-position: center;
      }
      
      .hero-content {
        position: relative;
        z-index: 10;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        color: white;
        text-align: center;
        padding: 2rem;
      }
      
      .hero-title {
        font-size: clamp(2rem, 8vw, 4rem);
        margin-bottom: 1rem;
        font-weight: 700;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 4vw, 1.5rem);
        margin-bottom: 2rem;
        max-width: 600px;
      }
      
      .hero-cta {
        padding: 0.75rem 2rem;
        font-size: 1rem;
        background: white;
        color: #000;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s;
      }
      
      .hero-cta:hover {
        transform: scale(1.05);
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      }
      
      @media (max-width: 768px) {
        .hero-parallax {
          height: 70vh;
        }
        
        .hero-title {
          font-size: 2rem;
        }
      }
    `,
    js: `
      gsap.registerPlugin(ScrollTrigger);
      
      gsap.to('.hero-background', {
        yPercent: 20,
        scrollTrigger: {
          trigger: '.hero-parallax',
          start: 'top top',
          end: 'bottom center',
          scrub: 1,
          markers: false
        }
      });
      
      gsap.from('.hero-content', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: 0.2
      });
    `,
    gsapConfig: [{
      selector: '.hero-background',
      animation: 'parallax-scroll'
    }],
    responsive: {
      mobile: `@media (max-width: 480px) { ... }`,
      tablet: `@media (max-width: 768px) { ... }`,
      desktop: `@media (min-width: 1024px) { ... }`
    }
  },
  
  // Add 9 more heroes following the same pattern:
  // - gradientMesh
  // - videoBackground
  // - animatedShapes
  // - contentGrid
  // - splitScreen
  // - carousel
  // - floatingCards
  // - glassmorphism
  // - perspective3d
};

export type AdvancedHeroType = keyof typeof advancedHeroes;

export function getAdvancedHero(type: AdvancedHeroType): AdvancedHeroConfig {
  return advancedHeroes[type];
}

export function getAllAdvancedHeroes(): AdvancedHeroConfig[] {
  return Object.values(advancedHeroes);
}
```

**Checklist for Heroes:**
- [ ] Create all 10 hero variations
- [ ] Each with HTML structure
- [ ] Each with responsive CSS
- [ ] Each with GSAP animations
- [ ] Verify TypeScript compilation
- [ ] Write 50+ unit tests

### Step 3: Create Advanced Services (advanced-services.ts)

**File:** `packages/backend/src/components/services/advanced-services.ts`

Follow the same pattern as heroes with these 9 variations:
1. Pricing Table
2. Feature Comparison
3. Service Slider
4. Icon with Description
5. Numbered Steps
6. Hover Reveal
7. Split Services
8. Grid with Details
9. Timeline Services

### Step 4: Create About Sections (about-sections.ts)

**File:** `packages/backend/src/components/about/about-sections.ts`

Create 10 variations:
1. Team Grid
2. Company Timeline
3. Values Section
4. Team Story
5. Team Carousel
6. Stats Showcase
7. Awards Display
8. Culture Section
9. Mission & Vision
10. Team Bios

### Step 5: Create Other Component Groups

Repeat the same pattern for:
- **Testimonials** (8 variations)
- **CTAs** (10 variations)
- **Portfolio** (8 variations)

---

## 🔧 Week 1: Integration Service

**File:** `packages/backend/src/services/advanced-components.service.ts` (500 lines)

```typescript
import { advancedHeroes } from '@components/heroes/advanced-heroes';
import { advancedServices } from '@components/services/advanced-services';
import { aboutSections } from '@components/about/about-sections';
import { testimonialSections } from '@components/testimonials/testimonial-sections';
import { ctaSections } from '@components/cta/cta-sections';
import { portfolioSections } from '@components/portfolio/portfolio-sections';
import { industryConfig } from '@config/industry-config';
import { EnhancedTemplateService } from './enhanced-template.service';

export interface ComponentGenerationInput {
  industry: string;
  voice: string;
  componentType: 'hero' | 'service' | 'about' | 'testimonial' | 'cta' | 'portfolio';
  variant?: string;
  customization?: Record<string, any>;
}

export interface GeneratedComponent {
  id: string;
  type: string;
  variant: string;
  html: string;
  css: string;
  js: string;
  previewUrl: string;
  metadata: {
    industry: string;
    voice: string;
    colorScheme: string;
    fonts: string[];
  };
}

@Injectable()
export class AdvancedComponentService {
  constructor(
    private enhancedTemplateService: EnhancedTemplateService,
    private aiContentService: AIContentService
  ) {}

  /**
   * Generate a specific advanced component
   */
  async generateComponent(
    input: ComponentGenerationInput
  ): Promise<GeneratedComponent> {
    const { industry, voice, componentType, variant } = input;
    
    // Get component template
    let component;
    switch (componentType) {
      case 'hero':
        component = advancedHeroes[variant || 'parallax'];
        break;
      case 'service':
        component = advancedServices[variant || 'pricingTable'];
        break;
      case 'about':
        component = aboutSections[variant || 'teamGrid'];
        break;
      case 'testimonial':
        component = testimonialSections[variant || 'quoteCards'];
        break;
      case 'cta':
        component = ctaSections[variant || 'banner'];
        break;
      case 'portfolio':
        component = portfolioSections[variant || 'masonry'];
        break;
      default:
        throw new Error(`Unknown component type: ${componentType}`);
    }

    // Get industry config
    const industryData = industryConfig[industry];
    if (!industryData) {
      throw new Error(`Unknown industry: ${industry}`);
    }

    // Get color scheme for voice
    const colorScheme = this.selectColorSchemeForVoice(voice, industryData);
    
    // Apply theme to component
    const themedHTML = this.applyTheme(component.html, {
      colors: colorScheme,
      industry: industryData
    });

    const themedCSS = this.applyTheme(component.css, {
      colors: colorScheme,
      industry: industryData
    });

    // Generate AI content if needed
    const content = await this.aiContentService.generateContent({
      industry,
      voice,
      componentType,
      variant
    });

    // Combine everything
    const generatedComponent: GeneratedComponent = {
      id: this.generateId(),
      type: componentType,
      variant: variant || 'default',
      html: themedHTML.replace(/\{.*?\}/g, (match) => {
        const key = match.slice(1, -1);
        return content[key] || match;
      }),
      css: themedCSS,
      js: component.js,
      previewUrl: `/api/components/${componentType}/${variant}/preview`,
      metadata: {
        industry,
        voice,
        colorScheme: colorScheme.name,
        fonts: industryData.fonts
      }
    };

    return generatedComponent;
  }

  /**
   * Generate all components for an industry
   */
  async generateAllComponents(industry: string): Promise<GeneratedComponent[]> {
    const componentTypes = ['hero', 'service', 'about', 'testimonial', 'cta', 'portfolio'];
    const components: GeneratedComponent[] = [];

    for (const type of componentTypes) {
      const component = await this.generateComponent({
        industry,
        voice: 'professional',
        componentType: type as any,
        variant: undefined
      });
      components.push(component);
    }

    return components;
  }

  /**
   * Get all available component variants
   */
  getAllVariants(componentType: string): string[] {
    switch (componentType) {
      case 'hero':
        return Object.keys(advancedHeroes);
      case 'service':
        return Object.keys(advancedServices);
      case 'about':
        return Object.keys(aboutSections);
      case 'testimonial':
        return Object.keys(testimonialSections);
      case 'cta':
        return Object.keys(ctaSections);
      case 'portfolio':
        return Object.keys(portfolioSections);
      default:
        return [];
    }
  }

  /**
   * Cache generated components
   */
  private componentCache = new Map<string, GeneratedComponent>();

  private getCacheKey(input: ComponentGenerationInput): string {
    return `${input.industry}-${input.voice}-${input.componentType}-${input.variant || 'default'}`;
  }

  /**
   * Apply theme colors and fonts
   */
  private applyTheme(template: string, theme: any): string {
    let result = template;
    
    // Replace color variables
    result = result.replace(/\{primaryColor\}/g, theme.colors.primary);
    result = result.replace(/\{secondaryColor\}/g, theme.colors.secondary);
    result = result.replace(/\{accentColor\}/g, theme.colors.accent);
    result = result.replace(/\{textColor\}/g, theme.colors.text);
    result = result.replace(/\{backgroundColor\}/g, theme.colors.background);

    return result;
  }

  private selectColorSchemeForVoice(
    voice: string,
    industryData: any
  ): any {
    // Select appropriate color scheme based on voice
    const colorSchemes = industryData.colorSchemes || [];
    
    const voiceColorMap: Record<string, number> = {
      professional: 0,
      friendly: 1,
      bold: 2,
      luxury: 3,
      casual: 4
    };

    const index = voiceColorMap[voice] || 0;
    return colorSchemes[index] || colorSchemes[0];
  }

  private generateId(): string {
    return `comp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
```

---

## 📊 Week 2: Multi-Page Support

**File:** `packages/backend/src/services/multi-page.service.ts` (800 lines)

```typescript
export interface PageConfig {
  type: 'home' | 'services' | 'about' | 'portfolio' | 'blog' | 'contact';
  title: string;
  description: string;
  hero?: GeneratedComponent;
  sections: GeneratedComponent[];
  seo: SEOConfig;
}

@Injectable()
export class MultiPageService {
  constructor(
    private advancedComponentService: AdvancedComponentService,
    private aiContentService: AIContentService,
    private seoService: SEOService
  ) {}

  /**
   * Generate all pages for a site
   */
  async generateMultiPageSite(
    industry: string,
    businessName: string,
    voice: string
  ): Promise<Map<string, PageConfig>> {
    const pages = new Map<string, PageConfig>();

    pages.set('home', await this.generateHomePage(industry, businessName, voice));
    pages.set('services', await this.generateServicesPage(industry, businessName, voice));
    pages.set('about', await this.generateAboutPage(industry, businessName, voice));
    pages.set('portfolio', await this.generatePortfolioPage(industry, businessName, voice));
    pages.set('blog', await this.generateBlogPage(industry, businessName, voice));
    pages.set('contact', await this.generateContactPage(industry, businessName, voice));

    return pages;
  }

  /**
   * Generate homepage
   */
  private async generateHomePage(
    industry: string,
    businessName: string,
    voice: string
  ): Promise<PageConfig> {
    return {
      type: 'home',
      title: `${businessName} - Home`,
      description: `Welcome to ${businessName}`,
      hero: await this.advancedComponentService.generateComponent({
        industry,
        voice,
        componentType: 'hero'
      }),
      sections: [
        await this.advancedComponentService.generateComponent({
          industry,
          voice,
          componentType: 'service'
        }),
        await this.advancedComponentService.generateComponent({
          industry,
          voice,
          componentType: 'testimonial'
        }),
        await this.advancedComponentService.generateComponent({
          industry,
          voice,
          componentType: 'cta'
        })
      ],
      seo: this.seoService.generatePageSEO('home', {
        businessName,
        industry
      })
    };
  }

  /**
   * Generate services page
   */
  private async generateServicesPage(
    industry: string,
    businessName: string,
    voice: string
  ): Promise<PageConfig> {
    // Similar implementation
    return { /* ... */ };
  }

  /**
   * Generate about page
   */
  private async generateAboutPage(
    industry: string,
    businessName: string,
    voice: string
  ): Promise<PageConfig> {
    // Similar implementation
    return { /* ... */ };
  }

  // ... other page generators
}
```

---

## 💳 Week 3: Advanced Features & Testing

**File:** `packages/backend/src/services/customization.service.ts` (600 lines)

### Advanced Customization Features

1. **Component Customization API** (200 lines)
```typescript
export class CustomizationService {
  // Allow users to customize:
  // - Colors per component
  // - Fonts per section
  // - Spacing/padding
  // - Animation timing
  // - Toggle optional sections
  // - Reorder elements
}
```

2. **Component Library Search** (200 lines)
- Search by name, type, industry
- Filter by component type
- Filter by industry
- Favorites/bookmarks
- Component preview

3. **Advanced Preview System** (200 lines)
- Live component preview
- Mobile/tablet/desktop preview
- Animation preview
- Code view (HTML/CSS/JS)
- Copy component code

### Week 3 Frontend Integration

**Files:**
- `packages/frontend/components/ComponentCustomizer.tsx` (250 lines)
- `packages/frontend/components/ComponentLibrarySearch.tsx` (200 lines)
- `packages/frontend/components/AdvancedPreview.tsx` (200 lines)

**Checklist:**
- [ ] Create customization UI
- [ ] Implement search/filtering
- [ ] Build advanced preview
- [ ] Mobile responsive
- [ ] Unit tests (30+ cases)

### Week 3 Verification
- [ ] Customization system working
- [ ] Search fully functional
- [ ] Preview responsive
- [ ] TypeScript: 0 errors
- [ ] All code reviewed

---

## 📝 Week 4: Blog & CMS System

**File:** `packages/backend/src/services/blog/article.service.ts` (400 lines)

```typescript
@Injectable()
export class ArticleService {
  constructor(
    private prisma: PrismaService,
    private seoService: SEOService
  ) {}

  /**
   * Create article
   */
  async createArticle(
    siteId: string,
    authorId: string,
    data: CreateArticleInput
  ): Promise<Article> {
    const slug = this.generateSlug(data.title);

    return this.prisma.article.create({
      data: {
        siteId,
        authorId,
        title: data.title,
        slug,
        content: data.content,
        excerpt: data.excerpt,
        image: data.image,
        status: 'DRAFT'
      },
      include: { categories: true, tags: true }
    });
  }

  /**
   * Publish article
   */
  async publishArticle(articleId: string): Promise<Article> {
    return this.prisma.article.update({
      where: { id: articleId },
      data: {
        status: 'PUBLISHED',
        publishedAt: new Date()
      }
    });
  }

  /**
   * Search articles
   */
  async searchArticles(
    siteId: string,
    query: string,
    options?: SearchOptions
  ): Promise<Article[]> {
    return this.prisma.article.findMany({
      where: {
        siteId,
        status: 'PUBLISHED',
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { content: { contains: query, mode: 'insensitive' } },
          { excerpt: { contains: query, mode: 'insensitive' } }
        ]
      },
      skip: options?.skip || 0,
      take: options?.take || 20,
      orderBy: { publishedAt: 'desc' }
    });
  }

  /**
   * Generate article metadata
   */
  generateArticleMetadata(article: Article): ArticleMetadata {
    return {
      title: article.title,
      description: article.excerpt || article.content.substring(0, 160),
      keywords: article.tags.map(t => t.name).join(', '),
      image: article.image,
      url: `/blog/${article.slug}`,
      publishedAt: article.publishedAt || article.createdAt,
      author: article.author?.name || 'Anonymous'
    };
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
}
```

### Blog Features

1. **Article Management** (150 lines)
   - CRUD operations
   - Draft/publish workflow
   - Featured articles

2. **Category & Tag System** (150 lines)
   - Category management
   - Tag management
   - Article filtering

3. **Comments System** (100 lines)
   - Comment creation/moderation
   - Spam protection
   - Email notifications

4. **SEO & Syndication** (200 lines)
   - Meta tag generation
   - RSS feed generation
   - Sitemap generation

### Week 4 Frontend Integration
**Files:**
- `packages/frontend/components/BlogPost.tsx` (200 lines)
- `packages/frontend/components/BlogListing.tsx` (150 lines)
- `packages/frontend/components/BlogEditor.tsx` (250 lines)
- `packages/frontend/components/CommentSection.tsx` (100 lines)

**Checklist:**
- [ ] Blog post display
- [ ] Blog listing page
- [ ] Blog editor (WYSIWYG)
- [ ] Comment section
- [ ] Category/tag pages
- [ ] Search functionality
- [ ] Unit tests (35+ cases)

---

## 🧪 Week 5: Testing & Optimization (1,000 lines)

Ensure > 85% code coverage with comprehensive tests and performance optimization.

### Testing Framework

**Files:**
- `packages/backend/tests/services/*.spec.ts` (500 lines total)
- `packages/frontend/__tests__/components/*.test.tsx` (400 lines total)
- `packages/backend/tests/integration/*.spec.ts` (300 lines total)

### Test Suites

**File:** `packages/backend/src/tests/phase2.test.ts` (500+ lines)

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { AdvancedComponentService } from '@services/advanced-components.service';
import { MultiPageService } from '@services/multi-page.service';
import { CustomizationService } from '@services/customization.service';
import { ArticleService } from '@services/blog/article.service';

describe('Phase 2: Advanced Features', () => {
  let advancedComponentService: AdvancedComponentService;
  let multiPageService: MultiPageService;
  let customizationService: CustomizationService;
  let articleService: ArticleService;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AdvancedComponentService,
        MultiPageService,
        CustomizationService,
        ArticleService,
        // Mock dependencies
      ]
    }).compile();

    advancedComponentService = module.get<AdvancedComponentService>(
      AdvancedComponentService
    );
    multiPageService = module.get<MultiPageService>(MultiPageService);
    customizationService = module.get<CustomizationService>(CustomizationService);
    articleService = module.get<ArticleService>(ArticleService);
  });

  describe('Component Generation (63 components)', () => {
    it('should generate all hero variants', async () => {
      const heroes = advancedComponentService.getAllVariants('hero');
      expect(heroes.length).toBe(15);

      for (const hero of heroes) {
        const component = await advancedComponentService.generateComponent({
          industry: 'Tech',
          voice: 'professional',
          componentType: 'hero',
          variant: hero
        });

        expect(component).toBeDefined();
        expect(component.html).toBeTruthy();
        expect(component.css).toBeTruthy();
        expect(component.js).toBeTruthy();
      }
    });

    it('should generate all service variants', async () => {
      const services = advancedComponentService.getAllVariants('service');
      expect(services.length).toBe(12);
      // Similar test
    });
  });

  describe('Multi-Page Generation', () => {
    it('should generate all 6 page types', async () => {
      const pages = await multiPageService.generateMultiPageSite(
        'Tech',
        'TechCorp',
        'professional'
      );

      expect(pages.size).toBe(6);
      expect(pages.has('home')).toBe(true);
      expect(pages.has('services')).toBe(true);
      expect(pages.has('about')).toBe(true);
      expect(pages.has('portfolio')).toBe(true);
      expect(pages.has('blog')).toBe(true);
      expect(pages.has('contact')).toBe(true);
    });
  });

  describe('Advanced Customization', () => {
    it('should customize component properties', async () => {
      const customized = await customizationService.customizeComponent(
        'comp_123',
        {
          primaryColor: '#FF0000',
          fontSize: 16,
          spacing: 'normal'
        }
      );

      expect(customized.customizations.primaryColor).toBe('#FF0000');
    });

    it('should preview customizations in real-time', async () => {
      const preview = await customizationService.generatePreview(
        'comp_123',
        { primaryColor: '#FF0000' }
      );

      expect(preview.html).toBeTruthy();
      expect(preview.html).toContain('#FF0000');
    });
  });

  describe('Blog & CMS', () => {
    it('should create and publish articles', async () => {
      const article = await articleService.createArticle(
        'site_123',
        'user_123',
        {
          title: 'Test Article',
          content: 'Test content',
          excerpt: 'Test'
        }
      );

      expect(article.id).toBeDefined();
      expect(article.status).toBe('DRAFT');

      const published = await articleService.publishArticle(article.id);
      expect(published.status).toBe('PUBLISHED');
    });

    it('should search articles', async () => {
      const results = await articleService.searchArticles(
        'site_123',
        'test'
      );
      expect(results.length).toBeGreaterThan(0);
    });
  });

  describe('Performance', () => {
    it('should generate component in <100ms', async () => {
      const start = Date.now();
      await advancedComponentService.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: 'hero'
      });
      const duration = Date.now() - start;
      expect(duration).toBeLessThan(100);
    });

    it('should generate 6-page site in <30s', async () => {
      const start = Date.now();
      await multiPageService.generateMultiPageSite(
        'Tech',
        'TechCorp',
        'professional'
      );
      const duration = Date.now() - start;
      expect(duration).toBeLessThan(30000);
    });
  });
});
```

### Performance Optimization

1. **Database Optimization** (150 lines)
   - Query indexing on frequently searched fields
   - N+1 query prevention with proper includes
   - Connection pooling configuration
   - Query result caching

2. **Frontend Optimization** (150 lines)
   - Code splitting for components
   - Image optimization and lazy loading
   - Bundle analysis and tree-shaking
   - CSS-in-JS optimization

3. **Backend Optimization** (150 lines)
   - Response compression
   - Database query optimization
   - Caching strategies
   - Rate limiting

### Security Hardening

1. **Input Validation** (100 lines)
   - XSS prevention
   - SQL injection prevention
   - CSRF token validation
   - File upload validation

2. **Authentication & Authorization** (100 lines)
   - JWT token validation
   - Role-based access control
   - API key management
   - Session security

### Deployment Checklist

**Pre-Deployment:**
- [ ] All tests passing (>85% coverage)
- [ ] TypeScript compilation without errors
- [ ] ESLint without warnings
- [ ] Code review completed
- [ ] Database migrations ready and tested

**Performance:**
- [ ] Performance benchmarks met
- [ ] Bundle size < 500KB (gzipped)
- [ ] First contentful paint < 2s
- [ ] Database query times optimized

**Security:**
- [ ] Security audit completed
- [ ] OWASP top 10 vulnerabilities checked
- [ ] Dependency audit passed
- [ ] Environment variables configured

**Documentation:**
- [ ] API documentation complete
- [ ] Component library documented
- [ ] Deployment guide finalized
- [ ] Contributing guidelines updated

---

## 🎯 Daily Standup Checklist

### Each Day
- [ ] Run tests: `npm test`
- [ ] Check build: `npm run build`
- [ ] Review TypeScript errors: `0 errors required`
- [ ] Commit changes: `git add . && git commit -m "..."`

### Each Week
- [ ] Update documentation
- [ ] Performance benchmarking
- [ ] Database optimization review
- [ ] Security audit

### Weekly Milestones

**Week 1 Complete:** 63 components working
```bash
npm test -- advanced-components.test.ts
# Expected: >80% tests passing
```

**Week 2 Complete:** 6 page types generated
```bash
npm test -- multi-page.test.ts
# Expected: All page generation tests passing
```

**Week 3 Complete:** E-commerce fully functional
```bash
npm test -- ecommerce.test.ts
# Expected: Cart, orders, payment tests passing
```

**Week 4 Complete:** Blog/CMS operational
```bash
npm test -- blog.test.ts
# Expected: Article, comment, search tests passing
```

**Week 5 Complete:** All systems tested and optimized
```bash
npm test phase2.test.ts
npm run build
# Expected: 0 errors, >85% coverage
```

---

## 🚢 Pre-Production Checklist

### Code Quality
- [ ] TypeScript compilation: 0 errors
- [ ] ESLint passing: 0 errors
- [ ] Tests: >85% coverage
- [ ] No security vulnerabilities
- [ ] Code review completed

### Performance
- [ ] Component generation: <100ms
- [ ] Page generation: <2s
- [ ] Full site: <30s
- [ ] API responses: <500ms
- [ ] Bundle size: <500KB

### Documentation
- [ ] API documentation complete
- [ ] Component guide complete
- [ ] Deployment guide complete
- [ ] Architecture documented
- [ ] Examples & tutorials added

### Deployment
- [ ] Database migrations applied
- [ ] Environment variables configured
- [ ] Build artifacts generated
- [ ] Staging tested
- [ ] Production ready

---

## 📞 Troubleshooting

### Common Issues

**TypeScript Errors**
```bash
# Clear cache and rebuild
rm -rf dist node_modules/.cache
npm run build
```

**Database Issues**
```bash
# Reset database
npx prisma migrate reset
npx prisma studio
```

**Performance Problems**
```bash
# Profile application
node --prof index.ts
node --prof-process isolate-*.log > profile.txt
```

**Memory Leaks**
```bash
# Check for memory issues
node --inspect index.ts
# Open chrome://inspect
```

---

**Phase 2 Implementation Guide Complete!**  
**Ready to build the advanced website builder?** 🚀

Next steps:
1. ✅ Read this guide
2. ✅ Setup environment  
3. ✅ Create feature branch
4. ✅ Start Week 1
5. ✅ Follow daily checklist
6. ✅ Deploy to production

Good luck! 🎉
