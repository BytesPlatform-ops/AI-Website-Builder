/**
 * Section Regeneration Service - Phase 1b
 * Allows users to regenerate individual sections of their site
 */

import { GeneratedContent } from './ai-content.service';
import { BrandVoice, generateIndustryPrompts } from '../prompts/industry-prompts';
import OpenAI from 'openai';
import { logger } from '@utils/logger.utils';

export type SectionType = 'hero' | 'about' | 'services' | 'testimonials' | 'cta' | 'faq';

export interface SectionRegenerationInput {
  businessName: string;
  businessDescription: string;
  industry: string;
  section: SectionType;
  voice: BrandVoice;
  currentContent?: Record<string, unknown>;
  variationIndex?: number;
  tone?: string[];
}

export interface RegeneratedSection {
  section: SectionType;
  content: Record<string, unknown>;
  html: string;
  css: string;
  js: string;
  preview: string;
}

class SectionRegenerationService {
  private openai: OpenAI | null = null;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && !apiKey.includes('your-') && apiKey.length > 20) {
      this.openai = new OpenAI({ apiKey });
    }
  }

  /**
   * Regenerate a single section with new content
   */
  async regenerateSection(
    input: SectionRegenerationInput
  ): Promise<RegeneratedSection> {
    try {
      const prompts = generateIndustryPrompts({
        businessName: input.businessName,
        businessDescription: input.businessDescription,
        industry: input.industry,
        voice: input.voice,
        variantIndex: input.variationIndex || 0,
      });

      const content = this.generateSectionContent(input, prompts);
      const { html, css, js } = this.generateSectionHTML(input, content);
      const preview = this.generateSectionPreview(input, content);

      logger.info('Section regenerated successfully', {
        section: input.section,
        voice: input.voice,
        business: input.businessName,
      });

      return {
        section: input.section,
        content,
        html,
        css,
        js,
        preview,
      };
    } catch (error) {
      logger.error('Failed to regenerate section', {
        error,
        section: input.section,
      });
      throw error;
    }
  }

  /**
   * Generate content for specific section
   */
  private generateSectionContent(
    input: SectionRegenerationInput,
    prompts: ReturnType<typeof generateIndustryPrompts>
  ): Record<string, unknown> {
    switch (input.section) {
      case 'hero':
        return {
          headline: prompts.heroHeadline,
          subheadline: prompts.heroSubheading,
          ctaPrimary: prompts.heroCallToAction,
          ctaSecondary: this.getSecondaryCtaForVoice(input.voice),
        };

      case 'about':
        return {
          headline: prompts.aboutHeadline,
          paragraphs: [
            prompts.aboutDescription,
            `${input.businessName} is dedicated to excellence in ${input.industry}. Our approach combines expertise with innovation to deliver exceptional results.`,
          ],
          stats: [
            { value: '10+', label: 'Years of Experience' },
            { value: '500+', label: 'Satisfied Clients' },
            { value: '98%', label: 'Satisfaction Rate' },
          ],
        };

      case 'services':
        return {
          headline: 'Our Services',
          subheadline: prompts.servicesIntro,
          items: [
            {
              title: 'Expert Service 1',
              description: 'Professional service tailored to your needs.',
            },
            {
              title: 'Expert Service 2',
              description: 'Comprehensive solutions for your goals.',
            },
            {
              title: 'Expert Service 3',
              description: 'Innovative approaches to achieve results.',
            },
          ],
        };

      case 'testimonials':
        return {
          headline: 'What Clients Say',
          items: [
            {
              quote: `Excellent work by ${input.businessName}. Highly recommended!`,
              author: 'Jane Doe',
              role: 'CEO',
              company: 'Tech Corp',
            },
            {
              quote: `Outstanding service and attention to detail. Very professional.`,
              author: 'John Smith',
              role: 'Business Owner',
              company: 'Smith Enterprises',
            },
          ],
        };

      case 'cta':
        return {
          headline: prompts.contactHeadline,
          subheadline: prompts.contactDescription,
          buttonText: 'Get Started Today',
        };

      case 'faq':
        return {
          headline: 'Frequently Asked Questions',
          items: [
            {
              question: `Why choose ${input.businessName}?`,
              answer: `We provide expert ${input.industry} services with a commitment to your success.`,
            },
            {
              question: 'How do I get started?',
              answer: 'Contact us today for a free consultation and discover how we can help.',
            },
          ],
        };

      default:
        return {};
    }
  }

  /**
   * Generate HTML for section
   */
  private generateSectionHTML(
    input: SectionRegenerationInput,
    content: Record<string, unknown>
  ): { html: string; css: string; js: string } {
    const colors = this.getColorsForVoice(input.voice);

    switch (input.section) {
      case 'hero':
        return this.generateHeroHTML(content, colors);
      case 'about':
        return this.generateAboutHTML(content, colors);
      case 'services':
        return this.generateServicesHTML(content, colors);
      case 'testimonials':
        return this.generateTestimonialsHTML(content, colors);
      case 'cta':
        return this.generateCtaHTML(content, colors);
      case 'faq':
        return this.generateFaqHTML(content, colors);
      default:
        return { html: '', css: '', js: '' };
    }
  }

  /**
   * Generate hero section HTML
   */
  private generateHeroHTML(
    content: Record<string, unknown>,
    colors: Record<string, string>
  ): { html: string; css: string; js: string } {
    const heroContent = content as {
      headline: string;
      subheadline: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };

    const html = `
      <section class="hero">
        <div class="hero-content">
          <h1 class="hero-headline">${heroContent.headline}</h1>
          <p class="hero-subheadline">${heroContent.subheadline}</p>
          <div class="hero-ctas">
            <button class="btn btn-primary">${heroContent.ctaPrimary}</button>
            <button class="btn btn-secondary">${heroContent.ctaSecondary}</button>
          </div>
        </div>
      </section>
    `;

    const css = `
      .hero {
        background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%);
        color: white;
        padding: 80px 20px;
        text-align: center;
        min-height: 500px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .hero-content {
        max-width: 800px;
        margin: 0 auto;
      }

      .hero-headline {
        font-size: 48px;
        font-weight: 700;
        margin: 0 0 20px 0;
        line-height: 1.2;
      }

      .hero-subheadline {
        font-size: 20px;
        margin: 0 0 40px 0;
        opacity: 0.95;
        line-height: 1.6;
      }

      .hero-ctas {
        display: flex;
        gap: 15px;
        justify-content: center;
        flex-wrap: wrap;
      }

      .btn {
        padding: 12px 30px;
        font-size: 16px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
      }

      .btn-primary {
        background: ${colors.accent};
        color: white;
      }

      .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
      }

      .btn-secondary {
        background: transparent;
        color: white;
        border: 2px solid white;
      }

      .btn-secondary:hover {
        background: white;
        color: ${colors.primary};
      }

      @media (max-width: 768px) {
        .hero {
          padding: 50px 20px;
          min-height: 400px;
        }

        .hero-headline {
          font-size: 32px;
        }

        .hero-subheadline {
          font-size: 16px;
        }
      }
    `;

    const js = `
      document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
          this.style.transform = 'translateY(-3px)';
        });
        btn.addEventListener('mouseleave', function() {
          this.style.transform = 'translateY(0)';
        });
      });
    `;

    return { html, css, js };
  }

  /**
   * Generate about section HTML
   */
  private generateAboutHTML(
    content: Record<string, unknown>,
    colors: Record<string, string>
  ): { html: string; css: string; js: string } {
    const aboutContent = content as {
      headline: string;
      paragraphs: string[];
      stats: Array<{ value: string; label: string }>;
    };

    const html = `
      <section class="about">
        <div class="container">
          <h2 class="section-headline">${aboutContent.headline}</h2>
          <div class="about-content">
            ${aboutContent.paragraphs.map(p => `<p>${p}</p>`).join('')}
          </div>
          <div class="about-stats">
            ${aboutContent.stats
              .map(
                stat => `
              <div class="stat">
                <div class="stat-value">${stat.value}</div>
                <div class="stat-label">${stat.label}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;

    const css = `
      .about {
        padding: 80px 20px;
        background: #f8f9fa;
      }

      .about-content {
        max-width: 800px;
        margin: 40px auto;
        font-size: 16px;
        line-height: 1.8;
        color: #333;
      }

      .about-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 30px;
        margin-top: 50px;
        max-width: 900px;
        margin-left: auto;
        margin-right: auto;
      }

      .stat {
        text-align: center;
        padding: 20px;
        background: white;
        border-radius: 8px;
        border-left: 4px solid ${colors.accent};
      }

      .stat-value {
        font-size: 36px;
        font-weight: 700;
        color: ${colors.primary};
        margin-bottom: 10px;
      }

      .stat-label {
        font-size: 14px;
        color: #666;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .section-headline {
        font-size: 40px;
        text-align: center;
        color: ${colors.primary};
        margin: 0 0 30px 0;
      }

      .container {
        max-width: 1200px;
        margin: 0 auto;
      }

      @media (max-width: 768px) {
        .about {
          padding: 50px 20px;
        }

        .section-headline {
          font-size: 28px;
        }

        .about-stats {
          grid-template-columns: repeat(2, 1fr);
        }
      }
    `;

    const js = `
      // Add animation on scroll
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      });

      document.querySelectorAll('.stat').forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(20px)';
        stat.style.transition = 'all 0.6s ease';
        observer.observe(stat);
      });
    `;

    return { html, css, js };
  }

  /**
   * Generate services section HTML
   */
  private generateServicesHTML(
    content: Record<string, unknown>,
    colors: Record<string, string>
  ): { html: string; css: string; js: string } {
    const servicesContent = content as {
      headline: string;
      subheadline: string;
      items: Array<{ title: string; description: string }>;
    };

    const html = `
      <section class="services">
        <div class="container">
          <h2 class="section-headline">${servicesContent.headline}</h2>
          <p class="section-subheadline">${servicesContent.subheadline}</p>
          <div class="services-grid">
            ${servicesContent.items
              .map(
                item => `
              <div class="service-card">
                <div class="service-icon">✓</div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;

    const css = `
      .services {
        padding: 80px 20px;
        background: white;
      }

      .services-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 30px;
        margin-top: 50px;
      }

      .service-card {
        padding: 30px;
        border-radius: 8px;
        border: 1px solid #eee;
        transition: all 0.3s ease;
        text-align: center;
      }

      .service-card:hover {
        border-color: ${colors.accent};
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        transform: translateY(-5px);
      }

      .service-icon {
        font-size: 36px;
        color: ${colors.accent};
        margin-bottom: 15px;
        font-weight: bold;
      }

      .service-card h3 {
        font-size: 20px;
        color: ${colors.primary};
        margin: 15px 0;
      }

      .service-card p {
        color: #666;
        line-height: 1.6;
        margin: 0;
      }

      .section-headline {
        font-size: 40px;
        text-align: center;
        color: ${colors.primary};
        margin: 0;
      }

      .section-subheadline {
        text-align: center;
        color: #666;
        font-size: 18px;
        margin: 15px 0 0 0;
      }

      .container {
        max-width: 1200px;
        margin: 0 auto;
      }

      @media (max-width: 768px) {
        .services {
          padding: 50px 20px;
        }

        .section-headline {
          font-size: 28px;
        }

        .services-grid {
          grid-template-columns: 1fr;
        }
      }
    `;

    const js = `
      // Add hover effects
      document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
          this.style.borderColor = '${colors.accent}';
        });
        card.addEventListener('mouseleave', function() {
          this.style.borderColor = '#eee';
        });
      });
    `;

    return { html, css, js };
  }

  /**
   * Generate testimonials section HTML
   */
  private generateTestimonialsHTML(
    content: Record<string, unknown>,
    colors: Record<string, string>
  ): { html: string; css: string; js: string } {
    const testContent = content as {
      headline: string;
      items: Array<{ quote: string; author: string; role: string }>;
    };

    const html = `
      <section class="testimonials">
        <div class="container">
          <h2 class="section-headline">${testContent.headline}</h2>
          <div class="testimonials-grid">
            ${testContent.items
              .map(
                item => `
              <div class="testimonial-card">
                <p class="quote">"${item.quote}"</p>
                <div class="author">
                  <strong>${item.author}</strong>
                  <span>${item.role}</span>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;

    const css = `
      .testimonials {
        padding: 80px 20px;
        background: linear-gradient(135deg, ${colors.primary}10 0%, ${colors.secondary}10 100%);
      }

      .testimonials-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin-top: 50px;
      }

      .testimonial-card {
        background: white;
        padding: 30px;
        border-radius: 8px;
        border-left: 4px solid ${colors.accent};
      }

      .quote {
        font-size: 16px;
        line-height: 1.8;
        color: #333;
        margin: 0 0 20px 0;
        font-style: italic;
      }

      .author {
        display: flex;
        flex-direction: column;
      }

      .author strong {
        color: ${colors.primary};
        margin-bottom: 5px;
      }

      .author span {
        color: #999;
        font-size: 14px;
      }

      .section-headline {
        font-size: 40px;
        text-align: center;
        color: ${colors.primary};
        margin: 0;
      }

      .container {
        max-width: 1200px;
        margin: 0 auto;
      }

      @media (max-width: 768px) {
        .testimonials {
          padding: 50px 20px;
        }

        .section-headline {
          font-size: 28px;
        }

        .testimonials-grid {
          grid-template-columns: 1fr;
        }
      }
    `;

    const js = ``;

    return { html, css, js };
  }

  /**
   * Generate CTA section HTML
   */
  private generateCtaHTML(
    content: Record<string, unknown>,
    colors: Record<string, string>
  ): { html: string; css: string; js: string } {
    const ctaContent = content as {
      headline: string;
      subheadline: string;
      buttonText: string;
    };

    const html = `
      <section class="cta">
        <div class="cta-content">
          <h2>${ctaContent.headline}</h2>
          <p>${ctaContent.subheadline}</p>
          <button class="cta-button">${ctaContent.buttonText}</button>
        </div>
      </section>
    `;

    const css = `
      .cta {
        background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%);
        color: white;
        padding: 80px 20px;
        text-align: center;
      }

      .cta-content {
        max-width: 700px;
        margin: 0 auto;
      }

      .cta-content h2 {
        font-size: 40px;
        margin: 0 0 20px 0;
      }

      .cta-content p {
        font-size: 18px;
        margin: 0 0 30px 0;
        opacity: 0.95;
      }

      .cta-button {
        padding: 15px 40px;
        font-size: 16px;
        background: ${colors.accent};
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
      }

      .cta-button:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
      }

      @media (max-width: 768px) {
        .cta {
          padding: 50px 20px;
        }

        .cta-content h2 {
          font-size: 28px;
        }

        .cta-content p {
          font-size: 16px;
        }
      }
    `;

    const js = ``;

    return { html, css, js };
  }

  /**
   * Generate FAQ section HTML
   */
  private generateFaqHTML(
    content: Record<string, unknown>,
    colors: Record<string, string>
  ): { html: string; css: string; js: string } {
    const faqContent = content as {
      headline: string;
      items: Array<{ question: string; answer: string }>;
    };

    const html = `
      <section class="faq">
        <div class="container">
          <h2 class="section-headline">${faqContent.headline}</h2>
          <div class="faq-items">
            ${faqContent.items
              .map(
                (item, i) => `
              <div class="faq-item">
                <button class="faq-question" data-index="${i}">
                  <span>${item.question}</span>
                  <span class="icon">+</span>
                </button>
                <div class="faq-answer">
                  <p>${item.answer}</p>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;

    const css = `
      .faq {
        padding: 80px 20px;
        background: #f8f9fa;
      }

      .faq-items {
        max-width: 800px;
        margin: 50px auto 0;
      }

      .faq-item {
        margin-bottom: 20px;
        border-radius: 8px;
        overflow: hidden;
        border: 1px solid #ddd;
      }

      .faq-question {
        width: 100%;
        padding: 20px;
        background: white;
        border: none;
        cursor: pointer;
        font-size: 16px;
        font-weight: 600;
        color: ${colors.primary};
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: all 0.3s ease;
      }

      .faq-question:hover {
        background: #f8f9fa;
      }

      .faq-question.active {
        background: ${colors.accent}15;
        color: ${colors.accent};
      }

      .icon {
        font-size: 20px;
        transition: transform 0.3s ease;
      }

      .faq-question.active .icon {
        transform: rotate(45deg);
      }

      .faq-answer {
        max-height: 0;
        overflow: hidden;
        background: #f8f9fa;
        transition: max-height 0.3s ease;
      }

      .faq-answer.open {
        max-height: 500px;
      }

      .faq-answer p {
        padding: 20px;
        margin: 0;
        line-height: 1.8;
        color: #666;
      }

      .section-headline {
        font-size: 40px;
        text-align: center;
        color: ${colors.primary};
        margin: 0;
      }

      .container {
        max-width: 1200px;
        margin: 0 auto;
      }

      @media (max-width: 768px) {
        .faq {
          padding: 50px 20px;
        }

        .section-headline {
          font-size: 28px;
        }
      }
    `;

    const js = `
      document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', function() {
          const answer = this.nextElementSibling;
          const isOpen = answer.classList.contains('open');

          // Close all others
          document.querySelectorAll('.faq-answer').forEach(a => {
            a.classList.remove('open');
          });
          document.querySelectorAll('.faq-question').forEach(b => {
            b.classList.remove('active');
          });

          // Toggle current
          if (!isOpen) {
            answer.classList.add('open');
            this.classList.add('active');
          }
        });
      });
    `;

    return { html, css, js };
  }

  /**
   * Generate preview of section
   */
  private generateSectionPreview(
    input: SectionRegenerationInput,
    content: Record<string, unknown>
  ): string {
    return `Preview of ${input.section} section with ${input.voice} voice`;
  }

  /**
   * Get colors for voice
   */
  private getColorsForVoice(voice: BrandVoice): Record<string, string> {
    const colorSchemes: Record<BrandVoice, Record<string, string>> = {
      professional: {
        primary: '#1e293b',
        secondary: '#0f172a',
        accent: '#0ea5e9',
      },
      friendly: {
        primary: '#2563eb',
        secondary: '#3b82f6',
        accent: '#10b981',
      },
      bold: {
        primary: '#dc2626',
        secondary: '#b91c1c',
        accent: '#f97316',
      },
      luxury: {
        primary: '#4c1d95',
        secondary: '#6b21a8',
        accent: '#d4af37',
      },
      casual: {
        primary: '#7c3aed',
        secondary: '#a78bfa',
        accent: '#ec4899',
      },
    };

    return colorSchemes[voice];
  }

  /**
   * Get secondary CTA for voice
   */
  private getSecondaryCtaForVoice(voice: BrandVoice): string {
    const ctas: Record<BrandVoice, string> = {
      professional: 'Learn More',
      friendly: 'Tell Me More',
      bold: 'See The Difference',
      luxury: 'Explore',
      casual: 'Check It Out',
    };

    return ctas[voice];
  }
}

export const sectionRegenerationService = new SectionRegenerationService();
