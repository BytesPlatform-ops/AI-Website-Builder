/**
 * Advanced Service Section Components - Phase 2 Week 1
 * 9 different service section layouts for various industries
 */

export interface ServiceComponent {
  html: string;
  css: string;
  js: string;
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const advancedServices: Record<string, ServiceComponent> = {
  /**
   * Pricing Table - Classic pricing cards layout
   */
  pricing: {
    html: `
      <section class="services-pricing">
        <div class="pricing-header">
          <h2 class="pricing-title">{sectionTitle}</h2>
          <p class="pricing-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="pricing-cards">
          <div class="pricing-card">
            <div class="pricing-plan">Starter</div>
            <div class="pricing-price"><span class="currency">$</span>{price1}<span class="period">/mo</span></div>
            <ul class="pricing-features">
              <li>{feature1}</li>
              <li>{feature2}</li>
              <li>{feature3}</li>
            </ul>
            <button class="pricing-cta">{ctaText}</button>
          </div>
          <div class="pricing-card featured">
            <div class="pricing-badge">Most Popular</div>
            <div class="pricing-plan">Professional</div>
            <div class="pricing-price"><span class="currency">$</span>{price2}<span class="period">/mo</span></div>
            <ul class="pricing-features">
              <li>{feature1}</li>
              <li>{feature2}</li>
              <li>{feature3}</li>
              <li>{feature4}</li>
              <li>{feature5}</li>
            </ul>
            <button class="pricing-cta primary">{ctaText}</button>
          </div>
          <div class="pricing-card">
            <div class="pricing-plan">Enterprise</div>
            <div class="pricing-price"><span class="currency">$</span>{price3}<span class="period">/mo</span></div>
            <ul class="pricing-features">
              <li>{feature1}</li>
              <li>{feature2}</li>
              <li>{feature3}</li>
              <li>{feature4}</li>
            </ul>
            <button class="pricing-cta">{ctaText}</button>
          </div>
        </div>
      </section>
    `,
    css: `
      .services-pricing {
        padding: 80px 40px;
        background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
      }

      .pricing-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .pricing-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .pricing-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .pricing-cards {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .pricing-card {
        background: white;
        border-radius: 16px;
        padding: 40px 30px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        text-align: center;
        position: relative;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      .pricing-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 40px rgba(0,0,0,0.15);
      }

      .pricing-card.featured {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        transform: scale(1.05);
      }

      .pricing-badge {
        position: absolute;
        top: -12px;
        left: 50%;
        transform: translateX(-50%);
        background: #fbbf24;
        color: #1a1a2e;
        padding: 6px 16px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
      }

      .pricing-plan {
        font-size: 20px;
        font-weight: 600;
        margin-bottom: 20px;
      }

      .pricing-price {
        font-size: 48px;
        font-weight: 700;
        margin-bottom: 30px;
      }

      .pricing-price .currency {
        font-size: 24px;
        vertical-align: super;
      }

      .pricing-price .period {
        font-size: 16px;
        opacity: 0.7;
      }

      .pricing-features {
        list-style: none;
        padding: 0;
        margin: 0 0 30px 0;
        text-align: left;
      }

      .pricing-features li {
        padding: 10px 0;
        border-bottom: 1px solid rgba(0,0,0,0.1);
      }

      .pricing-features li::before {
        content: "✓";
        margin-right: 10px;
        color: #10b981;
      }

      .pricing-card.featured .pricing-features li {
        border-bottom-color: rgba(255,255,255,0.2);
      }

      .pricing-card.featured .pricing-features li::before {
        color: #fbbf24;
      }

      .pricing-cta {
        width: 100%;
        padding: 14px 24px;
        border: 2px solid currentColor;
        background: transparent;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .pricing-cta:hover {
        background: #1a1a2e;
        color: white;
        border-color: #1a1a2e;
      }

      .pricing-cta.primary {
        background: white;
        color: #667eea;
        border-color: white;
      }

      .pricing-cta.primary:hover {
        background: #fbbf24;
        border-color: #fbbf24;
        color: #1a1a2e;
      }

      @media (max-width: 968px) {
        .pricing-cards {
          grid-template-columns: 1fr;
          max-width: 400px;
        }

        .pricing-card.featured {
          transform: scale(1);
          order: -1;
        }
      }

      @media (max-width: 480px) {
        .services-pricing {
          padding: 60px 20px;
        }

        .pricing-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.pricing-card', {
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.services-pricing',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .pricing-cards { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .pricing-cards { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .pricing-cards { grid-template-columns: repeat(3, 1fr); } }'
    }
  },

  /**
   * Icons Grid - Services with icons
   */
  icons: {
    html: `
      <section class="services-icons">
        <div class="services-icons-header">
          <h2 class="services-icons-title">{sectionTitle}</h2>
          <p class="services-icons-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="services-icons-grid">
          <div class="service-icon-card">
            <div class="service-icon">🚀</div>
            <h3 class="service-icon-title">{service1Title}</h3>
            <p class="service-icon-desc">{service1Desc}</p>
          </div>
          <div class="service-icon-card">
            <div class="service-icon">💡</div>
            <h3 class="service-icon-title">{service2Title}</h3>
            <p class="service-icon-desc">{service2Desc}</p>
          </div>
          <div class="service-icon-card">
            <div class="service-icon">⚡</div>
            <h3 class="service-icon-title">{service3Title}</h3>
            <p class="service-icon-desc">{service3Desc}</p>
          </div>
          <div class="service-icon-card">
            <div class="service-icon">🎯</div>
            <h3 class="service-icon-title">{service4Title}</h3>
            <p class="service-icon-desc">{service4Desc}</p>
          </div>
          <div class="service-icon-card">
            <div class="service-icon">📊</div>
            <h3 class="service-icon-title">{service5Title}</h3>
            <p class="service-icon-desc">{service5Desc}</p>
          </div>
          <div class="service-icon-card">
            <div class="service-icon">🔒</div>
            <h3 class="service-icon-title">{service6Title}</h3>
            <p class="service-icon-desc">{service6Desc}</p>
          </div>
        </div>
      </section>
    `,
    css: `
      .services-icons {
        padding: 80px 40px;
        background: #ffffff;
      }

      .services-icons-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .services-icons-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .services-icons-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
        max-width: 600px;
        margin: 0 auto;
      }

      .services-icons-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 40px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .service-icon-card {
        text-align: center;
        padding: 40px 30px;
        border-radius: 16px;
        transition: all 0.3s ease;
        background: #f8fafc;
      }

      .service-icon-card:hover {
        background: #ffffff;
        box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        transform: translateY(-5px);
      }

      .service-icon {
        font-size: 48px;
        margin-bottom: 20px;
      }

      .service-icon-title {
        font-size: 22px;
        font-weight: 600;
        margin: 0 0 12px 0;
        color: #1a1a2e;
      }

      .service-icon-desc {
        font-size: 16px;
        color: #64748b;
        margin: 0;
        line-height: 1.6;
      }

      @media (max-width: 968px) {
        .services-icons-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .services-icons-grid {
          grid-template-columns: 1fr;
        }

        .services-icons {
          padding: 60px 20px;
        }

        .services-icons-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.service-icon-card', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.services-icons',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .services-icons-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .services-icons-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .services-icons-grid { grid-template-columns: repeat(3, 1fr); } }'
    }
  },

  /**
   * Steps Process - Numbered steps layout
   */
  steps: {
    html: `
      <section class="services-steps">
        <div class="steps-header">
          <h2 class="steps-title">{sectionTitle}</h2>
          <p class="steps-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="steps-container">
          <div class="step-item">
            <div class="step-number">01</div>
            <div class="step-content">
              <h3 class="step-title">{step1Title}</h3>
              <p class="step-desc">{step1Desc}</p>
            </div>
          </div>
          <div class="step-connector"></div>
          <div class="step-item">
            <div class="step-number">02</div>
            <div class="step-content">
              <h3 class="step-title">{step2Title}</h3>
              <p class="step-desc">{step2Desc}</p>
            </div>
          </div>
          <div class="step-connector"></div>
          <div class="step-item">
            <div class="step-number">03</div>
            <div class="step-content">
              <h3 class="step-title">{step3Title}</h3>
              <p class="step-desc">{step3Desc}</p>
            </div>
          </div>
          <div class="step-connector"></div>
          <div class="step-item">
            <div class="step-number">04</div>
            <div class="step-content">
              <h3 class="step-title">{step4Title}</h3>
              <p class="step-desc">{step4Desc}</p>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .services-steps {
        padding: 80px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }

      .steps-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .steps-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .steps-subtitle {
        font-size: 18px;
        opacity: 0.9;
        margin: 0;
      }

      .steps-container {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
        flex-wrap: wrap;
      }

      .step-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        max-width: 220px;
      }

      .step-number {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        font-weight: 700;
        margin-bottom: 20px;
        backdrop-filter: blur(10px);
      }

      .step-content {
        text-align: center;
      }

      .step-title {
        font-size: 20px;
        font-weight: 600;
        margin: 0 0 10px 0;
      }

      .step-desc {
        font-size: 14px;
        opacity: 0.85;
        margin: 0;
        line-height: 1.6;
      }

      .step-connector {
        width: 60px;
        height: 2px;
        background: rgba(255,255,255,0.3);
      }

      @media (max-width: 968px) {
        .steps-container {
          flex-direction: column;
        }

        .step-connector {
          width: 2px;
          height: 40px;
        }
      }

      @media (max-width: 480px) {
        .services-steps {
          padding: 60px 20px;
        }

        .steps-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.step-item', {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.services-steps',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .steps-container { flex-direction: column; } }',
      tablet: '@media (max-width: 968px) { .steps-container { flex-direction: column; } }',
      desktop: '@media (min-width: 1024px) { .steps-container { flex-direction: row; } }'
    }
  },

  /**
   * Grid Layout - Simple grid cards
   */
  grid: {
    html: `
      <section class="services-grid">
        <div class="services-grid-header">
          <h2 class="services-grid-title">{sectionTitle}</h2>
          <p class="services-grid-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="services-grid-container">
          <div class="service-grid-card">
            <img src="{service1Image}" alt="{service1Title}" class="service-grid-image">
            <div class="service-grid-content">
              <h3 class="service-grid-card-title">{service1Title}</h3>
              <p class="service-grid-card-desc">{service1Desc}</p>
              <a href="#" class="service-grid-link">Learn More →</a>
            </div>
          </div>
          <div class="service-grid-card">
            <img src="{service2Image}" alt="{service2Title}" class="service-grid-image">
            <div class="service-grid-content">
              <h3 class="service-grid-card-title">{service2Title}</h3>
              <p class="service-grid-card-desc">{service2Desc}</p>
              <a href="#" class="service-grid-link">Learn More →</a>
            </div>
          </div>
          <div class="service-grid-card">
            <img src="{service3Image}" alt="{service3Title}" class="service-grid-image">
            <div class="service-grid-content">
              <h3 class="service-grid-card-title">{service3Title}</h3>
              <p class="service-grid-card-desc">{service3Desc}</p>
              <a href="#" class="service-grid-link">Learn More →</a>
            </div>
          </div>
          <div class="service-grid-card">
            <img src="{service4Image}" alt="{service4Title}" class="service-grid-image">
            <div class="service-grid-content">
              <h3 class="service-grid-card-title">{service4Title}</h3>
              <p class="service-grid-card-desc">{service4Desc}</p>
              <a href="#" class="service-grid-link">Learn More →</a>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .services-grid {
        padding: 80px 40px;
        background: #f8fafc;
      }

      .services-grid-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .services-grid-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .services-grid-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .services-grid-container {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 30px;
        max-width: 1000px;
        margin: 0 auto;
      }

      .service-grid-card {
        background: white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      .service-grid-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 40px rgba(0,0,0,0.15);
      }

      .service-grid-image {
        width: 100%;
        height: 200px;
        object-fit: cover;
      }

      .service-grid-content {
        padding: 30px;
      }

      .service-grid-card-title {
        font-size: 22px;
        font-weight: 600;
        margin: 0 0 12px 0;
        color: #1a1a2e;
      }

      .service-grid-card-desc {
        font-size: 16px;
        color: #64748b;
        margin: 0 0 20px 0;
        line-height: 1.6;
      }

      .service-grid-link {
        color: #667eea;
        text-decoration: none;
        font-weight: 600;
        transition: color 0.3s ease;
      }

      .service-grid-link:hover {
        color: #764ba2;
      }

      @media (max-width: 768px) {
        .services-grid-container {
          grid-template-columns: 1fr;
        }

        .services-grid {
          padding: 60px 20px;
        }

        .services-grid-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.service-grid-card', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .services-grid-container { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 768px) { .services-grid-container { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .services-grid-container { grid-template-columns: repeat(2, 1fr); } }'
    }
  },

  /**
   * Timeline Layout - Vertical timeline
   */
  timeline: {
    html: `
      <section class="services-timeline">
        <div class="timeline-header">
          <h2 class="timeline-title">{sectionTitle}</h2>
          <p class="timeline-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="timeline-container">
          <div class="timeline-item left">
            <div class="timeline-content">
              <div class="timeline-icon">1</div>
              <h3 class="timeline-item-title">{step1Title}</h3>
              <p class="timeline-item-desc">{step1Desc}</p>
            </div>
          </div>
          <div class="timeline-item right">
            <div class="timeline-content">
              <div class="timeline-icon">2</div>
              <h3 class="timeline-item-title">{step2Title}</h3>
              <p class="timeline-item-desc">{step2Desc}</p>
            </div>
          </div>
          <div class="timeline-item left">
            <div class="timeline-content">
              <div class="timeline-icon">3</div>
              <h3 class="timeline-item-title">{step3Title}</h3>
              <p class="timeline-item-desc">{step3Desc}</p>
            </div>
          </div>
          <div class="timeline-item right">
            <div class="timeline-content">
              <div class="timeline-icon">4</div>
              <h3 class="timeline-item-title">{step4Title}</h3>
              <p class="timeline-item-desc">{step4Desc}</p>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .services-timeline {
        padding: 80px 40px;
        background: #1a1a2e;
        color: white;
      }

      .timeline-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .timeline-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .timeline-subtitle {
        font-size: 18px;
        opacity: 0.8;
        margin: 0;
      }

      .timeline-container {
        position: relative;
        max-width: 800px;
        margin: 0 auto;
      }

      .timeline-container::before {
        content: '';
        position: absolute;
        width: 4px;
        background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
        top: 0;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
      }

      .timeline-item {
        padding: 20px 40px;
        position: relative;
        width: 50%;
      }

      .timeline-item.left {
        left: 0;
        text-align: right;
        padding-right: 60px;
      }

      .timeline-item.right {
        left: 50%;
        text-align: left;
        padding-left: 60px;
      }

      .timeline-content {
        padding: 30px;
        background: rgba(255,255,255,0.05);
        border-radius: 12px;
        backdrop-filter: blur(10px);
      }

      .timeline-icon {
        position: absolute;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        top: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 20px;
        border: 4px solid #1a1a2e;
      }

      .timeline-item.left .timeline-icon {
        right: -25px;
      }

      .timeline-item.right .timeline-icon {
        left: -25px;
      }

      .timeline-item-title {
        font-size: 22px;
        font-weight: 600;
        margin: 0 0 12px 0;
      }

      .timeline-item-desc {
        font-size: 16px;
        opacity: 0.8;
        margin: 0;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .timeline-container::before {
          left: 20px;
        }

        .timeline-item {
          width: 100%;
          padding-left: 60px;
          padding-right: 20px;
        }

        .timeline-item.left,
        .timeline-item.right {
          left: 0;
          text-align: left;
          padding-left: 60px;
        }

        .timeline-item.left .timeline-icon,
        .timeline-item.right .timeline-icon {
          left: -5px;
          right: auto;
        }

        .services-timeline {
          padding: 60px 20px;
        }

        .timeline-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.timeline-item', {
        opacity: 0,
        x: function(i) { return i % 2 === 0 ? -50 : 50; },
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.services-timeline',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .timeline-item { width: 100%; padding-left: 50px; } }',
      tablet: '@media (max-width: 768px) { .timeline-item { width: 100%; padding-left: 60px; } }',
      desktop: '@media (min-width: 1024px) { .timeline-item { width: 50%; } }'
    }
  },

  /**
   * Split Layout - Two column split
   */
  split: {
    html: `
      <section class="services-split">
        <div class="split-content">
          <h2 class="split-title">{sectionTitle}</h2>
          <p class="split-subtitle">{sectionSubtitle}</p>
          <div class="split-features">
            <div class="split-feature">
              <div class="split-feature-icon">✓</div>
              <div class="split-feature-text">
                <h4>{feature1Title}</h4>
                <p>{feature1Desc}</p>
              </div>
            </div>
            <div class="split-feature">
              <div class="split-feature-icon">✓</div>
              <div class="split-feature-text">
                <h4>{feature2Title}</h4>
                <p>{feature2Desc}</p>
              </div>
            </div>
            <div class="split-feature">
              <div class="split-feature-icon">✓</div>
              <div class="split-feature-text">
                <h4>{feature3Title}</h4>
                <p>{feature3Desc}</p>
              </div>
            </div>
          </div>
          <button class="split-cta">{ctaText}</button>
        </div>
        <div class="split-image">
          <img src="{imageUrl}" alt="{sectionTitle}">
        </div>
      </section>
    `,
    css: `
      .services-split {
        display: grid;
        grid-template-columns: 1fr 1fr;
        min-height: 600px;
      }

      .split-content {
        padding: 80px 60px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .split-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .split-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0 0 40px 0;
        line-height: 1.6;
      }

      .split-features {
        margin-bottom: 40px;
      }

      .split-feature {
        display: flex;
        gap: 16px;
        margin-bottom: 24px;
      }

      .split-feature-icon {
        width: 32px;
        height: 32px;
        background: #10b981;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        flex-shrink: 0;
      }

      .split-feature-text h4 {
        font-size: 18px;
        font-weight: 600;
        margin: 0 0 4px 0;
        color: #1a1a2e;
      }

      .split-feature-text p {
        font-size: 14px;
        color: #64748b;
        margin: 0;
      }

      .split-cta {
        background: #667eea;
        color: white;
        border: none;
        padding: 16px 32px;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        width: fit-content;
        transition: all 0.3s ease;
      }

      .split-cta:hover {
        background: #764ba2;
        transform: translateY(-2px);
      }

      .split-image {
        position: relative;
        overflow: hidden;
      }

      .split-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      @media (max-width: 968px) {
        .services-split {
          grid-template-columns: 1fr;
        }

        .split-image {
          height: 400px;
          order: -1;
        }

        .split-content {
          padding: 60px 40px;
        }
      }

      @media (max-width: 480px) {
        .split-content {
          padding: 40px 20px;
        }

        .split-title {
          font-size: 32px;
        }

        .split-image {
          height: 300px;
        }
      }
    `,
    js: `
      gsap.from('.split-content', {
        opacity: 0,
        x: -50,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.services-split',
          start: 'top 80%'
        }
      });

      gsap.from('.split-image img', {
        scale: 1.2,
        duration: 1.2,
        scrollTrigger: {
          trigger: '.services-split',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .services-split { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .services-split { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .services-split { grid-template-columns: 1fr 1fr; } }'
    }
  },

  /**
   * Comparison Table
   */
  comparison: {
    html: `
      <section class="services-comparison">
        <div class="comparison-header">
          <h2 class="comparison-title">{sectionTitle}</h2>
          <p class="comparison-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="comparison-table">
          <div class="comparison-row header">
            <div class="comparison-feature">Feature</div>
            <div class="comparison-plan">Basic</div>
            <div class="comparison-plan">Pro</div>
            <div class="comparison-plan highlight">Enterprise</div>
          </div>
          <div class="comparison-row">
            <div class="comparison-feature">{feature1}</div>
            <div class="comparison-check">✓</div>
            <div class="comparison-check">✓</div>
            <div class="comparison-check">✓</div>
          </div>
          <div class="comparison-row">
            <div class="comparison-feature">{feature2}</div>
            <div class="comparison-check">-</div>
            <div class="comparison-check">✓</div>
            <div class="comparison-check">✓</div>
          </div>
          <div class="comparison-row">
            <div class="comparison-feature">{feature3}</div>
            <div class="comparison-check">-</div>
            <div class="comparison-check">✓</div>
            <div class="comparison-check">✓</div>
          </div>
          <div class="comparison-row">
            <div class="comparison-feature">{feature4}</div>
            <div class="comparison-check">-</div>
            <div class="comparison-check">-</div>
            <div class="comparison-check">✓</div>
          </div>
          <div class="comparison-row">
            <div class="comparison-feature">{feature5}</div>
            <div class="comparison-check">-</div>
            <div class="comparison-check">-</div>
            <div class="comparison-check">✓</div>
          </div>
        </div>
      </section>
    `,
    css: `
      .services-comparison {
        padding: 80px 40px;
        background: #f8fafc;
      }

      .comparison-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .comparison-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .comparison-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .comparison-table {
        max-width: 900px;
        margin: 0 auto;
        background: white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      }

      .comparison-row {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1fr;
        border-bottom: 1px solid #e2e8f0;
      }

      .comparison-row.header {
        background: #1a1a2e;
        color: white;
        font-weight: 600;
      }

      .comparison-row:last-child {
        border-bottom: none;
      }

      .comparison-feature,
      .comparison-plan,
      .comparison-check {
        padding: 20px;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .comparison-feature {
        text-align: left;
        justify-content: flex-start;
        font-weight: 500;
      }

      .comparison-plan.highlight {
        background: #667eea;
      }

      .comparison-check {
        font-size: 18px;
        color: #10b981;
      }

      .comparison-check:contains('-') {
        color: #94a3b8;
      }

      @media (max-width: 768px) {
        .comparison-row {
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
        }

        .comparison-feature,
        .comparison-plan,
        .comparison-check {
          padding: 15px 10px;
          font-size: 14px;
        }

        .services-comparison {
          padding: 60px 20px;
        }

        .comparison-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.comparison-row', {
        opacity: 0,
        x: -30,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.services-comparison',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .comparison-row { font-size: 12px; } }',
      tablet: '@media (max-width: 768px) { .comparison-row { grid-template-columns: 1.5fr 1fr 1fr 1fr; } }',
      desktop: '@media (min-width: 1024px) { .comparison-row { grid-template-columns: 2fr 1fr 1fr 1fr; } }'
    }
  },

  /**
   * Slider/Carousel Services
   */
  slider: {
    html: `
      <section class="services-slider">
        <div class="slider-header">
          <h2 class="slider-title">{sectionTitle}</h2>
          <p class="slider-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="slider-container">
          <button class="slider-nav prev">←</button>
          <div class="slider-track">
            <div class="slider-slide">
              <img src="{service1Image}" alt="{service1Title}">
              <div class="slider-slide-content">
                <h3>{service1Title}</h3>
                <p>{service1Desc}</p>
              </div>
            </div>
            <div class="slider-slide">
              <img src="{service2Image}" alt="{service2Title}">
              <div class="slider-slide-content">
                <h3>{service2Title}</h3>
                <p>{service2Desc}</p>
              </div>
            </div>
            <div class="slider-slide">
              <img src="{service3Image}" alt="{service3Title}">
              <div class="slider-slide-content">
                <h3>{service3Title}</h3>
                <p>{service3Desc}</p>
              </div>
            </div>
          </div>
          <button class="slider-nav next">→</button>
        </div>
      </section>
    `,
    css: `
      .services-slider {
        padding: 80px 40px;
        background: #1a1a2e;
        color: white;
        overflow: hidden;
      }

      .slider-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .slider-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .slider-subtitle {
        font-size: 18px;
        opacity: 0.8;
        margin: 0;
      }

      .slider-container {
        display: flex;
        align-items: center;
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .slider-nav {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: rgba(255,255,255,0.1);
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
        flex-shrink: 0;
      }

      .slider-nav:hover {
        background: #667eea;
      }

      .slider-track {
        display: flex;
        gap: 30px;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        -ms-overflow-style: none;
        padding: 20px 0;
      }

      .slider-track::-webkit-scrollbar {
        display: none;
      }

      .slider-slide {
        min-width: 350px;
        background: rgba(255,255,255,0.05);
        border-radius: 16px;
        overflow: hidden;
        scroll-snap-align: start;
        transition: transform 0.3s ease;
      }

      .slider-slide:hover {
        transform: scale(1.02);
      }

      .slider-slide img {
        width: 100%;
        height: 200px;
        object-fit: cover;
      }

      .slider-slide-content {
        padding: 24px;
      }

      .slider-slide-content h3 {
        font-size: 20px;
        font-weight: 600;
        margin: 0 0 12px 0;
      }

      .slider-slide-content p {
        font-size: 14px;
        opacity: 0.8;
        margin: 0;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .slider-nav {
          display: none;
        }

        .slider-slide {
          min-width: 280px;
        }

        .services-slider {
          padding: 60px 20px;
        }

        .slider-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      const track = document.querySelector('.slider-track');
      const prevBtn = document.querySelector('.slider-nav.prev');
      const nextBtn = document.querySelector('.slider-nav.next');

      if (track && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
          track.scrollBy({ left: -380, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
          track.scrollBy({ left: 380, behavior: 'smooth' });
        });
      }

      gsap.from('.slider-slide', {
        opacity: 0,
        x: 100,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.services-slider',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .slider-slide { min-width: 260px; } }',
      tablet: '@media (max-width: 768px) { .slider-slide { min-width: 280px; } }',
      desktop: '@media (min-width: 1024px) { .slider-slide { min-width: 350px; } }'
    }
  },

  /**
   * Reveal on Hover
   */
  reveal: {
    html: `
      <section class="services-reveal">
        <div class="reveal-header">
          <h2 class="reveal-title">{sectionTitle}</h2>
          <p class="reveal-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="reveal-grid">
          <div class="reveal-card">
            <img src="{service1Image}" alt="{service1Title}" class="reveal-bg">
            <div class="reveal-overlay">
              <h3>{service1Title}</h3>
              <p>{service1Desc}</p>
              <a href="#" class="reveal-link">Learn More</a>
            </div>
          </div>
          <div class="reveal-card">
            <img src="{service2Image}" alt="{service2Title}" class="reveal-bg">
            <div class="reveal-overlay">
              <h3>{service2Title}</h3>
              <p>{service2Desc}</p>
              <a href="#" class="reveal-link">Learn More</a>
            </div>
          </div>
          <div class="reveal-card">
            <img src="{service3Image}" alt="{service3Title}" class="reveal-bg">
            <div class="reveal-overlay">
              <h3>{service3Title}</h3>
              <p>{service3Desc}</p>
              <a href="#" class="reveal-link">Learn More</a>
            </div>
          </div>
          <div class="reveal-card">
            <img src="{service4Image}" alt="{service4Title}" class="reveal-bg">
            <div class="reveal-overlay">
              <h3>{service4Title}</h3>
              <p>{service4Desc}</p>
              <a href="#" class="reveal-link">Learn More</a>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .services-reveal {
        padding: 80px 40px;
        background: #ffffff;
      }

      .reveal-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .reveal-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .reveal-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .reveal-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .reveal-card {
        position: relative;
        height: 350px;
        border-radius: 12px;
        overflow: hidden;
        cursor: pointer;
      }

      .reveal-bg {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .reveal-card:hover .reveal-bg {
        transform: scale(1.1);
      }

      .reveal-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.9) 100%);
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 30px;
        color: white;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.4s ease;
      }

      .reveal-card:hover .reveal-overlay {
        opacity: 1;
        transform: translateY(0);
      }

      .reveal-overlay h3 {
        font-size: 22px;
        font-weight: 600;
        margin: 0 0 10px 0;
      }

      .reveal-overlay p {
        font-size: 14px;
        opacity: 0.9;
        margin: 0 0 15px 0;
        line-height: 1.5;
      }

      .reveal-link {
        color: #667eea;
        text-decoration: none;
        font-weight: 600;
        font-size: 14px;
      }

      @media (max-width: 968px) {
        .reveal-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .reveal-grid {
          grid-template-columns: 1fr;
        }

        .reveal-card {
          height: 280px;
        }

        .reveal-overlay {
          opacity: 1;
          transform: translateY(0);
        }

        .services-reveal {
          padding: 60px 20px;
        }

        .reveal-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.reveal-card', {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.services-reveal',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .reveal-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .reveal-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .reveal-grid { grid-template-columns: repeat(4, 1fr); } }'
    }
  }
};

// Helper functions
export function getServiceCount(): number {
  return Object.keys(advancedServices).length;
}

export function getAllServiceVariants(): string[] {
  return Object.keys(advancedServices);
}

export function getService(variant: string): ServiceComponent | null {
  return advancedServices[variant] || null;
}
