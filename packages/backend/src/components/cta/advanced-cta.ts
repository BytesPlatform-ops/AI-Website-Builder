/**
 * Advanced CTA (Call-to-Action) Components - Phase 2 Week 1
 * 10 different CTA layouts for various industries
 */

export interface CTAComponent {
  html: string;
  css: string;
  js: string;
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const advancedCTA: Record<string, CTAComponent> = {
  /**
   * Banner - Full width gradient banner
   */
  banner: {
    html: `
      <section class="cta-banner">
        <div class="cta-banner-content">
          <h2 class="cta-banner-title">{ctaTitle}</h2>
          <p class="cta-banner-text">{ctaText}</p>
          <div class="cta-banner-buttons">
            <a href="{ctaLink}" class="cta-btn primary">{ctaPrimaryText}</a>
            <a href="{ctaSecondaryLink}" class="cta-btn secondary">{ctaSecondaryText}</a>
          </div>
        </div>
        <div class="cta-banner-decoration">
          <div class="decoration-circle"></div>
          <div class="decoration-circle"></div>
        </div>
      </section>
    `,
    css: `
      .cta-banner {
        padding: 80px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        text-align: center;
        position: relative;
        overflow: hidden;
      }

      .cta-banner-content {
        position: relative;
        z-index: 2;
        max-width: 800px;
        margin: 0 auto;
      }

      .cta-banner-title {
        font-size: 48px;
        font-weight: 700;
        margin: 0 0 20px 0;
      }

      .cta-banner-text {
        font-size: 20px;
        opacity: 0.9;
        margin: 0 0 40px 0;
        line-height: 1.6;
      }

      .cta-banner-buttons {
        display: flex;
        gap: 16px;
        justify-content: center;
      }

      .cta-btn {
        padding: 16px 32px;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.3s ease;
      }

      .cta-btn.primary {
        background: white;
        color: #667eea;
      }

      .cta-btn.primary:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      }

      .cta-btn.secondary {
        background: transparent;
        color: white;
        border: 2px solid white;
      }

      .cta-btn.secondary:hover {
        background: white;
        color: #667eea;
      }

      .cta-banner-decoration {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      .decoration-circle {
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,0.1);
      }

      .decoration-circle:nth-child(1) {
        width: 400px;
        height: 400px;
        top: -200px;
        right: -100px;
      }

      .decoration-circle:nth-child(2) {
        width: 300px;
        height: 300px;
        bottom: -150px;
        left: -100px;
      }

      @media (max-width: 768px) {
        .cta-banner-title {
          font-size: 36px;
        }

        .cta-banner-text {
          font-size: 18px;
        }

        .cta-banner-buttons {
          flex-direction: column;
          align-items: center;
        }

        .cta-btn {
          width: 100%;
          max-width: 280px;
        }
      }

      @media (max-width: 480px) {
        .cta-banner {
          padding: 60px 20px;
        }

        .cta-banner-title {
          font-size: 28px;
        }
      }
    `,
    js: `
      gsap.from('.cta-banner-content', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.cta-banner',
          start: 'top 80%'
        }
      });

      gsap.from('.decoration-circle', {
        scale: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.cta-banner',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .cta-banner-buttons { flex-direction: column; } }',
      tablet: '@media (max-width: 768px) { .cta-banner-title { font-size: 36px; } }',
      desktop: '@media (min-width: 1024px) { .cta-banner-title { font-size: 48px; } }'
    }
  },

  /**
   * Split - Two column with image
   */
  split: {
    html: `
      <section class="cta-split">
        <div class="cta-split-image">
          <img src="{ctaImage}" alt="{ctaTitle}">
        </div>
        <div class="cta-split-content">
          <span class="cta-split-label">{ctaLabel}</span>
          <h2 class="cta-split-title">{ctaTitle}</h2>
          <p class="cta-split-text">{ctaText}</p>
          <ul class="cta-split-features">
            <li>{feature1}</li>
            <li>{feature2}</li>
            <li>{feature3}</li>
          </ul>
          <a href="{ctaLink}" class="cta-split-btn">{ctaPrimaryText} →</a>
        </div>
      </section>
    `,
    css: `
      .cta-split {
        display: grid;
        grid-template-columns: 1fr 1fr;
        min-height: 500px;
      }

      .cta-split-image {
        position: relative;
        overflow: hidden;
      }

      .cta-split-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .cta-split-content {
        padding: 80px 60px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        background: #1a1a2e;
        color: white;
      }

      .cta-split-label {
        font-size: 14px;
        font-weight: 600;
        color: #667eea;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 16px;
      }

      .cta-split-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 20px 0;
      }

      .cta-split-text {
        font-size: 18px;
        opacity: 0.8;
        margin: 0 0 30px 0;
        line-height: 1.6;
      }

      .cta-split-features {
        list-style: none;
        padding: 0;
        margin: 0 0 30px 0;
      }

      .cta-split-features li {
        padding: 8px 0;
        font-size: 16px;
        opacity: 0.9;
      }

      .cta-split-features li::before {
        content: "✓";
        color: #10b981;
        margin-right: 12px;
      }

      .cta-split-btn {
        display: inline-block;
        padding: 16px 32px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        text-decoration: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        width: fit-content;
        transition: all 0.3s ease;
      }

      .cta-split-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
      }

      @media (max-width: 968px) {
        .cta-split {
          grid-template-columns: 1fr;
        }

        .cta-split-image {
          height: 300px;
        }

        .cta-split-content {
          padding: 60px 40px;
        }
      }

      @media (max-width: 480px) {
        .cta-split-content {
          padding: 40px 20px;
        }

        .cta-split-title {
          font-size: 32px;
        }

        .cta-split-image {
          height: 250px;
        }
      }
    `,
    js: `
      gsap.from('.cta-split-image img', {
        scale: 1.2,
        duration: 1.2,
        scrollTrigger: {
          trigger: '.cta-split',
          start: 'top 80%'
        }
      });

      gsap.from('.cta-split-content > *', {
        opacity: 0,
        x: 50,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.cta-split',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .cta-split { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .cta-split { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .cta-split { grid-template-columns: 1fr 1fr; } }'
    }
  },

  /**
   * Form - CTA with inline form
   */
  form: {
    html: `
      <section class="cta-form">
        <div class="cta-form-container">
          <div class="cta-form-content">
            <h2 class="cta-form-title">{ctaTitle}</h2>
            <p class="cta-form-text">{ctaText}</p>
          </div>
          <form class="cta-form-inline" action="{formAction}" method="POST">
            <input type="email" placeholder="Enter your email" required>
            <button type="submit">{ctaPrimaryText}</button>
          </form>
          <p class="cta-form-disclaimer">{formDisclaimer}</p>
        </div>
      </section>
    `,
    css: `
      .cta-form {
        padding: 80px 40px;
        background: #f8fafc;
      }

      .cta-form-container {
        max-width: 700px;
        margin: 0 auto;
        text-align: center;
      }

      .cta-form-content {
        margin-bottom: 40px;
      }

      .cta-form-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .cta-form-text {
        font-size: 18px;
        color: #64748b;
        margin: 0;
        line-height: 1.6;
      }

      .cta-form-inline {
        display: flex;
        gap: 12px;
        max-width: 500px;
        margin: 0 auto;
      }

      .cta-form-inline input {
        flex: 1;
        padding: 16px 24px;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        font-size: 16px;
        transition: border-color 0.3s ease;
      }

      .cta-form-inline input:focus {
        outline: none;
        border-color: #667eea;
      }

      .cta-form-inline button {
        padding: 16px 32px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        white-space: nowrap;
      }

      .cta-form-inline button:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
      }

      .cta-form-disclaimer {
        font-size: 14px;
        color: #94a3b8;
        margin: 16px 0 0 0;
      }

      @media (max-width: 600px) {
        .cta-form {
          padding: 60px 20px;
        }

        .cta-form-title {
          font-size: 32px;
        }

        .cta-form-inline {
          flex-direction: column;
        }

        .cta-form-inline button {
          width: 100%;
        }
      }
    `,
    js: `
      gsap.from('.cta-form-container', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.cta-form',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .cta-form-inline { flex-direction: column; } }',
      tablet: '@media (max-width: 600px) { .cta-form-inline { flex-direction: column; } }',
      desktop: '@media (min-width: 1024px) { .cta-form-inline { flex-direction: row; } }'
    }
  },

  /**
   * Newsletter - Subscribe section
   */
  newsletter: {
    html: `
      <section class="cta-newsletter">
        <div class="newsletter-container">
          <div class="newsletter-icon">📧</div>
          <h2 class="newsletter-title">{ctaTitle}</h2>
          <p class="newsletter-text">{ctaText}</p>
          <form class="newsletter-form">
            <div class="newsletter-input-group">
              <input type="text" placeholder="Your name" required>
              <input type="email" placeholder="Your email" required>
            </div>
            <button type="submit">{ctaPrimaryText}</button>
          </form>
          <div class="newsletter-features">
            <span>✓ {feature1}</span>
            <span>✓ {feature2}</span>
            <span>✓ {feature3}</span>
          </div>
        </div>
      </section>
    `,
    css: `
      .cta-newsletter {
        padding: 100px 40px;
        background: linear-gradient(180deg, #1a1a2e 0%, #2d2d44 100%);
        color: white;
      }

      .newsletter-container {
        max-width: 600px;
        margin: 0 auto;
        text-align: center;
      }

      .newsletter-icon {
        font-size: 48px;
        margin-bottom: 24px;
      }

      .newsletter-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .newsletter-text {
        font-size: 18px;
        opacity: 0.8;
        margin: 0 0 40px 0;
        line-height: 1.6;
      }

      .newsletter-form {
        margin-bottom: 30px;
      }

      .newsletter-input-group {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        margin-bottom: 12px;
      }

      .newsletter-form input {
        padding: 16px 24px;
        border: 2px solid rgba(255,255,255,0.1);
        border-radius: 8px;
        font-size: 16px;
        background: rgba(255,255,255,0.05);
        color: white;
        transition: all 0.3s ease;
      }

      .newsletter-form input::placeholder {
        color: rgba(255,255,255,0.5);
      }

      .newsletter-form input:focus {
        outline: none;
        border-color: #667eea;
        background: rgba(255,255,255,0.1);
      }

      .newsletter-form button {
        width: 100%;
        padding: 16px 32px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .newsletter-form button:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
      }

      .newsletter-features {
        display: flex;
        justify-content: center;
        gap: 30px;
        font-size: 14px;
        opacity: 0.7;
      }

      @media (max-width: 600px) {
        .cta-newsletter {
          padding: 60px 20px;
        }

        .newsletter-title {
          font-size: 32px;
        }

        .newsletter-input-group {
          grid-template-columns: 1fr;
        }

        .newsletter-features {
          flex-direction: column;
          gap: 10px;
        }
      }
    `,
    js: `
      gsap.from('.newsletter-container > *', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.cta-newsletter',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .newsletter-input-group { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 600px) { .newsletter-input-group { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .newsletter-input-group { grid-template-columns: 1fr 1fr; } }'
    }
  },

  /**
   * Contact - Contact card style
   */
  contact: {
    html: `
      <section class="cta-contact">
        <div class="contact-container">
          <div class="contact-info">
            <h2 class="contact-title">{ctaTitle}</h2>
            <p class="contact-text">{ctaText}</p>
            <div class="contact-details">
              <div class="contact-item">
                <span class="contact-icon">📍</span>
                <span>{address}</span>
              </div>
              <div class="contact-item">
                <span class="contact-icon">📧</span>
                <a href="mailto:{email}">{email}</a>
              </div>
              <div class="contact-item">
                <span class="contact-icon">📞</span>
                <a href="tel:{phone}">{phone}</a>
              </div>
            </div>
          </div>
          <div class="contact-card">
            <h3>Send us a message</h3>
            <form class="contact-form">
              <input type="text" placeholder="Your name" required>
              <input type="email" placeholder="Your email" required>
              <textarea placeholder="Your message" rows="4" required></textarea>
              <button type="submit">{ctaPrimaryText}</button>
            </form>
          </div>
        </div>
      </section>
    `,
    css: `
      .cta-contact {
        padding: 80px 40px;
        background: #ffffff;
      }

      .contact-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        max-width: 1100px;
        margin: 0 auto;
        align-items: center;
      }

      .contact-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .contact-text {
        font-size: 18px;
        color: #64748b;
        margin: 0 0 40px 0;
        line-height: 1.6;
      }

      .contact-details {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .contact-item {
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 16px;
      }

      .contact-icon {
        font-size: 24px;
      }

      .contact-item a {
        color: #1a1a2e;
        text-decoration: none;
        transition: color 0.3s ease;
      }

      .contact-item a:hover {
        color: #667eea;
      }

      .contact-card {
        background: #f8fafc;
        padding: 40px;
        border-radius: 16px;
      }

      .contact-card h3 {
        font-size: 24px;
        font-weight: 600;
        margin: 0 0 24px 0;
        color: #1a1a2e;
      }

      .contact-form {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .contact-form input,
      .contact-form textarea {
        padding: 16px 20px;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        font-size: 16px;
        transition: border-color 0.3s ease;
        resize: vertical;
      }

      .contact-form input:focus,
      .contact-form textarea:focus {
        outline: none;
        border-color: #667eea;
      }

      .contact-form button {
        padding: 16px 32px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .contact-form button:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
      }

      @media (max-width: 968px) {
        .contact-container {
          grid-template-columns: 1fr;
          gap: 40px;
        }
      }

      @media (max-width: 480px) {
        .cta-contact {
          padding: 60px 20px;
        }

        .contact-title {
          font-size: 32px;
        }

        .contact-card {
          padding: 30px 20px;
        }
      }
    `,
    js: `
      gsap.from('.contact-info', {
        opacity: 0,
        x: -50,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.cta-contact',
          start: 'top 80%'
        }
      });

      gsap.from('.contact-card', {
        opacity: 0,
        x: 50,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.cta-contact',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .contact-container { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .contact-container { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .contact-container { grid-template-columns: 1fr 1fr; } }'
    }
  },

  /**
   * Demo - Schedule demo CTA
   */
  demo: {
    html: `
      <section class="cta-demo">
        <div class="demo-container">
          <div class="demo-visual">
            <div class="demo-mockup">
              <div class="demo-header-bar">
                <span></span><span></span><span></span>
              </div>
              <div class="demo-content-preview">
                <div class="demo-line long"></div>
                <div class="demo-line short"></div>
                <div class="demo-box"></div>
              </div>
            </div>
          </div>
          <div class="demo-info">
            <span class="demo-label">{ctaLabel}</span>
            <h2 class="demo-title">{ctaTitle}</h2>
            <p class="demo-text">{ctaText}</p>
            <div class="demo-features">
              <div class="demo-feature">
                <span class="demo-feature-icon">⏱️</span>
                <span>{feature1}</span>
              </div>
              <div class="demo-feature">
                <span class="demo-feature-icon">👤</span>
                <span>{feature2}</span>
              </div>
              <div class="demo-feature">
                <span class="demo-feature-icon">🎯</span>
                <span>{feature3}</span>
              </div>
            </div>
            <a href="{ctaLink}" class="demo-btn">{ctaPrimaryText}</a>
          </div>
        </div>
      </section>
    `,
    css: `
      .cta-demo {
        padding: 80px 40px;
        background: linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%);
        color: white;
      }

      .demo-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        max-width: 1100px;
        margin: 0 auto;
        align-items: center;
      }

      .demo-visual {
        display: flex;
        justify-content: center;
      }

      .demo-mockup {
        width: 100%;
        max-width: 400px;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 30px 60px rgba(0,0,0,0.3);
      }

      .demo-header-bar {
        background: #e2e8f0;
        padding: 12px 16px;
        display: flex;
        gap: 8px;
      }

      .demo-header-bar span {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #94a3b8;
      }

      .demo-header-bar span:nth-child(1) { background: #ef4444; }
      .demo-header-bar span:nth-child(2) { background: #fbbf24; }
      .demo-header-bar span:nth-child(3) { background: #10b981; }

      .demo-content-preview {
        padding: 30px;
      }

      .demo-line {
        height: 12px;
        background: #e2e8f0;
        border-radius: 6px;
        margin-bottom: 16px;
      }

      .demo-line.long { width: 100%; }
      .demo-line.short { width: 60%; }

      .demo-box {
        width: 100%;
        height: 120px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 8px;
        margin-top: 24px;
      }

      .demo-label {
        font-size: 14px;
        font-weight: 600;
        color: #667eea;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 16px;
        display: block;
      }

      .demo-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 20px 0;
      }

      .demo-text {
        font-size: 18px;
        opacity: 0.8;
        margin: 0 0 30px 0;
        line-height: 1.6;
      }

      .demo-features {
        display: flex;
        flex-direction: column;
        gap: 16px;
        margin-bottom: 30px;
      }

      .demo-feature {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 16px;
      }

      .demo-feature-icon {
        font-size: 20px;
      }

      .demo-btn {
        display: inline-block;
        padding: 18px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        text-decoration: none;
        border-radius: 8px;
        font-size: 18px;
        font-weight: 600;
        transition: all 0.3s ease;
      }

      .demo-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
      }

      @media (max-width: 968px) {
        .demo-container {
          grid-template-columns: 1fr;
          gap: 40px;
        }

        .demo-visual {
          order: -1;
        }
      }

      @media (max-width: 480px) {
        .cta-demo {
          padding: 60px 20px;
        }

        .demo-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.demo-mockup', {
        opacity: 0,
        y: 40,
        rotation: -5,
        duration: 1,
        scrollTrigger: {
          trigger: '.cta-demo',
          start: 'top 80%'
        }
      });

      gsap.from('.demo-info > *', {
        opacity: 0,
        x: 50,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.cta-demo',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .demo-container { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .demo-container { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .demo-container { grid-template-columns: 1fr 1fr; } }'
    }
  },

  /**
   * Trial - Free trial CTA
   */
  trial: {
    html: `
      <section class="cta-trial">
        <div class="trial-container">
          <div class="trial-badge">🎁 Limited Time Offer</div>
          <h2 class="trial-title">{ctaTitle}</h2>
          <p class="trial-text">{ctaText}</p>
          <div class="trial-card">
            <div class="trial-price">
              <span class="trial-free">FREE</span>
              <span class="trial-duration">for {trialDays} days</span>
            </div>
            <ul class="trial-includes">
              <li>✓ {feature1}</li>
              <li>✓ {feature2}</li>
              <li>✓ {feature3}</li>
              <li>✓ {feature4}</li>
            </ul>
            <a href="{ctaLink}" class="trial-btn">{ctaPrimaryText}</a>
            <p class="trial-note">{trialNote}</p>
          </div>
        </div>
      </section>
    `,
    css: `
      .cta-trial {
        padding: 80px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        text-align: center;
      }

      .trial-container {
        max-width: 500px;
        margin: 0 auto;
      }

      .trial-badge {
        display: inline-block;
        background: rgba(255,255,255,0.2);
        padding: 8px 20px;
        border-radius: 20px;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 24px;
      }

      .trial-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .trial-text {
        font-size: 18px;
        opacity: 0.9;
        margin: 0 0 40px 0;
        line-height: 1.6;
      }

      .trial-card {
        background: white;
        color: #1a1a2e;
        padding: 40px;
        border-radius: 16px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.2);
      }

      .trial-price {
        margin-bottom: 24px;
      }

      .trial-free {
        font-size: 48px;
        font-weight: 700;
        color: #10b981;
        display: block;
      }

      .trial-duration {
        font-size: 18px;
        color: #64748b;
      }

      .trial-includes {
        list-style: none;
        padding: 0;
        margin: 0 0 30px 0;
        text-align: left;
      }

      .trial-includes li {
        padding: 12px 0;
        border-bottom: 1px solid #e2e8f0;
        font-size: 16px;
      }

      .trial-includes li:last-child {
        border-bottom: none;
      }

      .trial-btn {
        display: block;
        width: 100%;
        padding: 18px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        text-decoration: none;
        border-radius: 8px;
        font-size: 18px;
        font-weight: 600;
        transition: all 0.3s ease;
      }

      .trial-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
      }

      .trial-note {
        font-size: 14px;
        color: #94a3b8;
        margin: 16px 0 0 0;
      }

      @media (max-width: 480px) {
        .cta-trial {
          padding: 60px 20px;
        }

        .trial-title {
          font-size: 32px;
        }

        .trial-card {
          padding: 30px 20px;
        }
      }
    `,
    js: `
      gsap.from('.trial-container', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.cta-trial',
          start: 'top 80%'
        }
      });

      gsap.from('.trial-card', {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        delay: 0.3,
        scrollTrigger: {
          trigger: '.cta-trial',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .trial-free { font-size: 40px; } }',
      tablet: '@media (max-width: 768px) { .trial-title { font-size: 36px; } }',
      desktop: '@media (min-width: 1024px) { .trial-title { font-size: 42px; } }'
    }
  },

  /**
   * Pricing CTA - Pricing highlight
   */
  pricing: {
    html: `
      <section class="cta-pricing">
        <div class="cta-pricing-container">
          <div class="cta-pricing-content">
            <h2 class="cta-pricing-title">{ctaTitle}</h2>
            <p class="cta-pricing-text">{ctaText}</p>
            <div class="cta-pricing-value">
              <span class="cta-pricing-from">Starting at</span>
              <span class="cta-pricing-amount">{price}</span>
              <span class="cta-pricing-period">{pricePeriod}</span>
            </div>
            <a href="{ctaLink}" class="cta-pricing-btn">{ctaPrimaryText}</a>
          </div>
          <div class="cta-pricing-features">
            <div class="cta-pricing-feature">
              <span class="feature-check">✓</span>
              <span>{feature1}</span>
            </div>
            <div class="cta-pricing-feature">
              <span class="feature-check">✓</span>
              <span>{feature2}</span>
            </div>
            <div class="cta-pricing-feature">
              <span class="feature-check">✓</span>
              <span>{feature3}</span>
            </div>
            <div class="cta-pricing-feature">
              <span class="feature-check">✓</span>
              <span>{feature4}</span>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .cta-pricing {
        padding: 80px 40px;
        background: #1a1a2e;
        color: white;
      }

      .cta-pricing-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        max-width: 1100px;
        margin: 0 auto;
        align-items: center;
      }

      .cta-pricing-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 20px 0;
      }

      .cta-pricing-text {
        font-size: 18px;
        opacity: 0.8;
        margin: 0 0 30px 0;
        line-height: 1.6;
      }

      .cta-pricing-value {
        margin-bottom: 30px;
      }

      .cta-pricing-from {
        display: block;
        font-size: 14px;
        opacity: 0.7;
        margin-bottom: 8px;
      }

      .cta-pricing-amount {
        font-size: 60px;
        font-weight: 700;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .cta-pricing-period {
        font-size: 18px;
        opacity: 0.7;
      }

      .cta-pricing-btn {
        display: inline-block;
        padding: 18px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        text-decoration: none;
        border-radius: 8px;
        font-size: 18px;
        font-weight: 600;
        transition: all 0.3s ease;
      }

      .cta-pricing-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
      }

      .cta-pricing-features {
        background: rgba(255,255,255,0.05);
        padding: 40px;
        border-radius: 16px;
      }

      .cta-pricing-feature {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 16px 0;
        border-bottom: 1px solid rgba(255,255,255,0.1);
        font-size: 18px;
      }

      .cta-pricing-feature:last-child {
        border-bottom: none;
      }

      .feature-check {
        width: 28px;
        height: 28px;
        background: #10b981;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
      }

      @media (max-width: 968px) {
        .cta-pricing-container {
          grid-template-columns: 1fr;
          gap: 40px;
        }
      }

      @media (max-width: 480px) {
        .cta-pricing {
          padding: 60px 20px;
        }

        .cta-pricing-title {
          font-size: 32px;
        }

        .cta-pricing-amount {
          font-size: 48px;
        }

        .cta-pricing-features {
          padding: 30px 20px;
        }
      }
    `,
    js: `
      gsap.from('.cta-pricing-content', {
        opacity: 0,
        x: -50,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.cta-pricing',
          start: 'top 80%'
        }
      });

      gsap.from('.cta-pricing-feature', {
        opacity: 0,
        x: 30,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.cta-pricing',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .cta-pricing-container { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .cta-pricing-container { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .cta-pricing-container { grid-template-columns: 1fr 1fr; } }'
    }
  },

  /**
   * Popup Style - Modal-like CTA
   */
  popup: {
    html: `
      <section class="cta-popup-section">
        <div class="cta-popup-card">
          <button class="popup-close">×</button>
          <div class="popup-icon">🎉</div>
          <h2 class="popup-title">{ctaTitle}</h2>
          <p class="popup-text">{ctaText}</p>
          <form class="popup-form">
            <input type="email" placeholder="Enter your email" required>
            <button type="submit">{ctaPrimaryText}</button>
          </form>
          <a href="#" class="popup-skip">{ctaSecondaryText}</a>
        </div>
      </section>
    `,
    css: `
      .cta-popup-section {
        padding: 80px 40px;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .cta-popup-card {
        background: white;
        padding: 50px 40px;
        border-radius: 20px;
        box-shadow: 0 25px 60px rgba(0,0,0,0.15);
        max-width: 450px;
        text-align: center;
        position: relative;
      }

      .popup-close {
        position: absolute;
        top: 16px;
        right: 16px;
        width: 36px;
        height: 36px;
        border: none;
        background: #f1f5f9;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        color: #64748b;
        transition: all 0.3s ease;
      }

      .popup-close:hover {
        background: #e2e8f0;
        color: #1a1a2e;
      }

      .popup-icon {
        font-size: 56px;
        margin-bottom: 20px;
      }

      .popup-title {
        font-size: 32px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .popup-text {
        font-size: 16px;
        color: #64748b;
        margin: 0 0 30px 0;
        line-height: 1.6;
      }

      .popup-form {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-bottom: 20px;
      }

      .popup-form input {
        padding: 16px 20px;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        font-size: 16px;
        text-align: center;
        transition: border-color 0.3s ease;
      }

      .popup-form input:focus {
        outline: none;
        border-color: #667eea;
      }

      .popup-form button {
        padding: 16px 32px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .popup-form button:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
      }

      .popup-skip {
        font-size: 14px;
        color: #94a3b8;
        text-decoration: none;
        transition: color 0.3s ease;
      }

      .popup-skip:hover {
        color: #64748b;
      }

      @media (max-width: 480px) {
        .cta-popup-section {
          padding: 40px 20px;
        }

        .cta-popup-card {
          padding: 40px 24px;
        }

        .popup-title {
          font-size: 26px;
        }
      }
    `,
    js: `
      gsap.from('.cta-popup-card', {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.cta-popup-section',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .cta-popup-card { padding: 30px 20px; } }',
      tablet: '@media (max-width: 768px) { .popup-title { font-size: 28px; } }',
      desktop: '@media (min-width: 1024px) { .popup-title { font-size: 32px; } }'
    }
  },

  /**
   * Footer CTA - Pre-footer style
   */
  footer: {
    html: `
      <section class="cta-footer">
        <div class="cta-footer-container">
          <div class="cta-footer-left">
            <h2 class="cta-footer-title">{ctaTitle}</h2>
            <p class="cta-footer-text">{ctaText}</p>
          </div>
          <div class="cta-footer-right">
            <a href="{ctaLink}" class="cta-footer-btn primary">{ctaPrimaryText}</a>
            <a href="{ctaSecondaryLink}" class="cta-footer-btn secondary">{ctaSecondaryText}</a>
          </div>
        </div>
      </section>
    `,
    css: `
      .cta-footer {
        padding: 60px 40px;
        background: #1a1a2e;
        color: white;
        border-bottom: 1px solid rgba(255,255,255,0.1);
      }

      .cta-footer-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        max-width: 1200px;
        margin: 0 auto;
        gap: 40px;
      }

      .cta-footer-title {
        font-size: 36px;
        font-weight: 700;
        margin: 0 0 12px 0;
      }

      .cta-footer-text {
        font-size: 18px;
        opacity: 0.8;
        margin: 0;
      }

      .cta-footer-right {
        display: flex;
        gap: 16px;
        flex-shrink: 0;
      }

      .cta-footer-btn {
        padding: 16px 32px;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.3s ease;
      }

      .cta-footer-btn.primary {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }

      .cta-footer-btn.primary:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
      }

      .cta-footer-btn.secondary {
        background: transparent;
        color: white;
        border: 2px solid rgba(255,255,255,0.3);
      }

      .cta-footer-btn.secondary:hover {
        border-color: white;
        background: rgba(255,255,255,0.1);
      }

      @media (max-width: 968px) {
        .cta-footer-container {
          flex-direction: column;
          text-align: center;
        }

        .cta-footer-right {
          flex-direction: column;
          width: 100%;
          max-width: 300px;
        }
      }

      @media (max-width: 480px) {
        .cta-footer {
          padding: 50px 20px;
        }

        .cta-footer-title {
          font-size: 28px;
        }
      }
    `,
    js: `
      gsap.from('.cta-footer-container', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.cta-footer',
          start: 'top 90%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .cta-footer-container { flex-direction: column; } }',
      tablet: '@media (max-width: 968px) { .cta-footer-container { flex-direction: column; } }',
      desktop: '@media (min-width: 1024px) { .cta-footer-container { flex-direction: row; } }'
    }
  }
};

// Helper functions
export function getCTACount(): number {
  return Object.keys(advancedCTA).length;
}

export function getAllCTAVariants(): string[] {
  return Object.keys(advancedCTA);
}

export function getCTA(variant: string): CTAComponent | null {
  return advancedCTA[variant] || null;
}
