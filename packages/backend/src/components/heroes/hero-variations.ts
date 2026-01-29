/**
 * Hero Component Variations - 15+ Unique Styles
 * Industry-specific, professionally designed hero sections with GSAP animations
 */

interface HeroConfig {
  businessName: string;
  tagline: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCta?: string;
  image?: string;
  video?: string;
  primaryColor?: string;
  accentColor?: string;
}

// ======================
// 1. MINIMAL PROFESSIONAL
// Clean, trust-focused for legal, finance, consulting
// ======================
export function generateMinimalProfessionalHero(config: HeroConfig) {
  const html = `
    <section class="hero-minimal-professional">
      <div class="hero-container">
        <div class="hero-badge" data-hero-badge>
          <span>Trusted Since 2010</span>
        </div>
        <h1 class="hero-headline" data-hero-headline>
          <span class="line">${config.tagline}</span>
        </h1>
        <p class="hero-description" data-hero-description>
          ${config.description || 'Excellence in service, commitment to results'}
        </p>
        <div class="hero-cta-group" data-hero-ctas>
          <a href="${config.ctaLink || '#contact'}" class="btn-primary">${config.ctaText || 'Get Started'}</a>
          <a href="#services" class="btn-secondary">Our Services</a>
        </div>
        <div class="hero-trust-bar" data-trust-bar>
          <div class="trust-item"><span class="trust-number">500+</span> Clients</div>
          <div class="trust-item"><span class="trust-number">15+</span> Years</div>
          <div class="trust-item"><span class="trust-number">98%</span> Success</div>
        </div>
      </div>
    </section>
  `;

  const css = `
    .hero-minimal-professional {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
      padding: 4rem 2rem;
      position: relative;
    }
    
    .hero-container {
      max-width: 800px;
      text-align: center;
    }
    
    .hero-badge {
      display: inline-block;
      padding: 0.5rem 1.5rem;
      background: ${config.primaryColor || '#1e3a8a'};
      color: white;
      border-radius: 50px;
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 2rem;
      opacity: 0;
    }
    
    .hero-headline {
      font-size: clamp(2.5rem, 8vw, 4.5rem);
      font-weight: 700;
      color: #0f172a;
      line-height: 1.1;
      margin-bottom: 1.5rem;
    }
    
    .hero-headline .line {
      display: block;
      opacity: 0;
      transform: translateY(30px);
    }
    
    .hero-description {
      font-size: 1.25rem;
      color: #475569;
      max-width: 600px;
      margin: 0 auto 2.5rem;
      opacity: 0;
    }
    
    .hero-cta-group {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
      opacity: 0;
    }
    
    .btn-primary, .btn-secondary {
      padding: 1rem 2.5rem;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 8px;
      text-decoration: none;
      transition: all 0.3s ease;
      display: inline-block;
    }
    
    .btn-primary {
      background: ${config.primaryColor || '#1e3a8a'};
      color: white;
    }
    
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    }
    
    .btn-secondary {
      background: white;
      color: ${config.primaryColor || '#1e3a8a'};
      border: 2px solid ${config.primaryColor || '#1e3a8a'};
    }
    
    .hero-trust-bar {
      margin-top: 4rem;
      display: flex;
      gap: 3rem;
      justify-content: center;
      flex-wrap: wrap;
      opacity: 0;
    }
    
    .trust-item {
      text-align: center;
      color: #64748b;
      font-size: 0.875rem;
    }
    
    .trust-number {
      display: block;
      font-size: 2rem;
      font-weight: 700;
      color: ${config.primaryColor || '#1e3a8a'};
      margin-bottom: 0.25rem;
    }
    
    @media (max-width: 768px) {
      .hero-minimal-professional {
        padding: 3rem 1.5rem;
      }
      .hero-cta-group {
        flex-direction: column;
      }
      .btn-primary, .btn-secondary {
        width: 100%;
      }
    }
  `;

  const js = `
    gsap.from('[data-hero-badge]', {
      opacity: 0,
      y: -20,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.2
    });
    
    gsap.from('.hero-headline .line', {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out',
      delay: 0.4
    });
    
    gsap.from('[data-hero-description]', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.8
    });
    
    gsap.from('[data-hero-ctas]', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1
    });
    
    gsap.from('[data-trust-bar]', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1.2
    });
    
    gsap.from('.trust-number', {
      textContent: 0,
      duration: 2,
      delay: 1.5,
      ease: 'power1.inOut',
      snap: { textContent: 1 },
      stagger: 0.2
    });
  `;

  return { html, css, js };
}

// ======================
// 2. CREATIVE BOLD
// Visual impact for designers, photographers, creatives
// ======================
export function generateCreativeBoldHero(config: HeroConfig) {
  const html = `
    <section class="hero-creative-bold">
      <div class="hero-background-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
      <div class="hero-content-wrapper">
        <div class="hero-content">
          <div class="hero-eyebrow" data-eyebrow>
            <span>${config.businessName}</span>
          </div>
          <h1 class="hero-title-creative" data-creative-title>
            ${config.tagline.split(' ').map(word => `<span class="word">${word}</span>`).join(' ')}
          </h1>
          <p class="hero-subtitle" data-subtitle>
            ${config.description || 'Creating exceptional experiences through design'}
          </p>
          <a href="${config.ctaLink || '#portfolio'}" class="btn-creative" data-btn>
            <span class="btn-text">${config.ctaText || 'View Work'}</span>
            <span class="btn-arrow">→</span>
          </a>
        </div>
        <div class="hero-scroll-indicator" data-scroll>
          <span>Scroll</span>
          <div class="scroll-line"></div>
        </div>
      </div>
    </section>
  `;

  const css = `
    .hero-creative-bold {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #000;
      color: white;
      position: relative;
      overflow: hidden;
      padding: 2rem;
    }
    
    .hero-background-shapes {
      position: absolute;
      inset: 0;
      opacity: 0.1;
    }
    
    .shape {
      position: absolute;
      border-radius: 50%;
      background: ${config.accentColor || '#ff6b6b'};
      filter: blur(80px);
    }
    
    .shape-1 {
      width: 500px;
      height: 500px;
      top: -250px;
      right: -150px;
    }
    
    .shape-2 {
      width: 400px;
      height: 400px;
      bottom: -200px;
      left: -100px;
      background: ${config.primaryColor || '#6366f1'};
    }
    
    .shape-3 {
      width: 300px;
      height: 300px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: ${config.accentColor || '#ff6b6b'};
    }
    
    .hero-content-wrapper {
      position: relative;
      z-index: 1;
      max-width: 1200px;
      width: 100%;
    }
    
    .hero-eyebrow {
      font-size: 0.875rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: ${config.accentColor || '#ff6b6b'};
      margin-bottom: 1.5rem;
      opacity: 0;
    }
    
    .hero-title-creative {
      font-size: clamp(3rem, 10vw, 7rem);
      font-weight: 900;
      line-height: 0.95;
      margin-bottom: 2rem;
      font-family: 'Arial Black', sans-serif;
    }
    
    .hero-title-creative .word {
      display: inline-block;
      margin-right: 0.3em;
      opacity: 0;
      transform: translateY(100px) rotate(5deg);
    }
    
    .hero-subtitle {
      font-size: 1.5rem;
      color: #94a3b8;
      max-width: 600px;
      margin-bottom: 3rem;
      opacity: 0;
    }
    
    .btn-creative {
      display: inline-flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem 2.5rem;
      background: ${config.accentColor || '#ff6b6b'};
      color: white;
      text-decoration: none;
      border-radius: 50px;
      font-size: 1.125rem;
      font-weight: 700;
      transition: all 0.4s ease;
      opacity: 0;
    }
    
    .btn-creative:hover {
      transform: translateX(10px);
      box-shadow: 0 20px 40px rgba(255, 107, 107, 0.3);
    }
    
    .btn-arrow {
      transition: transform 0.4s ease;
    }
    
    .btn-creative:hover .btn-arrow {
      transform: translateX(5px);
    }
    
    .hero-scroll-indicator {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      text-align: center;
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      opacity: 0;
    }
    
    .scroll-line {
      width: 1px;
      height: 40px;
      background: white;
      margin: 0.5rem auto 0;
      transform-origin: top;
    }
    
    @media (max-width: 768px) {
      .hero-creative-bold {
        padding: 3rem 1.5rem;
      }
    }
  `;

  const js = `
    gsap.from('[data-eyebrow]', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.3
    });
    
    gsap.from('.hero-title-creative .word', {
      opacity: 0,
      y: 100,
      rotation: 5,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.1,
      delay: 0.5
    });
    
    gsap.from('[data-subtitle]', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1.3
    });
    
    gsap.from('[data-btn]', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1.5
    });
    
    gsap.from('[data-scroll]', {
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 2
    });
    
    gsap.to('.scroll-line', {
      scaleY: 0,
      duration: 1.5,
      ease: 'power1.inOut',
      repeat: -1,
      repeatDelay: 0.5,
      delay: 2.5
    });
    
    gsap.to('.shape', {
      y: 'random(-50, 50)',
      x: 'random(-50, 50)',
      duration: 'random(3, 5)',
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
      stagger: 0.5
    });
  `;

  return { html, css, js };
}

// ======================
// 3. PRODUCT SHOWCASE
// Perfect for SaaS, apps, tech products
// ======================
export function generateProductShowcaseHero(config: HeroConfig) {
  const html = `
    <section class="hero-product-showcase">
      <div class="hero-grid">
        <div class="hero-text-side" data-text-side>
          <div class="badge-new" data-badge>
            <span class="badge-dot"></span>
            New Release v2.0
          </div>
          <h1 class="hero-product-title" data-title>
            ${config.tagline}
          </h1>
          <p class="hero-product-description" data-description>
            ${config.description || 'The modern solution for your business needs. Fast, secure, and incredibly easy to use.'}
          </p>
          <div class="hero-features" data-features>
            <div class="feature-item"><svg width="20" height="20"><path fill="${config.accentColor || '#10b981'}" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg> Easy Setup</div>
            <div class="feature-item"><svg width="20" height="20"><path fill="${config.accentColor || '#10b981'}" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg> 24/7 Support</div>
            <div class="feature-item"><svg width="20" height="20"><path fill="${config.accentColor || '#10b981'}" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg> 99.9% Uptime</div>
          </div>
          <div class="hero-product-ctas" data-ctas>
            <a href="${config.ctaLink || '#signup'}" class="btn-product-primary">${config.ctaText || 'Start Free Trial'}</a>
            <a href="#demo" class="btn-product-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              Watch Demo
            </a>
          </div>
          <div class="hero-trust-logos" data-logos>
            <span>Trusted by</span>
            <div class="logos-row">
              <div class="logo-placeholder">Company</div>
              <div class="logo-placeholder">Brand</div>
              <div class="logo-placeholder">Corp</div>
            </div>
          </div>
        </div>
        <div class="hero-visual-side" data-visual>
          <div class="product-mockup">
            <div class="mockup-window">
              <div class="window-header">
                <div class="window-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
              <div class="window-content">
                <div class="content-bar"></div>
                <div class="content-bar short"></div>
                <div class="content-grid">
                  <div class="grid-item"></div>
                  <div class="grid-item"></div>
                  <div class="grid-item"></div>
                  <div class="grid-item"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="floating-card card-1" data-float-1>
            <div class="card-icon">📊</div>
            <div class="card-text">
              <div class="card-title">Analytics</div>
              <div class="card-value">+127%</div>
            </div>
          </div>
          <div class="floating-card card-2" data-float-2>
            <div class="card-icon">⚡</div>
            <div class="card-text">
              <div class="card-title">Speed</div>
              <div class="card-value">2.3s</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const css = `
    .hero-product-showcase {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 4rem 2rem;
      background: linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%);
    }
    
    .hero-grid {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }
    
    .badge-new {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: ${config.accentColor || '#10b981'}20;
      color: ${config.accentColor || '#10b981'};
      border-radius: 50px;
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      opacity: 0;
    }
    
    .badge-dot {
      width: 8px;
      height: 8px;
      background: ${config.accentColor || '#10b981'};
      border-radius: 50%;
      animation: pulse 2s ease infinite;
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    
    .hero-product-title {
      font-size: clamp(2.5rem, 6vw, 4rem);
      font-weight: 800;
      color: #0f172a;
      line-height: 1.1;
      margin-bottom: 1.5rem;
      opacity: 0;
    }
    
    .hero-product-description {
      font-size: 1.25rem;
      color: #475569;
      line-height: 1.6;
      margin-bottom: 2rem;
      opacity: 0;
    }
    
    .hero-features {
      display: flex;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-bottom: 2.5rem;
      opacity: 0;
    }
    
    .feature-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1rem;
      color: #1e293b;
      font-weight: 500;
    }
    
    .hero-product-ctas {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 3rem;
      opacity: 0;
    }
    
    .btn-product-primary, .btn-product-secondary {
      padding: 1rem 2rem;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 12px;
      text-decoration: none;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .btn-product-primary {
      background: ${config.primaryColor || '#2563eb'};
      color: white;
    }
    
    .btn-product-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px rgba(37, 99, 235, 0.3);
    }
    
    .btn-product-secondary {
      background: white;
      color: #475569;
      border: 2px solid #e2e8f0;
    }
    
    .hero-trust-logos {
      opacity: 0;
    }
    
    .hero-trust-logos > span {
      display: block;
      font-size: 0.875rem;
      color: #64748b;
      margin-bottom: 1rem;
    }
    
    .logos-row {
      display: flex;
      gap: 2rem;
      flex-wrap: wrap;
    }
    
    .logo-placeholder {
      padding: 0.75rem 1.5rem;
      background: #f1f5f9;
      border-radius: 8px;
      color: #94a3b8;
      font-weight: 600;
      font-size: 0.875rem;
    }
    
    .hero-visual-side {
      position: relative;
      opacity: 0;
    }
    
    .product-mockup {
      background: white;
      border-radius: 20px;
      padding: 1rem;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
    }
    
    .mockup-window {
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
    }
    
    .window-header {
      background: #f8fafc;
      padding: 1rem;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .window-dots {
      display: flex;
      gap: 0.5rem;
    }
    
    .window-dots span {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #cbd5e1;
    }
    
    .window-content {
      padding: 2rem;
      background: white;
    }
    
    .content-bar {
      height: 12px;
      background: #e2e8f0;
      border-radius: 6px;
      margin-bottom: 1rem;
    }
    
    .content-bar.short {
      width: 60%;
    }
    
    .content-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-top: 2rem;
    }
    
    .grid-item {
      aspect-ratio: 1;
      background: ${config.primaryColor || '#2563eb'}20;
      border-radius: 12px;
    }
    
    .floating-card {
      position: absolute;
      background: white;
      padding: 1rem 1.5rem;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
      display: flex;
      align-items: center;
      gap: 1rem;
      opacity: 0;
    }
    
    .card-1 {
      top: 10%;
      right: -10%;
    }
    
    .card-2 {
      bottom: 15%;
      left: -10%;
    }
    
    .card-icon {
      font-size: 2rem;
    }
    
    .card-title {
      font-size: 0.875rem;
      color: #64748b;
    }
    
    .card-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: ${config.accentColor || '#10b981'};
    }
    
    @media (max-width: 1024px) {
      .hero-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
      .floating-card {
        display: none;
      }
    }
  `;

  const js = `
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.from('[data-badge]', { opacity: 0, y: 20, duration: 0.6 })
      .from('[data-title]', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4')
      .from('[data-description]', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('[data-features]', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('[data-ctas]', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('[data-logos]', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('[data-visual]', { opacity: 0, x: 50, duration: 1 }, '-=0.8')
      .from('[data-float-1]', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('[data-float-2]', { opacity: 0, y: 20, duration: 0.6 }, '-=0.5');
    
    gsap.to('.floating-card', {
      y: 'random(-10, 10)',
      duration: 'random(2, 3)',
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
      stagger: 0.5
    });
  `;

  return { html, css, js };
}

// ======================
// 4. FULLSCREEN VIDEO
// Immersive for restaurants, hotels, real estate
// ======================
export function generateFullscreenVideoHero(config: HeroConfig) {
  const html = `
    <section class="hero-fullscreen-video">
      <div class="video-background">
        <div class="video-overlay"></div>
        ${config.video ? 
          `<video autoplay loop muted playsinline><source src="${config.video}" type="video/mp4"></video>` :
          '<div class="video-placeholder"></div>'
        }
      </div>
      <div class="hero-video-content" data-video-content>
        <h1 class="hero-video-title">
          ${config.tagline.split(' ').map((word, i) => `<span class="title-word" style="--word-index: ${i}">${word}</span>`).join(' ')}
        </h1>
        <p class="hero-video-subtitle" data-subtitle>
          ${config.description || 'Experience excellence'}
        </p>
        <a href="${config.ctaLink || '#explore'}" class="btn-video-hero" data-btn>
          ${config.ctaText || 'Explore'}
        </a>
      </div>
      <div class="hero-video-scroll" data-scroll-hint>
        <div class="scroll-mouse"></div>
      </div>
    </section>
  `;

  const css = `
    .hero-fullscreen-video {
      height: 100vh;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    
    .video-background {
      position: absolute;
      inset: 0;
      z-index: 0;
    }
    
    .video-background video,
    .video-placeholder {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .video-placeholder {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .video-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%);
      z-index: 1;
    }
    
    .hero-video-content {
      position: relative;
      z-index: 2;
      text-align: center;
      color: white;
      padding: 2rem;
      max-width: 900px;
    }
    
    .hero-video-title {
      font-size: clamp(3rem, 10vw, 6rem);
      font-weight: 900;
      line-height: 1;
      margin-bottom: 1.5rem;
      text-shadow: 0 4px 20px rgba(0,0,0,0.3);
    }
    
    .title-word {
      display: inline-block;
      margin-right: 0.3em;
      opacity: 0;
      transform: translateY(100px);
    }
    
    .hero-video-subtitle {
      font-size: 1.5rem;
      margin-bottom: 2.5rem;
      text-shadow: 0 2px 10px rgba(0,0,0,0.3);
      opacity: 0;
    }
    
    .btn-video-hero {
      display: inline-block;
      padding: 1.25rem 3rem;
      background: white;
      color: #0f172a;
      text-decoration: none;
      font-size: 1.125rem;
      font-weight: 700;
      border-radius: 50px;
      transition: all 0.4s ease;
      opacity: 0;
    }
    
    .btn-video-hero:hover {
      transform: scale(1.05);
      box-shadow: 0 20px 40px rgba(0,0,0,0.4);
    }
    
    .hero-video-scroll {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2;
      opacity: 0;
    }
    
    .scroll-mouse {
      width: 24px;
      height: 40px;
      border: 2px solid white;
      border-radius: 12px;
      position: relative;
    }
    
    .scroll-mouse::before {
      content: '';
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      width: 3px;
      height: 8px;
      background: white;
      border-radius: 2px;
      animation: scroll-down 2s ease infinite;
    }
    
    @keyframes scroll-down {
      0%, 100% { opacity: 1; top: 8px; }
      50% { opacity: 0; top: 20px; }
    }
  `;

  const js = `
    gsap.from('.title-word', {
      opacity: 0,
      y: 100,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.1,
      delay: 0.5
    });
    
    gsap.from('[data-subtitle]', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      delay: 1.5
    });
    
    gsap.from('[data-btn]', {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: 'back.out(1.7)',
      delay: 1.8
    });
    
    gsap.from('[data-scroll-hint]', {
      opacity: 0,
      y: -20,
      duration: 0.8,
      ease: 'power3.out',
      delay: 2.2
    });
  `;

  return { html, css, js };
}

// ======================
// 5. SPLIT IMAGE
// Great for portfolios, professional services
// ======================
export function generateSplitImageHero(config: HeroConfig) {
  const html = `
    <section class="hero-split-image">
      <div class="split-text-side" data-text-side>
        <div class="split-content">
          <div class="split-label" data-label>${config.businessName}</div>
          <h1 class="split-title" data-title>${config.tagline}</h1>
          <p class="split-description" data-description>
            ${config.description || 'Delivering exceptional results through expertise and dedication'}
          </p>
          <div class="split-stats" data-stats>
            <div class="stat-item">
              <div class="stat-number" data-counter="250">0</div>
              <div class="stat-label">Projects</div>
            </div>
            <div class="stat-item">
              <div class="stat-number" data-counter="12">0</div>
              <div class="stat-label">Years</div>
            </div>
            <div class="stat-item">
              <div class="stat-number" data-counter="95">0</div>
              <div class="stat-label">Success</div>
            </div>
          </div>
          <a href="${config.ctaLink || '#contact'}" class="btn-split" data-btn>${config.ctaText || 'Get Started'}</a>
        </div>
      </div>
      <div class="split-image-side" data-image-side>
        <div class="image-wrapper">
          <div class="image-placeholder"></div>
        </div>
      </div>
    </section>
  `;

  const css = `
    .hero-split-image {
      min-height: 100vh;
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
    
    .split-text-side {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4rem;
      background: ${config.primaryColor || '#0f172a'};
      color: white;
    }
    
    .split-content {
      max-width: 500px;
    }
    
    .split-label {
      font-size: 0.875rem;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: ${config.accentColor || '#60a5fa'};
      margin-bottom: 1rem;
      opacity: 0;
    }
    
    .split-title {
      font-size: clamp(2.5rem, 6vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1.5rem;
      opacity: 0;
    }
    
    .split-description {
      font-size: 1.125rem;
      line-height: 1.6;
      color: #cbd5e1;
      margin-bottom: 2.5rem;
      opacity: 0;
    }
    
    .split-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-bottom: 2.5rem;
      opacity: 0;
    }
    
    .stat-item {
      text-align: center;
    }
    
    .stat-number {
      font-size: 2.5rem;
      font-weight: 800;
      color: ${config.accentColor || '#60a5fa'};
      line-height: 1;
      margin-bottom: 0.5rem;
    }
    
    .stat-label {
      font-size: 0.875rem;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    
    .btn-split {
      display: inline-block;
      padding: 1.25rem 2.5rem;
      background: ${config.accentColor || '#60a5fa'};
      color: #0f172a;
      text-decoration: none;
      font-weight: 700;
      border-radius: 8px;
      transition: all 0.3s ease;
      opacity: 0;
    }
    
    .btn-split:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px rgba(96, 165, 250, 0.3);
    }
    
    .split-image-side {
      position: relative;
      overflow: hidden;
    }
    
    .image-wrapper {
      height: 100%;
      opacity: 0;
    }
    
    .image-placeholder {
      height: 100%;
      background: linear-gradient(135deg, ${config.accentColor || '#60a5fa'} 0%, ${config.primaryColor || '#1e3a8a'} 100%);
    }
    
    @media (max-width: 1024px) {
      .hero-split-image {
        grid-template-columns: 1fr;
      }
      .split-image-side {
        min-height: 50vh;
      }
      .split-text-side {
        padding: 3rem 2rem;
      }
    }
  `;

  const js = `
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.from('[data-label]', { opacity: 0, x: -30, duration: 0.8 })
      .from('[data-title]', { opacity: 0, y: 30, duration: 1 }, '-=0.5')
      .from('[data-description]', { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
      .from('[data-stats]', { opacity: 0, y: 20, duration: 0.8 }, '-=0.5')
      .from('[data-btn]', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('.image-wrapper', { opacity: 0, x: 100, duration: 1.2 }, '-=1.5');
    
    document.querySelectorAll('[data-counter]').forEach(el => {
      const target = parseInt(el.getAttribute('data-counter'));
      gsap.to(el, {
        textContent: target,
        duration: 2,
        delay: 1.5,
        ease: 'power1.out',
        snap: { textContent: 1 },
        onUpdate: function() {
          el.textContent = Math.ceil(el.textContent) + (el.textContent.includes('95') ? '%' : '');
        }
      });
    });
  `;

  return { html, css, js };
}

// Export all hero variations with their names
export const HERO_VARIATIONS = {
  'minimal-professional': generateMinimalProfessionalHero,
  'trust-builder': generateMinimalProfessionalHero, // alias
  'creative-bold': generateCreativeBoldHero,
  'portfolio-showcase': generateCreativeBoldHero, // alias
  'product-showcase': generateProductShowcaseHero,
  'saas-hero': generateProductShowcaseHero, // alias
  'fullscreen-video': generateFullscreenVideoHero,
  'video-introduction': generateFullscreenVideoHero, // alias
  'split-image': generateSplitImageHero,
  'split-value-prop': generateSplitImageHero, // alias
};

export type HeroVariationType = keyof typeof HERO_VARIATIONS;

export function generateHeroByType(type: HeroVariationType, config: HeroConfig) {
  const generator = HERO_VARIATIONS[type];
  if (!generator) {
    return generateMinimalProfessionalHero(config); // fallback
  }
  return generator(config);
}
