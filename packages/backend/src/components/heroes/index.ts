/**
 * Premium Hero Components
 * High-quality hero sections with GSAP animations
 */

export type HeroStyle = 
  | 'gsap-reveal'          // CodeGrid video reveal style
  | 'split-image'          // Split layout with image
  | 'text-reveal'          // Large text with character reveal
  | 'portfolio-grid'       // Portfolio style with grid items
  | 'minimal-elegant'      // Clean, typography-focused
  | 'fullscreen-video';    // Full screen video background

export interface HeroConfig {
  style: HeroStyle;
  headline: string;
  subheadline?: string;
  ctaPrimary?: { text: string; href: string };
  ctaSecondary?: { text: string; href: string };
  image?: string;
  video?: string;
  badge?: string;
  primaryColor: string;
  accentColor: string;
  businessName: string;
  navLinks?: { text: string; href: string }[];
}

/**
 * Generate GSAP Reveal Hero (Sony Music / Canon style)
 */
export function generateGsapRevealHeroHTML(config: HeroConfig): string {
  const navLinksHTML = config.navLinks?.map(link => 
    `<a href="${link.href}">${link.text}</a>`
  ).join('\n          ') || '';

  return `
    <section class="hero hero-gsap-reveal" id="home">
      <div class="hero-bg">
        ${config.image ? `<img src="${config.image}" alt="${config.businessName}" class="hero-bg-image">` : ''}
        ${config.video ? `<video autoplay loop muted playsinline class="hero-bg-video"><source src="${config.video}" type="video/mp4"></video>` : ''}
      </div>
      
      <nav class="hero-nav">
        <div class="nav-logo">
          <a href="#" data-text-reveal>${config.businessName}</a>
        </div>
        <div class="nav-links">
          ${navLinksHTML}
        </div>
      </nav>
      
      <div class="hero-header">
        <h1 class="hero-headline" data-split-text>${config.headline}</h1>
      </div>
      
      <div class="hero-footer">
        ${config.subheadline ? `<p class="hero-tagline">${config.subheadline}</p>` : ''}
        <div class="hero-footer-links">
          ${config.ctaPrimary ? `<a href="${config.ctaPrimary.href}" class="hero-cta-link">${config.ctaPrimary.text}</a>` : ''}
        </div>
      </div>
      
      <div class="hero-progress-bar">
        <div class="progress"></div>
      </div>
    </section>
  `;
}

export function generateGsapRevealHeroCSS(config: HeroConfig): string {
  return `
    .hero-gsap-reveal {
      position: relative;
      width: 100%;
      height: 100vh;
      overflow: hidden;
      background-color: var(--color-dark, #0f0f0f);
    }
    
    .hero-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      clip-path: polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%);
      will-change: clip-path;
      z-index: 0;
    }
    
    .hero-bg-image,
    .hero-bg-video {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(2);
      min-width: 100%;
      min-height: 100%;
      object-fit: cover;
      will-change: transform;
    }
    
    .hero-nav {
      position: fixed;
      width: 100%;
      padding: 2rem;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      z-index: 10;
    }
    
    .nav-logo a,
    .nav-links a {
      text-decoration: none;
      color: var(--color-light, #fff);
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1;
      opacity: 0;
      transform: translateY(100%);
    }
    
    .nav-links {
      display: flex;
      gap: 2rem;
    }
    
    .hero-header {
      position: absolute;
      bottom: 6rem;
      width: 100%;
      padding: 2rem;
    }
    
    .hero-headline {
      font-size: clamp(3rem, 12vw, 12rem);
      font-weight: 300;
      line-height: 0.9;
      color: var(--color-light, #fff);
      text-transform: uppercase;
      letter-spacing: -0.02em;
    }
    
    .hero-headline .char {
      display: inline-block;
      transform: translateX(100%);
      will-change: transform;
    }
    
    .hero-footer {
      position: absolute;
      bottom: 2rem;
      width: 100%;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    
    .hero-tagline {
      color: var(--color-light, #fff);
      font-size: 0.875rem;
      opacity: 0.8;
      max-width: 300px;
    }
    
    .hero-cta-link {
      color: ${config.accentColor};
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    
    .hero-progress-bar {
      position: absolute;
      left: 2rem;
      bottom: 5rem;
      width: calc(100% - 4rem);
      height: 2px;
      background-color: rgba(255, 255, 255, 0.2);
      transform-origin: left;
      transform: scaleX(0);
      overflow: hidden;
    }
    
    .hero-progress-bar .progress {
      position: absolute;
      width: 100%;
      height: 100%;
      background-color: ${config.accentColor};
      transform-origin: left;
      transform: scaleX(0);
    }
    
    @media (max-width: 768px) {
      .nav-links {
        flex-direction: column;
        align-items: flex-end;
        gap: 0.5rem;
      }
      
      .hero-header {
        bottom: unset;
        top: 50%;
        transform: translateY(-50%);
        text-align: center;
      }
      
      .hero-headline {
        font-size: 3rem;
      }
    }
  `;
}

export function generateGsapRevealHeroJS(config: HeroConfig): string {
  return `
// GSAP Reveal Hero Animation
function initHeroReveal() {
  gsap.registerPlugin(CustomEase);
  CustomEase.create('hop', '0.9, 0, 0.1, 1');
  
  const heroBg = document.querySelector('.hero-bg');
  const heroMedia = document.querySelector('.hero-bg-image, .hero-bg-video');
  const progressBar = document.querySelector('.hero-progress-bar');
  const progress = document.querySelector('.hero-progress-bar .progress');
  const headline = document.querySelector('.hero-headline');
  const navLinks = document.querySelectorAll('.nav-logo a, .nav-links a');
  const footerElements = document.querySelectorAll('.hero-tagline, .hero-cta-link');
  
  // Split headline into characters
  if (headline) {
    const text = headline.textContent;
    headline.innerHTML = text.split('').map(char => 
      char === ' ' ? ' ' : \`<span class="char">\${char}</span>\`
    ).join('');
  }
  
  const chars = document.querySelectorAll('.hero-headline .char');
  
  const tl = gsap.timeline({ delay: 0.5 });
  
  // Progress bar appears
  tl.to(progressBar, {
    scaleX: 1,
    duration: 2.5,
    ease: 'power3.out',
  });
  
  // First reveal stage - small rectangle
  tl.to(heroBg, {
    clipPath: 'polygon(35% 35%, 65% 35%, 65% 65%, 35% 65%)',
    duration: 1.5,
    ease: 'hop',
  }, 1.5);
  
  // Media zooms in
  tl.to(heroMedia, {
    scale: 1.5,
    duration: 1.5,
    ease: 'hop',
  }, '<');
  
  // Full reveal
  tl.to(heroBg, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    duration: 2,
    ease: 'hop',
  }, 2.5);
  
  // Media settles
  tl.to(heroMedia, {
    scale: 1,
    duration: 2,
    ease: 'hop',
  }, 2.5);
  
  // Progress fills
  tl.to(progress, {
    scaleX: 1,
    duration: 2,
    ease: 'hop',
  }, 2.5);
  
  // Headline characters reveal
  tl.to(chars, {
    x: '0%',
    duration: 1,
    ease: 'power4.out',
    stagger: 0.05,
  }, 3.5);
  
  // Nav links reveal
  tl.to(navLinks, {
    opacity: 1,
    y: '0%',
    duration: 1,
    ease: 'power4.out',
    stagger: 0.075,
  }, 4);
  
  // Footer elements reveal
  tl.fromTo(footerElements, 
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 },
    4.2
  );
}

// Call after preloader completes
function initPageReveal() {
  initHeroReveal();
}
`;
}

/**
 * Generate Text Reveal Hero (Portfolio style)
 */
export function generateTextRevealHeroHTML(config: HeroConfig): string {
  // Split headline into characters for animation
  const chars = config.headline.split('');
  const charsHTML = chars.map(char => 
    char === ' ' 
      ? '<span class="char space">&nbsp;</span>' 
      : `<span class="char">${char}</span>`
  ).join('');

  return `
    <section class="hero hero-text-reveal" id="home">
      <div class="hero-content">
        ${config.badge ? `<div class="hero-badge">${config.badge}</div>` : ''}
        <h1 class="hero-headline">
          <span class="headline-wrapper">
            ${charsHTML}
          </span>
        </h1>
        ${config.subheadline ? `<p class="hero-subheadline">${config.subheadline}</p>` : ''}
        <div class="hero-cta-group">
          ${config.ctaPrimary ? `<a href="${config.ctaPrimary.href}" class="btn btn-primary btn-lg">${config.ctaPrimary.text}</a>` : ''}
          ${config.ctaSecondary ? `<a href="${config.ctaSecondary.href}" class="btn btn-outline btn-lg">${config.ctaSecondary.text}</a>` : ''}
        </div>
      </div>
      <div class="hero-scroll-indicator">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>
  `;
}

export function generateTextRevealHeroCSS(config: HeroConfig): string {
  return `
    .hero-text-reveal {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-bg);
      padding: 2rem;
    }
    
    .hero-content {
      text-align: center;
      max-width: 1200px;
    }
    
    .hero-badge {
      display: inline-block;
      padding: 0.5rem 1.5rem;
      background: ${config.primaryColor}15;
      color: ${config.primaryColor};
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      border-radius: 50px;
      margin-bottom: 2rem;
      opacity: 0;
      transform: translateY(20px);
    }
    
    .hero-headline {
      font-size: clamp(2.5rem, 8vw, 8rem);
      font-weight: 400;
      line-height: 1.1;
      color: var(--color-text);
      margin-bottom: 1.5rem;
    }
    
    .headline-wrapper {
      display: inline-block;
      overflow: hidden;
    }
    
    .hero-headline .char {
      display: inline-block;
      transform: translateY(100%);
      will-change: transform;
    }
    
    .hero-headline .char.space {
      width: 0.3em;
    }
    
    .hero-subheadline {
      font-size: 1.125rem;
      color: var(--color-text-muted);
      max-width: 600px;
      margin: 0 auto 2rem;
      opacity: 0;
      transform: translateY(20px);
    }
    
    .hero-cta-group {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
      opacity: 0;
      transform: translateY(20px);
    }
    
    .hero-scroll-indicator {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-text-muted);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      opacity: 0;
    }
    
    .scroll-line {
      width: 1px;
      height: 60px;
      background: linear-gradient(to bottom, ${config.primaryColor}, transparent);
      animation: scrollPulse 2s ease-in-out infinite;
    }
    
    @keyframes scrollPulse {
      0%, 100% { transform: scaleY(1); opacity: 1; }
      50% { transform: scaleY(0.5); opacity: 0.5; }
    }
  `;
}

export function generateTextRevealHeroJS(config: HeroConfig): string {
  return `
// Text Reveal Hero Animation
function initHeroReveal() {
  const chars = document.querySelectorAll('.hero-headline .char');
  const badge = document.querySelector('.hero-badge');
  const subheadline = document.querySelector('.hero-subheadline');
  const ctaGroup = document.querySelector('.hero-cta-group');
  const scrollIndicator = document.querySelector('.hero-scroll-indicator');
  
  const tl = gsap.timeline({ delay: 0.3 });
  
  // Badge appears
  if (badge) {
    tl.to(badge, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  }
  
  // Characters reveal with stagger
  tl.to(chars, {
    y: '0%',
    duration: 1,
    ease: 'power4.out',
    stagger: 0.03,
  }, badge ? '-=0.4' : 0);
  
  // Subheadline appears
  if (subheadline) {
    tl.to(subheadline, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5');
  }
  
  // CTA buttons appear
  if (ctaGroup) {
    tl.to(ctaGroup, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.4');
  }
  
  // Scroll indicator
  if (scrollIndicator) {
    tl.to(scrollIndicator, {
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.2');
  }
}

function initPageReveal() {
  initHeroReveal();
}
`;
}

/**
 * Generate Portfolio Grid Hero (Constance Souville style)
 */
export function generatePortfolioHeroHTML(config: HeroConfig): string {
  // Split name for creative display
  const nameParts = config.headline.split(' ');
  
  return `
    <section class="hero hero-portfolio" id="home">
      <div class="portfolio-container">
        <div class="portfolio-row portfolio-header">
          ${nameParts.map(part => `
            <div class="reveal-item">
              <div class="h1 primary">${part}</div>
            </div>
          `).join('')}
        </div>
        
        <div class="portfolio-divider"></div>
        
        <div class="portfolio-row portfolio-info">
          <div class="info-item">${config.badge || 'Creative'}</div>
          <div class="info-item">Available for projects</div>
          <div class="info-item">${config.subheadline || ''}</div>
        </div>
        
        <div class="portfolio-spacer"></div>
        
        <div class="portfolio-row portfolio-nav">
          <div class="nav-item nav-about">
            <div>About</div>
            <div class="nav-id">01</div>
          </div>
          <div class="reveal-item">
            <div class="h1 secondary">Creative</div>
          </div>
          <div class="nav-item nav-work">
            <div>Work</div>
            <div class="nav-id">02</div>
          </div>
        </div>
        
        <div class="portfolio-divider"></div>
        
        <div class="portfolio-row">
          <div class="reveal-item">
            <div class="h1 secondary">Developer</div>
          </div>
          <div class="reveal-item">
            <div class="h1 secondary">& Designer</div>
          </div>
        </div>
        
        <div class="portfolio-divider"></div>
      </div>
    </section>
  `;
}

export function generatePortfolioHeroCSS(config: HeroConfig): string {
  return `
    .hero-portfolio {
      width: 100%;
      min-height: 100vh;
      background: ${config.primaryColor}15;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 2rem;
    }
    
    .portfolio-container {
      width: 100%;
      max-width: 1400px;
    }
    
    .portfolio-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
    }
    
    .portfolio-divider {
      width: 100%;
      height: 1px;
      background: var(--color-text);
      opacity: 0.2;
      transform: scaleX(0);
      transform-origin: left;
    }
    
    .reveal-item {
      position: relative;
      overflow: hidden;
      height: auto;
      padding: 0.5rem 0;
    }
    
    .reveal-item > div {
      transform: translateY(100%);
    }
    
    .h1 {
      font-size: clamp(2rem, 6vw, 5rem);
      font-weight: 400;
      letter-spacing: -0.02em;
      line-height: 1.1;
      color: var(--color-text);
    }
    
    .h1.primary {
      font-family: var(--font-heading);
      font-style: italic;
    }
    
    .h1.secondary {
      font-family: var(--font-body);
    }
    
    .portfolio-info {
      padding: 1rem 0;
    }
    
    .info-item {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--color-text-muted);
      opacity: 0;
      transform: translateY(-20px);
    }
    
    .portfolio-spacer {
      height: 80px;
    }
    
    .nav-item {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding: 1rem;
      border-radius: 0 0 30px 0;
      min-width: 180px;
      opacity: 0;
      transform: translateY(50px);
    }
    
    .nav-about {
      background: ${config.primaryColor}20;
    }
    
    .nav-work {
      background: ${config.accentColor}20;
    }
    
    .nav-item > div {
      font-size: 0.875rem;
      font-weight: 500;
    }
    
    .nav-id {
      opacity: 0.5;
    }
    
    @media (max-width: 768px) {
      .h1 {
        font-size: 2rem;
      }
      
      .portfolio-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }
      
      .nav-item {
        width: 100%;
      }
    }
  `;
}

export function generatePortfolioHeroJS(config: HeroConfig): string {
  return `
// Portfolio Hero Animation
function initHeroReveal() {
  const revealItems = document.querySelectorAll('.reveal-item > div');
  const dividers = document.querySelectorAll('.portfolio-divider');
  const infoItems = document.querySelectorAll('.info-item');
  const navItems = document.querySelectorAll('.nav-item');
  
  const tl = gsap.timeline({ delay: 0.5 });
  
  // Dividers animate in
  tl.to(dividers, {
    scaleX: 1,
    duration: 1.2,
    ease: 'power4.out',
    stagger: 0.2,
  });
  
  // Info items fade in
  tl.to(infoItems, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.1,
  }, '-=0.8');
  
  // Text reveals
  tl.to(revealItems, {
    y: 0,
    duration: 1.2,
    ease: 'power4.out',
    stagger: 0.1,
  }, '-=0.6');
  
  // Nav items
  tl.to(navItems, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power3.out',
    stagger: 0.15,
  }, '-=0.8');
}

function initPageReveal() {
  initHeroReveal();
}
`;
}

/**
 * Get hero component by style
 */
export function getHeroComponent(config: HeroConfig): { html: string; css: string; js: string } {
  switch (config.style) {
    case 'gsap-reveal':
      return {
        html: generateGsapRevealHeroHTML(config),
        css: generateGsapRevealHeroCSS(config),
        js: generateGsapRevealHeroJS(config),
      };
    case 'text-reveal':
      return {
        html: generateTextRevealHeroHTML(config),
        css: generateTextRevealHeroCSS(config),
        js: generateTextRevealHeroJS(config),
      };
    case 'portfolio-grid':
      return {
        html: generatePortfolioHeroHTML(config),
        css: generatePortfolioHeroCSS(config),
        js: generatePortfolioHeroJS(config),
      };
    default:
      return {
        html: generateTextRevealHeroHTML(config),
        css: generateTextRevealHeroCSS(config),
        js: generateTextRevealHeroJS(config),
      };
  }
}
