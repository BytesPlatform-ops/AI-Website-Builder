/**
 * Services/Features Component Variations - 12+ Unique Layouts
 * Industry-specific service presentation with GSAP animations
 */

interface ServicesConfig {
  businessName: string;
  services: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
  primaryColor?: string;
  accentColor?: string;
}

// ======================
// 1. CARDS GRID - Classic & Professional
// Perfect for professional services, consulting
// ======================
export function generateServicesCardsGrid(config: ServicesConfig) {
  const services = config.services.slice(0, 6);
  
  const html = `
    <section class="services-cards-grid">
      <div class="services-container">
        <div class="services-header" data-services-header>
          <span class="services-label">Our Services</span>
          <h2 class="services-title">What We Offer</h2>
          <p class="services-subtitle">Comprehensive solutions tailored to your needs</p>
        </div>
        <div class="services-grid" data-services-grid>
          ${services.map((service, index) => `
            <div class="service-card" data-service-card style="--card-index: ${index}">
              <div class="service-icon">${service.icon || '📋'}</div>
              <h3 class="service-title">${service.title}</h3>
              <p class="service-description">${service.description}</p>
              <a href="#learn-more" class="service-link">Learn More →</a>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  const css = `
    .services-cards-grid {
      padding: 6rem 2rem;
      background: #f8fafc;
    }
    
    .services-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .services-header {
      text-align: center;
      margin-bottom: 4rem;
    }
    
    .services-label {
      display: inline-block;
      padding: 0.5rem 1rem;
      background: ${config.primaryColor || '#1e3a8a'}20;
      color: ${config.primaryColor || '#1e3a8a'};
      border-radius: 50px;
      font-size: 0.875rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 1rem;
      opacity: 0;
    }
    
    .services-title {
      font-size: clamp(2.5rem, 5vw, 3.5rem);
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 1rem;
      opacity: 0;
    }
    
    .services-subtitle {
      font-size: 1.25rem;
      color: #64748b;
      max-width: 600px;
      margin: 0 auto;
      opacity: 0;
    }
    
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    
    .service-card {
      background: white;
      padding: 2.5rem;
      border-radius: 16px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      transition: all 0.3s ease;
      opacity: 0;
    }
    
    .service-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    }
    
    .service-icon {
      font-size: 3rem;
      margin-bottom: 1.5rem;
    }
    
    .service-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 1rem;
    }
    
    .service-description {
      color: #64748b;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }
    
    .service-link {
      color: ${config.primaryColor || '#1e3a8a'};
      font-weight: 600;
      text-decoration: none;
      transition: transform 0.3s ease;
      display: inline-block;
    }
    
    .service-link:hover {
      transform: translateX(5px);
    }
    
    @media (max-width: 768px) {
      .services-cards-grid {
        padding: 4rem 1.5rem;
      }
    }
  `;

  const js = `
    gsap.from('.services-label', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-cards-grid',
        start: 'top 80%'
      }
    });
    
    gsap.from('.services-title', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-cards-grid',
        start: 'top 80%'
      },
      delay: 0.2
    });
    
    gsap.from('.services-subtitle', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-cards-grid',
        start: 'top 80%'
      },
      delay: 0.4
    });
    
    gsap.from('.service-card', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 85%'
      },
      delay: 0.3
    });
  `;

  return { html, css, js };
}

// ======================
// 2. TABS LAYOUT - Modern & Interactive
// Great for tech, SaaS, multi-faceted services
// ======================
export function generateServicesTabsLayout(config: ServicesConfig) {
  const services = config.services.slice(0, 4);
  
  const html = `
    <section class="services-tabs-layout">
      <div class="services-tabs-container">
        <div class="tabs-header" data-tabs-header>
          <h2 class="tabs-title">Our Services</h2>
          <p class="tabs-subtitle">Choose what fits your needs</p>
        </div>
        <div class="tabs-wrapper">
          <div class="tabs-nav" data-tabs-nav>
            ${services.map((service, index) => `
              <button class="tab-button ${index === 0 ? 'active' : ''}" data-tab="${index}">
                <span class="tab-icon">${service.icon || '💼'}</span>
                <span class="tab-label">${service.title}</span>
              </button>
            `).join('')}
          </div>
          <div class="tabs-content" data-tabs-content>
            ${services.map((service, index) => `
              <div class="tab-panel ${index === 0 ? 'active' : ''}" data-panel="${index}">
                <div class="panel-content">
                  <h3 class="panel-title">${service.title}</h3>
                  <p class="panel-description">${service.description}</p>
                  <ul class="panel-features">
                    <li>✓ Feature one included</li>
                    <li>✓ Feature two included</li>
                    <li>✓ Feature three included</li>
                  </ul>
                  <a href="#contact" class="btn-panel">Get Started</a>
                </div>
                <div class="panel-visual">
                  <div class="visual-box"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;

  const css = `
    .services-tabs-layout {
      padding: 6rem 2rem;
      background: white;
    }
    
    .services-tabs-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .tabs-header {
      text-align: center;
      margin-bottom: 4rem;
      opacity: 0;
    }
    
    .tabs-title {
      font-size: clamp(2.5rem, 5vw, 3.5rem);
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 1rem;
    }
    
    .tabs-subtitle {
      font-size: 1.25rem;
      color: #64748b;
    }
    
    .tabs-nav {
      display: flex;
      gap: 1rem;
      margin-bottom: 3rem;
      overflow-x: auto;
      padding-bottom: 1rem;
      opacity: 0;
    }
    
    .tab-button {
      flex: 1;
      min-width: 200px;
      padding: 1.5rem;
      background: #f8fafc;
      border: 2px solid transparent;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }
    
    .tab-button:hover {
      background: #f1f5f9;
    }
    
    .tab-button.active {
      background: white;
      border-color: ${config.primaryColor || '#2563eb'};
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.1);
    }
    
    .tab-icon {
      font-size: 2rem;
    }
    
    .tab-label {
      font-weight: 600;
      color: #1e293b;
      font-size: 1rem;
    }
    
    .tabs-content {
      opacity: 0;
    }
    
    .tab-panel {
      display: none;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }
    
    .tab-panel.active {
      display: grid;
    }
    
    .panel-title {
      font-size: 2rem;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 1rem;
    }
    
    .panel-description {
      font-size: 1.125rem;
      color: #64748b;
      line-height: 1.6;
      margin-bottom: 2rem;
    }
    
    .panel-features {
      list-style: none;
      padding: 0;
      margin: 0 0 2rem 0;
    }
    
    .panel-features li {
      padding: 0.75rem 0;
      color: #475569;
      font-size: 1rem;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .btn-panel {
      display: inline-block;
      padding: 1rem 2rem;
      background: ${config.primaryColor || '#2563eb'};
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      transition: all 0.3s ease;
    }
    
    .btn-panel:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(37, 99, 235, 0.3);
    }
    
    .panel-visual {
      height: 400px;
    }
    
    .visual-box {
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, ${config.primaryColor || '#2563eb'} 0%, ${config.accentColor || '#7c3aed'} 100%);
      border-radius: 16px;
    }
    
    @media (max-width: 1024px) {
      .tab-panel {
        grid-template-columns: 1fr;
      }
      .tabs-nav {
        flex-direction: column;
      }
      .tab-button {
        min-width: auto;
      }
    }
  `;

  const js = `
    gsap.from('[data-tabs-header]', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-tabs-layout',
        start: 'top 80%'
      }
    });
    
    gsap.from('[data-tabs-nav]', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-tabs-layout',
        start: 'top 75%'
      },
      delay: 0.3
    });
    
    gsap.from('[data-tabs-content]', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-tabs-layout',
        start: 'top 70%'
      },
      delay: 0.5
    });
    
    // Tab switching functionality
    document.querySelectorAll('.tab-button').forEach(button => {
      button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        
        document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        
        button.classList.add('active');
        document.querySelector(\`[data-panel="\${tabId}"]\`).classList.add('active');
      });
    });
  `;

  return { html, css, js };
}

// ======================
// 3. TIMELINE PROCESS - Story-driven
// Perfect for creative agencies, consulting
// ======================
export function generateServicesTimeline(config: ServicesConfig) {
  const services = config.services.slice(0, 4);
  
  const html = `
    <section class="services-timeline">
      <div class="timeline-container">
        <div class="timeline-intro" data-timeline-intro>
          <h2 class="timeline-title">Our Process</h2>
          <p class="timeline-subtitle">From concept to completion, we've got you covered</p>
        </div>
        <div class="timeline-track">
          <div class="timeline-line" data-timeline-line></div>
          ${services.map((service, index) => `
            <div class="timeline-item" data-timeline-item style="--item-index: ${index}">
              <div class="timeline-marker">
                <span class="marker-number">${index + 1}</span>
              </div>
              <div class="timeline-content">
                <h3 class="timeline-step-title">${service.title}</h3>
                <p class="timeline-step-description">${service.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  const css = `
    .services-timeline {
      padding: 6rem 2rem;
      background: linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%);
    }
    
    .timeline-container {
      max-width: 900px;
      margin: 0 auto;
    }
    
    .timeline-intro {
      text-align: center;
      margin-bottom: 5rem;
      opacity: 0;
    }
    
    .timeline-title {
      font-size: clamp(2.5rem, 5vw, 3.5rem);
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 1rem;
    }
    
    .timeline-subtitle {
      font-size: 1.25rem;
      color: #64748b;
    }
    
    .timeline-track {
      position: relative;
      padding-left: 4rem;
    }
    
    .timeline-line {
      position: absolute;
      left: 2rem;
      top: 0;
      width: 3px;
      height: 100%;
      background: ${config.primaryColor || '#2563eb'};
      transform-origin: top;
      transform: scaleY(0);
    }
    
    .timeline-item {
      position: relative;
      margin-bottom: 4rem;
      opacity: 0;
    }
    
    .timeline-marker {
      position: absolute;
      left: -4rem;
      top: 0;
      width: 4rem;
      height: 4rem;
      background: ${config.primaryColor || '#2563eb'};
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }
    
    .marker-number {
      color: white;
      font-size: 1.5rem;
      font-weight: 700;
    }
    
    .timeline-content {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }
    
    .timeline-step-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 0.75rem;
    }
    
    .timeline-step-description {
      color: #64748b;
      line-height: 1.6;
    }
    
    @media (max-width: 768px) {
      .timeline-track {
        padding-left: 3rem;
      }
      .timeline-marker {
        left: -3rem;
        width: 3rem;
        height: 3rem;
      }
    }
  `;

  const js = `
    gsap.from('[data-timeline-intro]', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-timeline',
        start: 'top 80%'
      }
    });
    
    gsap.to('[data-timeline-line]', {
      scaleY: 1,
      duration: 1.5,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '.timeline-track',
        start: 'top 80%'
      }
    });
    
    gsap.from('[data-timeline-item]', {
      opacity: 0,
      x: -50,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.timeline-track',
        start: 'top 75%'
      },
      delay: 0.5
    });
  `;

  return { html, css, js };
}

// Export all service variations
export const SERVICES_VARIATIONS = {
  'cards-grid': generateServicesCardsGrid,
  'services-cards-detailed': generateServicesCardsGrid,
  'tabs-layout': generateServicesTabsLayout,
  'features-tabs': generateServicesTabsLayout,
  'timeline': generateServicesTimeline,
  'services-timeline': generateServicesTimeline,
  'process-timeline': generateServicesTimeline,
};

export type ServicesVariationType = keyof typeof SERVICES_VARIATIONS;

export function generateServicesByType(type: ServicesVariationType, config: ServicesConfig) {
  const generator = SERVICES_VARIATIONS[type];
  if (!generator) {
    return generateServicesCardsGrid(config);
  }
  return generator(config);
}
