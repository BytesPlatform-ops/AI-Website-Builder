/**
 * Advanced About Section Components - Phase 2 Week 1
 * 10 different about section layouts for various industries
 */

export interface AboutComponent {
  html: string;
  css: string;
  js: string;
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const advancedAbout: Record<string, AboutComponent> = {
  /**
   * Team Grid - Team members in grid
   */
  'team-grid': {
    html: `
      <section class="about-team-grid">
        <div class="team-grid-header">
          <h2 class="team-grid-title">{sectionTitle}</h2>
          <p class="team-grid-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="team-members">
          <div class="team-member">
            <img src="{member1Image}" alt="{member1Name}" class="team-member-image">
            <h3 class="team-member-name">{member1Name}</h3>
            <p class="team-member-role">{member1Role}</p>
            <div class="team-member-social">
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
            </div>
          </div>
          <div class="team-member">
            <img src="{member2Image}" alt="{member2Name}" class="team-member-image">
            <h3 class="team-member-name">{member2Name}</h3>
            <p class="team-member-role">{member2Role}</p>
            <div class="team-member-social">
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
            </div>
          </div>
          <div class="team-member">
            <img src="{member3Image}" alt="{member3Name}" class="team-member-image">
            <h3 class="team-member-name">{member3Name}</h3>
            <p class="team-member-role">{member3Role}</p>
            <div class="team-member-social">
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
            </div>
          </div>
          <div class="team-member">
            <img src="{member4Image}" alt="{member4Name}" class="team-member-image">
            <h3 class="team-member-name">{member4Name}</h3>
            <p class="team-member-role">{member4Role}</p>
            <div class="team-member-social">
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .about-team-grid {
        padding: 80px 40px;
        background: #ffffff;
      }

      .team-grid-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .team-grid-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .team-grid-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .team-members {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .team-member {
        text-align: center;
      }

      .team-member-image {
        width: 180px;
        height: 180px;
        border-radius: 50%;
        object-fit: cover;
        margin-bottom: 20px;
        transition: transform 0.3s ease;
      }

      .team-member:hover .team-member-image {
        transform: scale(1.05);
      }

      .team-member-name {
        font-size: 20px;
        font-weight: 600;
        margin: 0 0 8px 0;
        color: #1a1a2e;
      }

      .team-member-role {
        font-size: 14px;
        color: #64748b;
        margin: 0 0 16px 0;
      }

      .team-member-social {
        display: flex;
        justify-content: center;
        gap: 16px;
      }

      .team-member-social a {
        color: #667eea;
        text-decoration: none;
        font-size: 14px;
        transition: color 0.3s ease;
      }

      .team-member-social a:hover {
        color: #764ba2;
      }

      @media (max-width: 968px) {
        .team-members {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .team-members {
          grid-template-columns: 1fr;
        }

        .about-team-grid {
          padding: 60px 20px;
        }

        .team-grid-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.team-member', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.about-team-grid',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .team-members { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .team-members { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .team-members { grid-template-columns: repeat(4, 1fr); } }'
    }
  },

  /**
   * Timeline - Company history timeline
   */
  timeline: {
    html: `
      <section class="about-timeline">
        <div class="about-timeline-header">
          <h2 class="about-timeline-title">{sectionTitle}</h2>
          <p class="about-timeline-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="about-timeline-container">
          <div class="about-timeline-item">
            <div class="about-timeline-date">{year1}</div>
            <div class="about-timeline-content">
              <h3>{milestone1Title}</h3>
              <p>{milestone1Desc}</p>
            </div>
          </div>
          <div class="about-timeline-item">
            <div class="about-timeline-date">{year2}</div>
            <div class="about-timeline-content">
              <h3>{milestone2Title}</h3>
              <p>{milestone2Desc}</p>
            </div>
          </div>
          <div class="about-timeline-item">
            <div class="about-timeline-date">{year3}</div>
            <div class="about-timeline-content">
              <h3>{milestone3Title}</h3>
              <p>{milestone3Desc}</p>
            </div>
          </div>
          <div class="about-timeline-item">
            <div class="about-timeline-date">{year4}</div>
            <div class="about-timeline-content">
              <h3>{milestone4Title}</h3>
              <p>{milestone4Desc}</p>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .about-timeline {
        padding: 80px 40px;
        background: linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%);
        color: white;
      }

      .about-timeline-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .about-timeline-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .about-timeline-subtitle {
        font-size: 18px;
        opacity: 0.8;
        margin: 0;
      }

      .about-timeline-container {
        position: relative;
        max-width: 800px;
        margin: 0 auto;
        padding-left: 40px;
      }

      .about-timeline-container::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
        border-radius: 2px;
      }

      .about-timeline-item {
        position: relative;
        padding: 20px 0 40px 40px;
      }

      .about-timeline-item::before {
        content: '';
        position: absolute;
        left: -8px;
        top: 24px;
        width: 20px;
        height: 20px;
        background: #667eea;
        border-radius: 50%;
        border: 4px solid #1a1a2e;
      }

      .about-timeline-date {
        font-size: 14px;
        font-weight: 600;
        color: #667eea;
        margin-bottom: 10px;
        letter-spacing: 2px;
      }

      .about-timeline-content {
        background: rgba(255,255,255,0.05);
        padding: 24px;
        border-radius: 12px;
        backdrop-filter: blur(10px);
      }

      .about-timeline-content h3 {
        font-size: 22px;
        font-weight: 600;
        margin: 0 0 10px 0;
      }

      .about-timeline-content p {
        font-size: 16px;
        opacity: 0.8;
        margin: 0;
        line-height: 1.6;
      }

      @media (max-width: 600px) {
        .about-timeline {
          padding: 60px 20px;
        }

        .about-timeline-title {
          font-size: 32px;
        }

        .about-timeline-container {
          padding-left: 30px;
        }

        .about-timeline-item {
          padding-left: 30px;
        }
      }
    `,
    js: `
      gsap.from('.about-timeline-item', {
        opacity: 0,
        x: -40,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.about-timeline',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .about-timeline-container { padding-left: 25px; } }',
      tablet: '@media (max-width: 768px) { .about-timeline-container { padding-left: 30px; } }',
      desktop: '@media (min-width: 1024px) { .about-timeline-container { padding-left: 40px; } }'
    }
  },

  /**
   * Values - Company values cards
   */
  values: {
    html: `
      <section class="about-values">
        <div class="values-header">
          <h2 class="values-title">{sectionTitle}</h2>
          <p class="values-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="values-grid">
          <div class="value-card">
            <div class="value-icon">🎯</div>
            <h3 class="value-title">{value1Title}</h3>
            <p class="value-desc">{value1Desc}</p>
          </div>
          <div class="value-card">
            <div class="value-icon">💡</div>
            <h3 class="value-title">{value2Title}</h3>
            <p class="value-desc">{value2Desc}</p>
          </div>
          <div class="value-card">
            <div class="value-icon">🤝</div>
            <h3 class="value-title">{value3Title}</h3>
            <p class="value-desc">{value3Desc}</p>
          </div>
          <div class="value-card">
            <div class="value-icon">🚀</div>
            <h3 class="value-title">{value4Title}</h3>
            <p class="value-desc">{value4Desc}</p>
          </div>
        </div>
      </section>
    `,
    css: `
      .about-values {
        padding: 80px 40px;
        background: #f8fafc;
      }

      .values-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .values-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .values-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .values-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .value-card {
        background: white;
        padding: 40px 30px;
        border-radius: 16px;
        text-align: center;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        transition: all 0.3s ease;
      }

      .value-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 40px rgba(0,0,0,0.15);
      }

      .value-icon {
        font-size: 48px;
        margin-bottom: 20px;
      }

      .value-title {
        font-size: 20px;
        font-weight: 600;
        margin: 0 0 12px 0;
        color: #1a1a2e;
      }

      .value-desc {
        font-size: 15px;
        color: #64748b;
        margin: 0;
        line-height: 1.6;
      }

      @media (max-width: 968px) {
        .values-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .values-grid {
          grid-template-columns: 1fr;
        }

        .about-values {
          padding: 60px 20px;
        }

        .values-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.value-card', {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.about-values',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .values-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .values-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .values-grid { grid-template-columns: repeat(4, 1fr); } }'
    }
  },

  /**
   * Story - Company story with image
   */
  story: {
    html: `
      <section class="about-story">
        <div class="story-content">
          <span class="story-label">{storyLabel}</span>
          <h2 class="story-title">{sectionTitle}</h2>
          <div class="story-text">
            <p>{storyPara1}</p>
            <p>{storyPara2}</p>
          </div>
          <div class="story-stats">
            <div class="story-stat">
              <span class="stat-number">{stat1Number}</span>
              <span class="stat-label">{stat1Label}</span>
            </div>
            <div class="story-stat">
              <span class="stat-number">{stat2Number}</span>
              <span class="stat-label">{stat2Label}</span>
            </div>
            <div class="story-stat">
              <span class="stat-number">{stat3Number}</span>
              <span class="stat-label">{stat3Label}</span>
            </div>
          </div>
        </div>
        <div class="story-image">
          <img src="{storyImage}" alt="{sectionTitle}">
        </div>
      </section>
    `,
    css: `
      .about-story {
        display: grid;
        grid-template-columns: 1fr 1fr;
        min-height: 600px;
      }

      .story-content {
        padding: 80px 60px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        background: #ffffff;
      }

      .story-label {
        font-size: 14px;
        font-weight: 600;
        color: #667eea;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 16px;
      }

      .story-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 24px 0;
        color: #1a1a2e;
      }

      .story-text p {
        font-size: 16px;
        color: #64748b;
        line-height: 1.8;
        margin: 0 0 16px 0;
      }

      .story-stats {
        display: flex;
        gap: 40px;
        margin-top: 40px;
        padding-top: 40px;
        border-top: 1px solid #e2e8f0;
      }

      .story-stat {
        display: flex;
        flex-direction: column;
      }

      .stat-number {
        font-size: 36px;
        font-weight: 700;
        color: #667eea;
      }

      .stat-label {
        font-size: 14px;
        color: #64748b;
        margin-top: 4px;
      }

      .story-image {
        position: relative;
        overflow: hidden;
      }

      .story-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      @media (max-width: 968px) {
        .about-story {
          grid-template-columns: 1fr;
        }

        .story-image {
          height: 400px;
          order: -1;
        }

        .story-content {
          padding: 60px 40px;
        }
      }

      @media (max-width: 600px) {
        .story-content {
          padding: 40px 20px;
        }

        .story-title {
          font-size: 32px;
        }

        .story-stats {
          flex-wrap: wrap;
          gap: 24px;
        }

        .story-image {
          height: 300px;
        }
      }
    `,
    js: `
      gsap.from('.story-content', {
        opacity: 0,
        x: -50,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.about-story',
          start: 'top 80%'
        }
      });

      gsap.from('.story-image img', {
        scale: 1.2,
        duration: 1.2,
        scrollTrigger: {
          trigger: '.about-story',
          start: 'top 80%'
        }
      });

      gsap.from('.story-stat', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.story-stats',
          start: 'top 90%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .about-story { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .about-story { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .about-story { grid-template-columns: 1fr 1fr; } }'
    }
  },

  /**
   * Carousel - Team carousel
   */
  carousel: {
    html: `
      <section class="about-carousel">
        <div class="carousel-header">
          <h2 class="carousel-title">{sectionTitle}</h2>
          <p class="carousel-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="about-carousel-container">
          <button class="carousel-btn prev" aria-label="Previous">←</button>
          <div class="carousel-track">
            <div class="carousel-slide">
              <img src="{member1Image}" alt="{member1Name}">
              <div class="carousel-slide-content">
                <h3>{member1Name}</h3>
                <p class="carousel-role">{member1Role}</p>
                <p class="carousel-bio">{member1Bio}</p>
              </div>
            </div>
            <div class="carousel-slide">
              <img src="{member2Image}" alt="{member2Name}">
              <div class="carousel-slide-content">
                <h3>{member2Name}</h3>
                <p class="carousel-role">{member2Role}</p>
                <p class="carousel-bio">{member2Bio}</p>
              </div>
            </div>
            <div class="carousel-slide">
              <img src="{member3Image}" alt="{member3Name}">
              <div class="carousel-slide-content">
                <h3>{member3Name}</h3>
                <p class="carousel-role">{member3Role}</p>
                <p class="carousel-bio">{member3Bio}</p>
              </div>
            </div>
          </div>
          <button class="carousel-btn next" aria-label="Next">→</button>
        </div>
      </section>
    `,
    css: `
      .about-carousel {
        padding: 80px 40px;
        background: #1a1a2e;
        color: white;
        overflow: hidden;
      }

      .carousel-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .carousel-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .carousel-subtitle {
        font-size: 18px;
        opacity: 0.8;
        margin: 0;
      }

      .about-carousel-container {
        display: flex;
        align-items: center;
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .carousel-btn {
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

      .carousel-btn:hover {
        background: #667eea;
      }

      .carousel-track {
        display: flex;
        gap: 30px;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        padding: 20px 0;
      }

      .carousel-track::-webkit-scrollbar {
        display: none;
      }

      .carousel-slide {
        min-width: 350px;
        background: rgba(255,255,255,0.05);
        border-radius: 16px;
        overflow: hidden;
        scroll-snap-align: start;
      }

      .carousel-slide img {
        width: 100%;
        height: 250px;
        object-fit: cover;
      }

      .carousel-slide-content {
        padding: 24px;
      }

      .carousel-slide-content h3 {
        font-size: 22px;
        font-weight: 600;
        margin: 0 0 8px 0;
      }

      .carousel-role {
        font-size: 14px;
        color: #667eea;
        margin: 0 0 16px 0;
      }

      .carousel-bio {
        font-size: 14px;
        opacity: 0.8;
        margin: 0;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .carousel-btn {
          display: none;
        }

        .carousel-slide {
          min-width: 300px;
        }

        .about-carousel {
          padding: 60px 20px;
        }

        .carousel-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      const carouselTrack = document.querySelector('.about-carousel-container .carousel-track');
      const prevBtn = document.querySelector('.about-carousel-container .carousel-btn.prev');
      const nextBtn = document.querySelector('.about-carousel-container .carousel-btn.next');

      if (carouselTrack && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
          carouselTrack.scrollBy({ left: -380, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
          carouselTrack.scrollBy({ left: 380, behavior: 'smooth' });
        });
      }

      gsap.from('.carousel-slide', {
        opacity: 0,
        x: 100,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.about-carousel',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .carousel-slide { min-width: 280px; } }',
      tablet: '@media (max-width: 768px) { .carousel-slide { min-width: 300px; } }',
      desktop: '@media (min-width: 1024px) { .carousel-slide { min-width: 350px; } }'
    }
  },

  /**
   * Stats - Large statistics display
   */
  stats: {
    html: `
      <section class="about-stats">
        <div class="stats-header">
          <h2 class="stats-title">{sectionTitle}</h2>
          <p class="stats-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-value" data-value="{stat1Value}">{stat1Value}</span>
            <span class="stat-unit">{stat1Unit}</span>
            <span class="stat-text">{stat1Label}</span>
          </div>
          <div class="stat-card">
            <span class="stat-value" data-value="{stat2Value}">{stat2Value}</span>
            <span class="stat-unit">{stat2Unit}</span>
            <span class="stat-text">{stat2Label}</span>
          </div>
          <div class="stat-card">
            <span class="stat-value" data-value="{stat3Value}">{stat3Value}</span>
            <span class="stat-unit">{stat3Unit}</span>
            <span class="stat-text">{stat3Label}</span>
          </div>
          <div class="stat-card">
            <span class="stat-value" data-value="{stat4Value}">{stat4Value}</span>
            <span class="stat-unit">{stat4Unit}</span>
            <span class="stat-text">{stat4Label}</span>
          </div>
        </div>
      </section>
    `,
    css: `
      .about-stats {
        padding: 80px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }

      .stats-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .stats-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .stats-subtitle {
        font-size: 18px;
        opacity: 0.9;
        margin: 0;
      }

      .stats-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 30px;
        max-width: 1000px;
        margin: 0 auto;
      }

      .stat-card {
        text-align: center;
        padding: 30px;
        background: rgba(255,255,255,0.1);
        border-radius: 16px;
        backdrop-filter: blur(10px);
      }

      .stat-value {
        font-size: 56px;
        font-weight: 700;
        display: block;
        line-height: 1;
      }

      .stat-unit {
        font-size: 24px;
        font-weight: 600;
        opacity: 0.9;
      }

      .stat-text {
        font-size: 16px;
        opacity: 0.85;
        display: block;
        margin-top: 10px;
      }

      @media (max-width: 968px) {
        .stats-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .stats-grid {
          grid-template-columns: 1fr;
        }

        .about-stats {
          padding: 60px 20px;
        }

        .stats-title {
          font-size: 32px;
        }

        .stat-value {
          font-size: 48px;
        }
      }
    `,
    js: `
      gsap.from('.stat-card', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.about-stats',
          start: 'top 80%'
        }
      });

      // Counter animation
      gsap.utils.toArray('.stat-value').forEach(stat => {
        const endValue = parseInt(stat.getAttribute('data-value')) || 0;
        gsap.from(stat, {
          textContent: 0,
          duration: 2,
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: stat,
            start: 'top 80%'
          }
        });
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .stats-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .stats-grid { grid-template-columns: repeat(4, 1fr); } }'
    }
  },

  /**
   * Awards - Company awards and recognitions
   */
  awards: {
    html: `
      <section class="about-awards">
        <div class="awards-header">
          <h2 class="awards-title">{sectionTitle}</h2>
          <p class="awards-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="awards-grid">
          <div class="award-card">
            <div class="award-icon">🏆</div>
            <h3 class="award-name">{award1Name}</h3>
            <p class="award-org">{award1Org}</p>
            <span class="award-year">{award1Year}</span>
          </div>
          <div class="award-card">
            <div class="award-icon">🥇</div>
            <h3 class="award-name">{award2Name}</h3>
            <p class="award-org">{award2Org}</p>
            <span class="award-year">{award2Year}</span>
          </div>
          <div class="award-card">
            <div class="award-icon">⭐</div>
            <h3 class="award-name">{award3Name}</h3>
            <p class="award-org">{award3Org}</p>
            <span class="award-year">{award3Year}</span>
          </div>
          <div class="award-card">
            <div class="award-icon">🎖️</div>
            <h3 class="award-name">{award4Name}</h3>
            <p class="award-org">{award4Org}</p>
            <span class="award-year">{award4Year}</span>
          </div>
        </div>
      </section>
    `,
    css: `
      .about-awards {
        padding: 80px 40px;
        background: #ffffff;
      }

      .awards-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .awards-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .awards-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .awards-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .award-card {
        text-align: center;
        padding: 40px 30px;
        border: 2px solid #e2e8f0;
        border-radius: 16px;
        transition: all 0.3s ease;
      }

      .award-card:hover {
        border-color: #667eea;
        transform: translateY(-5px);
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.15);
      }

      .award-icon {
        font-size: 48px;
        margin-bottom: 20px;
      }

      .award-name {
        font-size: 18px;
        font-weight: 600;
        margin: 0 0 8px 0;
        color: #1a1a2e;
      }

      .award-org {
        font-size: 14px;
        color: #64748b;
        margin: 0 0 12px 0;
      }

      .award-year {
        display: inline-block;
        background: #f8fafc;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 13px;
        font-weight: 500;
        color: #667eea;
      }

      @media (max-width: 968px) {
        .awards-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .awards-grid {
          grid-template-columns: 1fr;
        }

        .about-awards {
          padding: 60px 20px;
        }

        .awards-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.award-card', {
        opacity: 0,
        rotateY: 30,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.about-awards',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .awards-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .awards-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .awards-grid { grid-template-columns: repeat(4, 1fr); } }'
    }
  },

  /**
   * Culture - Company culture showcase
   */
  culture: {
    html: `
      <section class="about-culture">
        <div class="culture-header">
          <h2 class="culture-title">{sectionTitle}</h2>
          <p class="culture-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="culture-grid">
          <div class="culture-card large">
            <img src="{cultureImage1}" alt="Culture">
            <div class="culture-overlay">
              <h3>{culture1Title}</h3>
            </div>
          </div>
          <div class="culture-card">
            <img src="{cultureImage2}" alt="Culture">
            <div class="culture-overlay">
              <h3>{culture2Title}</h3>
            </div>
          </div>
          <div class="culture-card">
            <img src="{cultureImage3}" alt="Culture">
            <div class="culture-overlay">
              <h3>{culture3Title}</h3>
            </div>
          </div>
          <div class="culture-card">
            <img src="{cultureImage4}" alt="Culture">
            <div class="culture-overlay">
              <h3>{culture4Title}</h3>
            </div>
          </div>
          <div class="culture-card large">
            <img src="{cultureImage5}" alt="Culture">
            <div class="culture-overlay">
              <h3>{culture5Title}</h3>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .about-culture {
        padding: 80px 40px;
        background: #f8fafc;
      }

      .culture-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .culture-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .culture-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .culture-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: auto auto;
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .culture-card {
        position: relative;
        height: 250px;
        border-radius: 12px;
        overflow: hidden;
        cursor: pointer;
      }

      .culture-card.large {
        grid-column: span 2;
        height: 300px;
      }

      .culture-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .culture-card:hover img {
        transform: scale(1.1);
      }

      .culture-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.8) 100%);
        display: flex;
        align-items: flex-end;
        padding: 24px;
      }

      .culture-overlay h3 {
        color: white;
        font-size: 20px;
        font-weight: 600;
        margin: 0;
      }

      @media (max-width: 968px) {
        .culture-grid {
          grid-template-columns: repeat(2, 1fr);
        }

        .culture-card.large {
          grid-column: span 2;
        }
      }

      @media (max-width: 600px) {
        .culture-grid {
          grid-template-columns: 1fr;
        }

        .culture-card.large {
          grid-column: span 1;
        }

        .about-culture {
          padding: 60px 20px;
        }

        .culture-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.culture-card', {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.about-culture',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .culture-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .culture-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .culture-grid { grid-template-columns: repeat(4, 1fr); } }'
    }
  },

  /**
   * Mission - Mission and vision
   */
  mission: {
    html: `
      <section class="about-mission">
        <div class="mission-container">
          <div class="mission-block">
            <div class="mission-icon">🎯</div>
            <h3 class="mission-label">Our Mission</h3>
            <p class="mission-text">{missionText}</p>
          </div>
          <div class="mission-divider"></div>
          <div class="mission-block">
            <div class="mission-icon">🔭</div>
            <h3 class="mission-label">Our Vision</h3>
            <p class="mission-text">{visionText}</p>
          </div>
          <div class="mission-divider"></div>
          <div class="mission-block">
            <div class="mission-icon">💎</div>
            <h3 class="mission-label">Our Purpose</h3>
            <p class="mission-text">{purposeText}</p>
          </div>
        </div>
      </section>
    `,
    css: `
      .about-mission {
        padding: 100px 40px;
        background: #1a1a2e;
        color: white;
      }

      .mission-container {
        display: grid;
        grid-template-columns: 1fr auto 1fr auto 1fr;
        gap: 40px;
        max-width: 1200px;
        margin: 0 auto;
        align-items: center;
      }

      .mission-block {
        text-align: center;
        padding: 40px;
      }

      .mission-icon {
        font-size: 48px;
        margin-bottom: 24px;
      }

      .mission-label {
        font-size: 14px;
        font-weight: 600;
        color: #667eea;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin: 0 0 16px 0;
      }

      .mission-text {
        font-size: 18px;
        line-height: 1.8;
        opacity: 0.9;
        margin: 0;
      }

      .mission-divider {
        width: 2px;
        height: 150px;
        background: linear-gradient(180deg, transparent 0%, #667eea 50%, transparent 100%);
      }

      @media (max-width: 968px) {
        .mission-container {
          grid-template-columns: 1fr;
          gap: 0;
        }

        .mission-divider {
          width: 100px;
          height: 2px;
          margin: 20px auto;
          background: linear-gradient(90deg, transparent 0%, #667eea 50%, transparent 100%);
        }
      }

      @media (max-width: 600px) {
        .about-mission {
          padding: 60px 20px;
        }

        .mission-block {
          padding: 30px 20px;
        }
      }
    `,
    js: `
      gsap.from('.mission-block', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.about-mission',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .mission-container { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .mission-container { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .mission-container { grid-template-columns: 1fr auto 1fr auto 1fr; } }'
    }
  },

  /**
   * Bios - Detailed team bios
   */
  bios: {
    html: `
      <section class="about-bios">
        <div class="bios-header">
          <h2 class="bios-title">{sectionTitle}</h2>
          <p class="bios-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="bios-list">
          <div class="bio-item">
            <img src="{member1Image}" alt="{member1Name}" class="bio-image">
            <div class="bio-content">
              <h3 class="bio-name">{member1Name}</h3>
              <span class="bio-role">{member1Role}</span>
              <p class="bio-text">{member1Bio}</p>
              <div class="bio-social">
                <a href="#">LinkedIn</a>
                <a href="#">Twitter</a>
                <a href="#">Email</a>
              </div>
            </div>
          </div>
          <div class="bio-item reverse">
            <img src="{member2Image}" alt="{member2Name}" class="bio-image">
            <div class="bio-content">
              <h3 class="bio-name">{member2Name}</h3>
              <span class="bio-role">{member2Role}</span>
              <p class="bio-text">{member2Bio}</p>
              <div class="bio-social">
                <a href="#">LinkedIn</a>
                <a href="#">Twitter</a>
                <a href="#">Email</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .about-bios {
        padding: 80px 40px;
        background: #ffffff;
      }

      .bios-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .bios-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .bios-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .bios-list {
        max-width: 1000px;
        margin: 0 auto;
      }

      .bio-item {
        display: grid;
        grid-template-columns: 300px 1fr;
        gap: 60px;
        margin-bottom: 60px;
        align-items: center;
      }

      .bio-item.reverse {
        grid-template-columns: 1fr 300px;
      }

      .bio-item.reverse .bio-image {
        order: 2;
      }

      .bio-image {
        width: 100%;
        height: 350px;
        object-fit: cover;
        border-radius: 16px;
      }

      .bio-name {
        font-size: 28px;
        font-weight: 700;
        margin: 0 0 8px 0;
        color: #1a1a2e;
      }

      .bio-role {
        display: inline-block;
        font-size: 14px;
        color: #667eea;
        font-weight: 600;
        margin-bottom: 20px;
      }

      .bio-text {
        font-size: 16px;
        color: #64748b;
        line-height: 1.8;
        margin: 0 0 24px 0;
      }

      .bio-social {
        display: flex;
        gap: 20px;
      }

      .bio-social a {
        color: #64748b;
        text-decoration: none;
        font-size: 14px;
        transition: color 0.3s ease;
      }

      .bio-social a:hover {
        color: #667eea;
      }

      @media (max-width: 768px) {
        .bio-item,
        .bio-item.reverse {
          grid-template-columns: 1fr;
        }

        .bio-item.reverse .bio-image {
          order: 0;
        }

        .bio-image {
          height: 300px;
        }

        .about-bios {
          padding: 60px 20px;
        }

        .bios-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.bio-item', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.3,
        scrollTrigger: {
          trigger: '.about-bios',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .bio-item { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 768px) { .bio-item { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .bio-item { grid-template-columns: 300px 1fr; } }'
    }
  }
};

// Helper functions
export function getAboutCount(): number {
  return Object.keys(advancedAbout).length;
}

export function getAllAboutVariants(): string[] {
  return Object.keys(advancedAbout);
}

export function getAbout(variant: string): AboutComponent | null {
  return advancedAbout[variant] || null;
}
