import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

import { AppError } from '@utils/error.utils';
import { logger } from '@utils/logger.utils';
import { industryAnalyzerService, IndustryAnalysis } from './industry-analyzer.service';
import { premiumTemplateService, SectionData } from './premium-template.service';
import { enhancedTemplateService, EnhancedSectionData, detectTemplateType, TemplateType } from './enhanced-template.service';
import { stockImageService, StockImage } from './stock-image.service';
import { aiWebsiteContentService, GeneratedContent } from './ai-content.service';

export interface SiteGeneratorInput {
  siteId: string;
  businessName: string;
  tagline: string;
  about: string;
  services: string[];
  contactInfo: {
    email: string;
    phone?: string;
    address?: string;
    hours?: string;
    social?: Record<string, string>;
  };
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  sectionVisibility?: {
    hero?: boolean;
    about?: boolean;
    services?: boolean;
    features?: boolean;
    testimonials?: boolean;
    faq?: boolean;
    contact?: boolean;
  };
  templateId: string;
  logoFilePath?: string;
  userImagePaths?: {
    hero?: string;
    about?: string;
    gallery?: string[];
  };
  colors?: {
    primary: string;
    secondary: string;
    accent: string;
  };
  usePremiumGeneration?: boolean;  // Flag to use new AI-powered generation
  useEnhancedTemplate?: boolean;   // Flag to use CodeGrid-style enhanced templates
  templateType?: TemplateType;     // Optional: 'portfolio' | 'business' | 'startup'
}

export interface GeneratedSite {
  siteId: string;
  folderPath: string;
  folderName: string;
  files: string[];
  timestamp: string;
}

interface Template {
  id: string;
  name: string;
  htmlTemplate: string;
  cssTemplate: string;
  jsTemplate: string;
}

class SiteGeneratorService {
  private outputBaseDir: string;
  private templates: Map<string, Template>;

  constructor() {
    this.outputBaseDir = path.join(
      process.cwd(),
      process.env.UPLOAD_DIR || 'generated-sites',
    );
    this.templates = new Map();
    this.registerTemplates();
  }

  /**
   * Register available templates
   */
  private registerTemplates(): void {
    this.templates.set('modern-business', this.createModernBusinessTemplate());
    this.templates.set('minimal-portfolio', this.createMinimalPortfolioTemplate());
    this.templates.set('startup-bold', this.createStartupBoldTemplate());
  }

  /**
   * Generate a complete website
   */
  async generateSite(input: SiteGeneratorInput): Promise<GeneratedSite> {
    const timestamp = new Date().toISOString();
    const folderName = `${input.siteId}-${Date.now()}`;
    const folderPath = path.join(this.outputBaseDir, folderName);

    logger.info('Site generation started', {
      siteId: input.siteId,
      templateId: input.templateId,
      folderName,
      usePremiumGeneration: input.usePremiumGeneration ?? true,
      useEnhancedTemplate: input.useEnhancedTemplate ?? false,
      templateType: input.templateType,
    });

    try {
      // Create directory structure
      await this.createDirectoryStructure(folderPath);

      let files: string[];

      // Priority: Enhanced > Premium > Legacy
      if (input.useEnhancedTemplate) {
        // Use new CodeGrid-style enhanced templates with GSAP animations
        files = await this.generateEnhancedSite(folderPath, input);
      } else if (input.usePremiumGeneration !== false) {
        // Use premium generation (default)
        files = await this.generatePremiumSite(folderPath, input);
      } else {
        // Fallback to legacy template-based generation
        const template = this.getTemplate(input.templateId);
        files = await this.generateFiles(folderPath, input, template);
      }

      logger.info('Site generation completed', {
        siteId: input.siteId,
        folderPath,
        fileCount: files.length,
      });

      return {
        siteId: input.siteId,
        folderPath,
        folderName,
        files,
        timestamp,
      };
    } catch (error) {
      logger.error('Site generation failed', error, { siteId: input.siteId });
      throw error;
    }
  }

  /**
   * Generate premium AI-powered website
   */
  private async generatePremiumSite(
    folderPath: string,
    input: SiteGeneratorInput
  ): Promise<string[]> {
    const files: string[] = [];

    logger.info('Starting premium site generation', {
      businessName: input.businessName,
      servicesCount: input.services.length,
    });

    // Step 1: Analyze the business to get industry profile and design tokens
    const analysis = industryAnalyzerService.analyzeBusinessDescription(
      input.businessName,
      input.about || input.tagline || '',
      input.services
    );

    logger.info('Industry analysis complete', {
      industry: analysis.profile.industry,
      subCategory: analysis.profile.subCategory,
      sectionsCount: analysis.sectionOrder.length,
    });

    // Step 2: Override with user colors if provided
    if (input.colors) {
      analysis.designTokens = industryAnalyzerService.mergeWithUserColors(
        analysis.designTokens,
        input.colors
      );
    }

    // Step 3: Generate AI content (in parallel with stock images)
    // Only fetch stock images if user didn't provide their own
    const [aiContent, heroImage, testimonialImages] = await Promise.all([
      aiWebsiteContentService.generateWebsiteContent(
        {
          businessName: input.businessName,
          tagline: input.tagline,
          about: input.about,
          services: input.services,
          industry: analysis.profile.industry,
          tone: analysis.profile.tone,
        },
        analysis
      ),
      // Skip stock hero image if user provided one
      input.userImagePaths?.hero 
        ? Promise.resolve(null) 
        : stockImageService.getHeroImage(analysis.profile.industry),
      stockImageService.getTestimonialImages(analysis.profile.industry, 3),
    ]);

    logger.info('AI content and stock images generated', {
      hasAiContent: !!aiContent,
      hasUserHeroImage: !!input.userImagePaths?.hero,
      heroImageUrl: heroImage?.url?.slice(0, 50),
      testimonialCount: testimonialImages.length,
    });

    // Prepare user image URLs (will be copied to assets folder)
    const userImageUrls: { hero?: string; about?: string; gallery?: string[] } = {};
    if (input.userImagePaths?.hero) {
      const heroExt = path.extname(input.userImagePaths.hero);
      userImageUrls.hero = `assets/images/hero${heroExt}`;
    }
    if (input.userImagePaths?.about) {
      const aboutExt = path.extname(input.userImagePaths.about);
      userImageUrls.about = `assets/images/about${aboutExt}`;
    }
    if (input.userImagePaths?.gallery) {
      userImageUrls.gallery = input.userImagePaths.gallery.map((imgPath, index) => {
        const ext = path.extname(imgPath);
        return `assets/images/gallery-${index + 1}${ext}`;
      });
    }

    // Step 4: Prepare section data with AI content and stock images
    const sectionData: SectionData = {
      businessName: input.businessName,
      tagline: input.tagline || aiContent.hero.subheadline,
      about: input.about || aiContent.about.paragraphs.join('\n\n'),
      services: input.services,
      contactInfo: {
        email: input.contactInfo.email,
        phone: input.contactInfo.phone,
        address: input.contactInfo.address,
        hours: input.contactInfo.hours,
      },
      logoUrl: input.logoFilePath ? `assets/images/logo${path.extname(input.logoFilePath)}` : undefined,
      // User-uploaded images (takes priority over stock images)
      userImages: {
        hero: userImageUrls.hero,
        about: userImageUrls.about,
        gallery: userImageUrls.gallery,
      },
      // Social links
      socialLinks: input.socialLinks,
      // Section visibility toggles
      sectionVisibility: input.sectionVisibility,
      // Enhanced with AI content
      aiContent,
      // Enhanced with stock images (used as fallback if no user images)
      stockImages: {
        hero: heroImage || undefined,
        testimonials: testimonialImages,
      },
    };

    // Step 5: Generate HTML, CSS, and JS using premium template service
    const htmlContent = premiumTemplateService.generateHTML(sectionData, analysis);
    const cssContent = premiumTemplateService.generateCSS(analysis);
    const jsContent = premiumTemplateService.generateJS(analysis);

    // Write index.html (self-contained with embedded CSS/JS)
    const htmlPath = path.join(folderPath, 'index.html');
    await fs.writeFile(htmlPath, htmlContent, 'utf-8');
    files.push('index.html');
    logger.debug('Generated premium index.html', { size: htmlContent.length });

    // Also write separate CSS file for customization
    const cssPath = path.join(folderPath, 'css', 'styles.css');
    await fs.writeFile(cssPath, cssContent, 'utf-8');
    files.push('css/styles.css');
    logger.debug('Generated premium styles.css', { size: cssContent.length });

    // Also write separate JS file
    const jsPath = path.join(folderPath, 'js', 'scripts.js');
    await fs.writeFile(jsPath, jsContent, 'utf-8');
    files.push('js/scripts.js');
    logger.debug('Generated premium scripts.js', { size: jsContent.length });

    // Copy logo if provided
    if (input.logoFilePath) {
      try {
        const logoFileName = `logo${path.extname(input.logoFilePath)}`;
        const logoDestPath = path.join(folderPath, 'assets', 'images', logoFileName);
        await fs.copyFile(input.logoFilePath, logoDestPath);
        files.push(`assets/images/${logoFileName}`);
        logger.debug('Copied logo file', { logoFileName });
        
        // Also copy logo as favicon (simple approach - works for PNG/ICO)
        const faviconPath = path.join(folderPath, 'favicon.ico');
        await fs.copyFile(input.logoFilePath, faviconPath);
        files.push('favicon.ico');
        logger.debug('Created favicon from logo');
      } catch (error) {
        logger.warn('Failed to copy logo file', { error });
      }
    }

    // Copy user-uploaded section images
    if (input.userImagePaths) {
      try {
        // Hero image
        if (input.userImagePaths.hero) {
          const heroExt = path.extname(input.userImagePaths.hero);
          const heroDestPath = path.join(folderPath, 'assets', 'images', `hero${heroExt}`);
          await fs.copyFile(input.userImagePaths.hero, heroDestPath);
          files.push(`assets/images/hero${heroExt}`);
          logger.debug('Copied user hero image');
        }

        // About image
        if (input.userImagePaths.about) {
          const aboutExt = path.extname(input.userImagePaths.about);
          const aboutDestPath = path.join(folderPath, 'assets', 'images', `about${aboutExt}`);
          await fs.copyFile(input.userImagePaths.about, aboutDestPath);
          files.push(`assets/images/about${aboutExt}`);
          logger.debug('Copied user about image');
        }

        // Gallery images
        if (input.userImagePaths.gallery) {
          for (let i = 0; i < input.userImagePaths.gallery.length; i++) {
            const galleryPath = input.userImagePaths.gallery[i];
            const galleryExt = path.extname(galleryPath);
            const galleryDestPath = path.join(folderPath, 'assets', 'images', `gallery-${i + 1}${galleryExt}`);
            await fs.copyFile(galleryPath, galleryDestPath);
            files.push(`assets/images/gallery-${i + 1}${galleryExt}`);
          }
          logger.debug('Copied user gallery images', { count: input.userImagePaths.gallery.length });
        }
      } catch (error) {
        logger.warn('Failed to copy user images', { error });
      }
    }

    // Generate SEO files
    const seoFiles = await this.generateSEOFiles(folderPath, input, analysis);
    files.push(...seoFiles);

    // Generate site metadata
    const metadataPath = path.join(folderPath, 'site-meta.json');
    const metadata = {
      businessName: input.businessName,
      industry: analysis.profile.industry,
      subCategory: analysis.profile.subCategory,
      designTokens: analysis.designTokens,
      sections: analysis.sectionOrder,
      generatedAt: new Date().toISOString(),
      version: '2.0-premium',
    };
    await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2), 'utf-8');
    files.push('site-meta.json');

    return files;
  }

  /**
   * Generate enhanced website with CodeGrid-style animations and components
   */
  private async generateEnhancedSite(
    folderPath: string,
    input: SiteGeneratorInput
  ): Promise<string[]> {
    const files: string[] = [];

    // Ensure services is always an array
    const services = input.services || [];
    
    logger.info('Starting enhanced site generation with GSAP animations', {
      businessName: input.businessName,
      servicesCount: services.length,
      templateType: input.templateType,
    });

    // Step 1: Analyze the business
    const analysis = industryAnalyzerService.analyzeBusinessDescription(
      input.businessName,
      input.about || input.tagline || '',
      services
    );

    // Detect or use provided template type
    const templateType = input.templateType || detectTemplateType(analysis);

    logger.info('Enhanced template type determined', {
      industry: analysis.profile.industry,
      templateType,
    });

    // Step 2: Override with user colors if provided
    if (input.colors) {
      analysis.designTokens = industryAnalyzerService.mergeWithUserColors(
        analysis.designTokens,
        input.colors
      );
    }

    // Step 3: Generate AI content and stock images in parallel
    const [aiContent, heroImage, testimonialImages] = await Promise.all([
      aiWebsiteContentService.generateWebsiteContent(
        {
          businessName: input.businessName,
          tagline: input.tagline,
          about: input.about,
          services: input.services,
          industry: analysis.profile.industry,
          tone: analysis.profile.tone,
        },
        analysis
      ),
      input.userImagePaths?.hero 
        ? Promise.resolve(null) 
        : stockImageService.getHeroImage(analysis.profile.industry),
      stockImageService.getTestimonialImages(analysis.profile.industry, 3),
    ]);

    // Step 4: Prepare enhanced section data
    // Use AI content for services with descriptions
    const enhancedServices = aiContent.services?.items?.length > 0
      ? aiContent.services.items.map(s => ({
          name: s.title,
          description: s.description,
          icon: s.icon,
        }))
      : services.map(s => ({ name: s }));

    // Use AI-generated tagline if user didn't provide one
    const enhancedTagline = input.tagline || aiContent.hero?.headline || input.businessName;
    
    // Use AI-generated about if user didn't provide one
    const enhancedAbout = input.about || aiContent.about?.paragraphs?.join('\n\n') || '';

    const enhancedData: EnhancedSectionData = {
      businessName: input.businessName,
      tagline: enhancedTagline,
      about: enhancedAbout,
      services: enhancedServices,
      contactInfo: {
        email: input.contactInfo.email,
        phone: input.contactInfo.phone,
        address: input.contactInfo.address,
        hours: input.contactInfo.hours,
      },
      logoUrl: input.logoFilePath ? `assets/images/logo${path.extname(input.logoFilePath)}` : undefined,
      templateType,
      socialLinks: input.socialLinks,
      aiContent,
      images: {
        hero: input.userImagePaths?.hero 
          ? `assets/images/hero${path.extname(input.userImagePaths.hero)}`
          : heroImage?.url,
        about: input.userImagePaths?.about
          ? `assets/images/about${path.extname(input.userImagePaths.about)}`
          : undefined,
      },
      colors: input.colors,
      // Generate default testimonials from AI content or use placeholders
      testimonials: aiContent.testimonials?.items?.slice(0, 3).map((t, i) => ({
        quote: t.quote,
        author: t.author,
        role: t.role,
        company: t.company,
        avatar: testimonialImages[i]?.url,
      })) || [],
      // Use AI-generated stats or defaults
      stats: aiContent.about?.stats || [
        { value: '10+', label: 'Years Experience' },
        { value: '500+', label: 'Happy Clients' },
        { value: '99%', label: 'Satisfaction Rate' },
      ],
    };

    // Step 5: Generate enhanced website
    const { html, css, js } = enhancedTemplateService.generateWebsite(enhancedData, analysis);

    // Write HTML file
    const htmlPath = path.join(folderPath, 'index.html');
    await fs.writeFile(htmlPath, html, 'utf-8');
    files.push('index.html');
    logger.debug('Generated enhanced index.html', { size: html.length });

    // Write CSS file
    const cssPath = path.join(folderPath, 'styles.css');
    await fs.writeFile(cssPath, css, 'utf-8');
    files.push('styles.css');
    logger.debug('Generated enhanced styles.css', { size: css.length });

    // Write JS file
    const jsPath = path.join(folderPath, 'script.js');
    await fs.writeFile(jsPath, js, 'utf-8');
    files.push('script.js');
    logger.debug('Generated enhanced script.js', { size: js.length });

    // Copy logo if provided
    if (input.logoFilePath) {
      try {
        const logoFileName = `logo${path.extname(input.logoFilePath)}`;
        const logoDestPath = path.join(folderPath, 'assets', 'images', logoFileName);
        await fs.copyFile(input.logoFilePath, logoDestPath);
        files.push(`assets/images/${logoFileName}`);
        
        // Create favicon
        const faviconPath = path.join(folderPath, 'favicon.ico');
        await fs.copyFile(input.logoFilePath, faviconPath);
        files.push('favicon.ico');
      } catch (error) {
        logger.warn('Failed to copy logo file', { error });
      }
    }

    // Copy user images
    if (input.userImagePaths) {
      try {
        if (input.userImagePaths.hero) {
          const heroExt = path.extname(input.userImagePaths.hero);
          const heroDestPath = path.join(folderPath, 'assets', 'images', `hero${heroExt}`);
          await fs.copyFile(input.userImagePaths.hero, heroDestPath);
          files.push(`assets/images/hero${heroExt}`);
        }
        if (input.userImagePaths.about) {
          const aboutExt = path.extname(input.userImagePaths.about);
          const aboutDestPath = path.join(folderPath, 'assets', 'images', `about${aboutExt}`);
          await fs.copyFile(input.userImagePaths.about, aboutDestPath);
          files.push(`assets/images/about${aboutExt}`);
        }
      } catch (error) {
        logger.warn('Failed to copy user images', { error });
      }
    }

    // Generate SEO files
    const seoFiles = await this.generateSEOFiles(folderPath, input, analysis);
    files.push(...seoFiles);

    // Generate site metadata
    const metadataPath = path.join(folderPath, 'site-meta.json');
    const metadata = {
      businessName: input.businessName,
      industry: analysis.profile.industry,
      subCategory: analysis.profile.subCategory,
      templateType,
      designTokens: analysis.designTokens,
      sections: ['hero', 'services', 'about', 'testimonials', 'contact'],
      generatedAt: new Date().toISOString(),
      version: '3.0-enhanced',
    };
    await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2), 'utf-8');
    files.push('site-meta.json');

    logger.info('Enhanced site generation completed', {
      templateType,
      filesCount: files.length,
    });

    return files;
  }

  /**
   * Get template by ID
   */
  private getTemplate(templateId: string): Template {
    const template = this.templates.get(templateId);
    if (!template) {
      throw new AppError(
        400,
        `Template "${templateId}" not found. Available: ${Array.from(this.templates.keys()).join(', ')}`,
      );
    }
    return template;
  }

  /**
   * Create directory structure for generated site
   */
  private async createDirectoryStructure(folderPath: string): Promise<void> {
    logger.debug('Creating directory structure', { folderPath });

    const dirs = [
      folderPath,
      path.join(folderPath, 'assets'),
      path.join(folderPath, 'assets', 'images'),
      path.join(folderPath, 'assets', 'fonts'),
      path.join(folderPath, 'css'),
      path.join(folderPath, 'js'),
    ];

    for (const dir of dirs) {
      await fs.mkdir(dir, { recursive: true });
    }
  }

  /**
   * Generate SEO files: sitemap.xml, robots.txt, and JSON-LD structured data
   */
  private async generateSEOFiles(
    folderPath: string,
    input: SiteGeneratorInput,
    analysis: IndustryAnalysis,
  ): Promise<string[]> {
    const files: string[] = [];
    const baseUrl = `https://${input.businessName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;

    // Generate sitemap.xml
    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/#about</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/#services</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/#contact</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`;

    const sitemapPath = path.join(folderPath, 'sitemap.xml');
    await fs.writeFile(sitemapPath, sitemapContent, 'utf-8');
    files.push('sitemap.xml');
    logger.debug('Generated sitemap.xml');

    // Generate robots.txt
    const robotsContent = `# robots.txt for ${input.businessName}
User-agent: *
Allow: /

# Sitemap location
Sitemap: ${baseUrl}/sitemap.xml

# Crawl-delay (optional, be polite to crawlers)
Crawl-delay: 1`;

    const robotsPath = path.join(folderPath, 'robots.txt');
    await fs.writeFile(robotsPath, robotsContent, 'utf-8');
    files.push('robots.txt');
    logger.debug('Generated robots.txt');

    // Generate JSON-LD structured data file
    const schemaType = this.getSchemaType(analysis.profile.industry);
    const jsonLdData = {
      '@context': 'https://schema.org',
      '@type': schemaType,
      name: input.businessName,
      description: input.about || input.tagline,
      url: baseUrl,
      ...(input.contactInfo.email && { email: `mailto:${input.contactInfo.email}` }),
      ...(input.contactInfo.phone && { telephone: input.contactInfo.phone }),
      ...(input.contactInfo.address && {
        address: {
          '@type': 'PostalAddress',
          streetAddress: input.contactInfo.address,
        },
      }),
      ...(input.contactInfo.hours && {
        openingHours: input.contactInfo.hours,
      }),
      ...(input.services && input.services.length > 0 && {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: input.services.map((service, index) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service,
            },
            position: index + 1,
          })),
        },
      }),
      ...(input.socialLinks && {
        sameAs: Object.values(input.socialLinks).filter(Boolean),
      }),
    };

    const jsonLdPath = path.join(folderPath, 'schema.json');
    await fs.writeFile(jsonLdPath, JSON.stringify(jsonLdData, null, 2), 'utf-8');
    files.push('schema.json');
    logger.debug('Generated schema.json (JSON-LD)');

    return files;
  }

  /**
   * Map industry to Schema.org type
   */
  private getSchemaType(industry: string): string {
    const industrySchemaMap: Record<string, string> = {
      restaurant: 'Restaurant',
      food_service: 'FoodEstablishment',
      cafe: 'CafeOrCoffeeShop',
      bakery: 'Bakery',
      healthcare: 'MedicalBusiness',
      medical: 'MedicalBusiness',
      dental: 'Dentist',
      fitness: 'HealthClub',
      gym: 'ExerciseGym',
      spa: 'DaySpa',
      salon: 'BeautySalon',
      legal: 'LegalService',
      law: 'Attorney',
      accounting: 'AccountingService',
      finance: 'FinancialService',
      real_estate: 'RealEstateAgent',
      education: 'EducationalOrganization',
      school: 'School',
      technology: 'TechArticle',
      tech: 'ProfessionalService',
      automotive: 'AutoRepair',
      retail: 'Store',
      ecommerce: 'Store',
      hotel: 'Hotel',
      lodging: 'LodgingBusiness',
      construction: 'GeneralContractor',
      plumbing: 'Plumber',
      electrical: 'Electrician',
      photography: 'Photographer',
      marketing: 'ProfessionalService',
      consulting: 'ProfessionalService',
    };

    return industrySchemaMap[industry.toLowerCase()] || 'LocalBusiness';
  }

  /**
   * Generate and write all files
   */
  private async generateFiles(
    folderPath: string,
    input: SiteGeneratorInput,
    template: Template,
  ): Promise<string[]> {
    const files: string[] = [];

    // Process CSS first so we can embed it in HTML
    const cssContent = this.populateStyles(template.cssTemplate, input);
    
    // Process JavaScript
    const jsContent = this.populateScripts(template.jsTemplate, input);
    
    // Process HTML and embed CSS + JS for self-contained preview
    let htmlContent = this.populateTemplate(template.htmlTemplate, input);
    
    // Replace external CSS link with embedded styles
    htmlContent = htmlContent.replace(
      '<link rel="stylesheet" href="css/styles.css">',
      `<style>\n${cssContent}\n</style>`
    );
    
    // Replace external JS link with embedded script
    htmlContent = htmlContent.replace(
      '<script src="js/scripts.js"></script>',
      `<script>\n${jsContent}\n</script>`
    );
    
    const htmlPath = path.join(folderPath, 'index.html');
    await fs.writeFile(htmlPath, htmlContent, 'utf-8');
    files.push('index.html');
    logger.debug('Generated index.html with embedded CSS/JS', { size: htmlContent.length });

    // Also save separate CSS file for reference/customization
    const cssPath = path.join(folderPath, 'css', 'styles.css');
    await fs.writeFile(cssPath, cssContent, 'utf-8');
    files.push('css/styles.css');
    logger.debug('Generated styles.css', { size: cssContent.length });

    // Also save separate JS file for reference
    const jsPath = path.join(folderPath, 'js', 'scripts.js');
    await fs.writeFile(jsPath, jsContent, 'utf-8');
    files.push('js/scripts.js');
    logger.debug('Generated scripts.js', { size: jsContent.length });

    // Copy logo if provided
    if (input.logoFilePath) {
      try {
        const logoFileName = `logo${path.extname(input.logoFilePath)}`;
        const logoDestPath = path.join(folderPath, 'assets', 'images', logoFileName);
        await fs.copyFile(input.logoFilePath, logoDestPath);
        files.push(`assets/images/${logoFileName}`);
        logger.debug('Copied logo file', { logoFileName });
      } catch (error) {
        logger.warn('Failed to copy logo file', { logoPath: input.logoFilePath });
        // Continue without logo rather than fail
      }
    }

    // Create config.json for reference
    const configPath = path.join(folderPath, 'config.json');
    await fs.writeFile(
      configPath,
      JSON.stringify(
        {
          siteId: input.siteId,
          businessName: input.businessName,
          templateId: input.templateId,
          colors: input.colors,
          generatedAt: new Date().toISOString(),
        },
        null,
        2,
      ),
      'utf-8',
    );
    files.push('config.json');

    return files;
  }

  /**
   * Populate HTML template with content
   */
  private populateTemplate(template: string, input: SiteGeneratorInput): string {
    // Generate service cards with icons for better visual appeal
    const serviceIcons = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
    ];

    const servicesList = input.services
      .map(
        (service, index) => `
      <div class="service-card">
        <div class="service-icon">${serviceIcons[index % serviceIcons.length]}</div>
        <h3>${this.escapeHtml(service)}</h3>
        <p>Professional ${this.escapeHtml(service.toLowerCase())} services tailored to your unique needs.</p>
      </div>
    `,
      )
      .join('');

    // Feature cards for startup-bold template (same structure, different class name)
    const featureCards = input.services
      .map(
        (service, index) => `
      <div class="feature-card">
        <div class="feature-icon">${serviceIcons[index % serviceIcons.length]}</div>
        <h3>${this.escapeHtml(service)}</h3>
        <p>Professional ${this.escapeHtml(service.toLowerCase())} services tailored to your unique needs.</p>
      </div>
    `,
      )
      .join('');

    const contactLinks = this.generateContactLinks(input.contactInfo);

    let html = template
      .replace(/\{\{businessName\}\}/g, this.escapeHtml(input.businessName))
      .replace(/\{\{tagline\}\}/g, this.escapeHtml(input.tagline))
      .replace(/\{\{about\}\}/g, this.escapeHtml(input.about))
      .replace(/\{\{services\}\}/g, servicesList)
      .replace(/\{\{servicesCardsHtml\}\}/g, featureCards)  // Fix: add this replacement for startup-bold template
      .replace(/\{\{email\}\}/g, this.escapeHtml(input.contactInfo.email))
      .replace(/\{\{phone\}\}/g, this.escapeHtml(input.contactInfo.phone || 'Contact for details'))
      .replace(/\{\{contactLinks\}\}/g, contactLinks)
      .replace(/\{\{year\}\}/g, String(new Date().getFullYear()));

    return html;
  }

  /**
   * Populate CSS with color theme
   */
  private populateStyles(template: string, input: SiteGeneratorInput): string {
    const colors = input.colors || {
      primary: '#3B82F6',
      secondary: '#10B981',
      accent: '#F59E0B',
    };

    return template
      .replace(/\{\{primaryColor\}\}/g, colors.primary)
      .replace(/\{\{secondaryColor\}\}/g, colors.secondary)
      .replace(/\{\{accentColor\}\}/g, colors.accent)
      .replace(/\{\{businessName\}\}/g, this.escapeHtml(input.businessName));
  }

  /**
   * Populate JavaScript
   */
  private populateScripts(template: string, input: SiteGeneratorInput): string {
    return template
      .replace(/\{\{businessName\}\}/g, JSON.stringify(input.businessName))
      .replace(/\{\{email\}\}/g, JSON.stringify(input.contactInfo.email));
  }

  /**
   * Generate contact links from contact info
   */
  private generateContactLinks(contactInfo: SiteGeneratorInput['contactInfo']): string {
    const links: string[] = [];

    if (contactInfo.email) {
      links.push(
        `<a href="mailto:${this.escapeHtml(contactInfo.email)}" class="contact-link">Email</a>`,
      );
    }

    if (contactInfo.social) {
      if (contactInfo.social.facebook) {
        links.push(
          `<a href="${this.escapeHtml(contactInfo.social.facebook)}" target="_blank" rel="noopener noreferrer" class="contact-link">Facebook</a>`,
        );
      }
      if (contactInfo.social.twitter) {
        links.push(
          `<a href="${this.escapeHtml(contactInfo.social.twitter)}" target="_blank" rel="noopener noreferrer" class="contact-link">Twitter</a>`,
        );
      }
      if (contactInfo.social.linkedin) {
        links.push(
          `<a href="${this.escapeHtml(contactInfo.social.linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-link">LinkedIn</a>`,
        );
      }
    }

    return links.join(' | ');
  }

  /**
   * Escape HTML special characters
   */
  private escapeHtml(text: string): string {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * Modern Business Template
   */
  private createModernBusinessTemplate(): Template {
    return {
      id: 'modern-business',
      name: 'Modern Business',
      htmlTemplate: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{businessName}}</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <header class="header">
    <nav class="navbar">
      <div class="container">
        <div class="logo">{{businessName}}</div>
        <ul class="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main>
    <section id="home" class="hero">
      <div class="container">
        <h1>{{tagline}}</h1>
        <p class="tagline">Professional services for your business needs</p>
      </div>
    </section>

    <section id="about" class="about">
      <div class="container">
        <h2>About Us</h2>
        <p>{{about}}</p>
      </div>
    </section>

    <section id="services" class="services">
      <div class="container">
        <h2>Our Services</h2>
        <div class="services-grid">
          {{services}}
        </div>
      </div>
    </section>

    <section id="contact" class="contact">
      <div class="container">
        <h2>Get In Touch</h2>
        <p>Email: <a href="mailto:{{email}}">{{email}}</a></p>
        <p>Phone: {{phone}}</p>
        <div class="social-links">
          {{contactLinks}}
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container">
      <p>&copy; {{year}} {{businessName}}. All rights reserved.</p>
    </div>
  </footer>

  <script src="js/scripts.js"></script>
</body>
</html>`,
      cssTemplate: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary: {{primaryColor}};
  --secondary: {{secondaryColor}};
  --accent: {{accentColor}};
  --dark: #1a1a1a;
  --light: #f5f5f5;
  --border: #e0e0e0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.6;
  color: var(--dark);
  background-color: #fff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.header {
  background-color: var(--primary);
  color: white;
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 24px;
  font-weight: bold;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 30px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  transition: opacity 0.3s;
}

.nav-links a:hover {
  opacity: 0.8;
}

.hero {
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
  padding: 100px 0;
  text-align: center;
}

.hero h1 {
  font-size: 48px;
  margin-bottom: 20px;
  font-weight: 700;
}

.tagline {
  font-size: 20px;
  opacity: 0.9;
}

.about {
  padding: 80px 0;
  background-color: var(--light);
}

.about h2 {
  font-size: 36px;
  margin-bottom: 30px;
  color: var(--primary);
}

.about p {
  font-size: 16px;
  line-height: 1.8;
  max-width: 600px;
}

.services {
  padding: 80px 0;
}

.services h2 {
  font-size: 36px;
  margin-bottom: 50px;
  text-align: center;
  color: var(--primary);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.service-card {
  background-color: var(--light);
  padding: 30px;
  border-radius: 8px;
  border-left: 4px solid var(--secondary);
  transition: transform 0.3s, box-shadow 0.3s;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
}

.service-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  color: white;
}

.service-card h3 {
  color: var(--primary);
  margin-bottom: 15px;
  font-size: 18px;
}

.service-card p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.contact {
  padding: 80px 0;
  background: linear-gradient(135deg, var(--secondary) 0%, var(--accent) 100%);
  color: white;
  text-align: center;
}

.contact h2 {
  font-size: 36px;
  margin-bottom: 30px;
}

.contact a {
  color: white;
  text-decoration: none;
  font-weight: 600;
}

.contact a:hover {
  text-decoration: underline;
}

.social-links {
  margin-top: 20px;
}

.contact-link {
  display: inline-block;
  margin: 0 15px;
  padding: 10px 20px;
  background-color: rgba(255,255,255,0.2);
  border-radius: 4px;
  transition: background-color 0.3s;
}

.contact-link:hover {
  background-color: rgba(255,255,255,0.3);
}

.footer {
  background-color: var(--dark);
  color: white;
  padding: 30px 0;
  text-align: center;
}

@media (max-width: 768px) {
  .nav-links {
    gap: 15px;
    font-size: 14px;
  }

  .hero h1 {
    font-size: 32px;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }
}`,
      jsTemplate: `// {{businessName}} - Website Scripts

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Add scroll effect to header
  window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    } else {
      header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    }
  });

  console.log('Welcome to {{businessName}}');
});
`,
    };
  }

  /**
   * Minimal Portfolio Template
   */
  private createMinimalPortfolioTemplate(): Template {
    return {
      id: 'minimal-portfolio',
      name: 'Minimal Portfolio',
      htmlTemplate: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{businessName}}</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <nav class="navbar">
    <h1>{{businessName}}</h1>
  </nav>

  <main>
    <section class="hero">
      <h2>{{tagline}}</h2>
      <p>{{about}}</p>
    </section>

    <section class="portfolio">
      <h3>Services</h3>
      <ul class="services-list">
        {{servicesListHtml}}
      </ul>
    </section>

    <footer class="footer">
      <p>Contact: <a href="mailto:{{email}}">{{email}}</a></p>
      <p>{{phone}}</p>
      {{contactLinks}}
    </footer>
  </main>

  <script src="js/scripts.js"></script>
</body>
</html>`,
      cssTemplate: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Georgia', serif;
  line-height: 1.8;
  color: #333;
  background-color: #fafafa;
}

.navbar {
  padding: 40px 0;
  text-align: center;
  border-bottom: 1px solid #ddd;
}

.navbar h1 {
  font-size: 28px;
  font-weight: 400;
  letter-spacing: 2px;
  color: {{primaryColor}};
}

main {
  max-width: 800px;
  margin: 0 auto;
  padding: 60px 20px;
}

.hero {
  margin-bottom: 60px;
}

.hero h2 {
  font-size: 36px;
  margin-bottom: 20px;
  color: {{primaryColor}};
  font-weight: 400;
}

.portfolio h3 {
  font-size: 24px;
  margin-bottom: 30px;
  color: {{primaryColor}};
  font-weight: 400;
}

.services-list {
  list-style: none;
  border-top: 1px solid {{secondaryColor}};
  border-bottom: 1px solid {{secondaryColor}};
}

.services-list li {
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.footer {
  margin-top: 60px;
  padding-top: 40px;
  border-top: 1px solid #ddd;
  text-align: center;
  font-size: 14px;
  color: #666;
}

.footer a {
  color: {{primaryColor}};
  text-decoration: none;
}

.footer a:hover {
  text-decoration: underline;
}`,
      jsTemplate: `document.addEventListener('DOMContentLoaded', function() {
  console.log('{{businessName}} portfolio loaded');
});`,
    };
  }

  /**
   * Startup Bold Template
   */
  private createStartupBoldTemplate(): Template {
    return {
      id: 'startup-bold',
      name: 'Startup Bold',
      htmlTemplate: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{businessName}} - Innovating Tomorrow</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <div class="navbar">
    <h1>{{businessName}}</h1>
    <nav>
      <a href="#features">Features</a>
      <a href="#contact">Contact</a>
    </nav>
  </div>

  <section class="hero">
    <h1>{{tagline}}</h1>
    <p>{{about}}</p>
    <button class="cta-button">Get Started</button>
  </section>

  <section id="features" class="features">
    <h2>What We Offer</h2>
    <div class="features-grid">
      {{servicesCardsHtml}}
    </div>
  </section>

  <section id="contact" class="contact-section">
    <h2>Ready to work together?</h2>
    <p><a href="mailto:{{email}}" class="contact-button">Contact Us</a></p>
  </section>

  <script src="js/scripts.js"></script>
</body>
</html>`,
      cssTemplate: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #0a0a0a;
  color: #fff;
  overflow-x: hidden;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  background-color: #000;
  border-bottom: 2px solid {{primaryColor}};
}

.navbar h1 {
  font-size: 28px;
  font-weight: 700;
  color: {{primaryColor}};
}

.navbar nav {
  display: flex;
  gap: 40px;
}

.navbar a {
  color: #fff;
  text-decoration: none;
  transition: color 0.3s;
}

.navbar a:hover {
  color: {{primaryColor}};
}

.hero {
  padding: 120px 40px;
  text-align: center;
  background: linear-gradient(135deg, {{primaryColor}} 0%, {{secondaryColor}} 100%);
  min-height: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hero h1 {
  font-size: 56px;
  margin-bottom: 20px;
  font-weight: 700;
}

.hero p {
  font-size: 20px;
  margin-bottom: 40px;
  opacity: 0.95;
}

.cta-button {
  padding: 15px 40px;
  font-size: 18px;
  background-color: {{accentColor}};
  color: #000;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 700;
  display: inline-block;
  transition: transform 0.2s, box-shadow 0.2s;
}

.cta-button:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 24px rgba(0,0,0,0.3);
}

.features {
  padding: 80px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.features h2 {
  font-size: 42px;
  margin-bottom: 60px;
  text-align: center;
  color: {{primaryColor}};
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
}

.feature-card {
  background-color: #1a1a1a;
  padding: 40px;
  border: 2px solid {{secondaryColor}};
  border-radius: 8px;
  transition: border-color 0.3s, transform 0.3s;
}

.feature-card:hover {
  border-color: {{primaryColor}};
  transform: translateY(-5px);
}

.feature-icon {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, {{primaryColor}}30, {{secondaryColor}}30);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: {{primaryColor}};
}

.feature-card h3 {
  color: {{accentColor}};
  margin-bottom: 15px;
  font-size: 20px;
}

.feature-card p {
  color: #aaa;
  font-size: 15px;
  line-height: 1.6;
}

.contact-section {
  background-color: #000;
  padding: 80px 40px;
  text-align: center;
  border-top: 2px solid {{primaryColor}};
}

.contact-section h2 {
  font-size: 42px;
  margin-bottom: 30px;
  color: {{primaryColor}};
}

.contact-button {
  padding: 15px 40px;
  font-size: 18px;
  background-color: {{accentColor}};
  color: #000;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 700;
  text-decoration: none;
  display: inline-block;
  transition: transform 0.2s;
}

.contact-button:hover {
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 20px;
  }

  .hero {
    padding: 60px 20px;
  }

  .hero h1 {
    font-size: 36px;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }
}`,
      jsTemplate: `document.addEventListener('DOMContentLoaded', function() {
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', function() {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  console.log('{{businessName}} - Making waves!');
});`,
    };
  }
}

export const siteGeneratorService = new SiteGeneratorService();
