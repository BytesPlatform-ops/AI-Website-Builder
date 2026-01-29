/**
 * Advanced Portfolio Components - Phase 2 Week 1
 * 8 different portfolio/gallery layouts for various industries
 */

export interface PortfolioComponent {
  html: string;
  css: string;
  js: string;
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const advancedPortfolio: Record<string, PortfolioComponent> = {
  /**
   * Masonry - Pinterest style layout
   */
  masonry: {
    html: `
      <section class="portfolio-masonry">
        <div class="masonry-header">
          <h2 class="masonry-title">{sectionTitle}</h2>
          <p class="masonry-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="masonry-grid">
          <div class="masonry-item tall">
            <img src="{project1Image}" alt="{project1Title}">
            <div class="masonry-overlay">
              <h3>{project1Title}</h3>
              <span>{project1Category}</span>
            </div>
          </div>
          <div class="masonry-item">
            <img src="{project2Image}" alt="{project2Title}">
            <div class="masonry-overlay">
              <h3>{project2Title}</h3>
              <span>{project2Category}</span>
            </div>
          </div>
          <div class="masonry-item">
            <img src="{project3Image}" alt="{project3Title}">
            <div class="masonry-overlay">
              <h3>{project3Title}</h3>
              <span>{project3Category}</span>
            </div>
          </div>
          <div class="masonry-item wide">
            <img src="{project4Image}" alt="{project4Title}">
            <div class="masonry-overlay">
              <h3>{project4Title}</h3>
              <span>{project4Category}</span>
            </div>
          </div>
          <div class="masonry-item tall">
            <img src="{project5Image}" alt="{project5Title}">
            <div class="masonry-overlay">
              <h3>{project5Title}</h3>
              <span>{project5Category}</span>
            </div>
          </div>
          <div class="masonry-item">
            <img src="{project6Image}" alt="{project6Title}">
            <div class="masonry-overlay">
              <h3>{project6Title}</h3>
              <span>{project6Category}</span>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .portfolio-masonry {
        padding: 80px 40px;
        background: #1a1a2e;
        color: white;
      }

      .masonry-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .masonry-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .masonry-subtitle {
        font-size: 18px;
        opacity: 0.8;
        margin: 0;
      }

      .masonry-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .masonry-item {
        position: relative;
        border-radius: 12px;
        overflow: hidden;
        cursor: pointer;
        height: 280px;
      }

      .masonry-item.tall {
        grid-row: span 2;
        height: auto;
      }

      .masonry-item.wide {
        grid-column: span 2;
      }

      .masonry-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .masonry-item:hover img {
        transform: scale(1.1);
      }

      .masonry-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 100%);
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 24px;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .masonry-item:hover .masonry-overlay {
        opacity: 1;
      }

      .masonry-overlay h3 {
        font-size: 22px;
        font-weight: 600;
        margin: 0 0 6px 0;
      }

      .masonry-overlay span {
        font-size: 14px;
        color: #667eea;
      }

      @media (max-width: 968px) {
        .masonry-grid {
          grid-template-columns: repeat(2, 1fr);
        }

        .masonry-item.wide {
          grid-column: auto;
        }
      }

      @media (max-width: 600px) {
        .masonry-grid {
          grid-template-columns: 1fr;
        }

        .masonry-item.tall {
          grid-row: auto;
          height: 280px;
        }

        .portfolio-masonry {
          padding: 60px 20px;
        }

        .masonry-title {
          font-size: 32px;
        }

        .masonry-overlay {
          opacity: 1;
        }
      }
    `,
    js: `
      gsap.from('.masonry-item', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.portfolio-masonry',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .masonry-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .masonry-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .masonry-grid { grid-template-columns: repeat(3, 1fr); } }'
    }
  },

  /**
   * Grid - Equal grid layout
   */
  grid: {
    html: `
      <section class="portfolio-grid">
        <div class="portfolio-grid-header">
          <h2 class="portfolio-grid-title">{sectionTitle}</h2>
          <p class="portfolio-grid-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="portfolio-filter">
          <button class="filter-btn active" data-filter="all">All</button>
          <button class="filter-btn" data-filter="web">Web Design</button>
          <button class="filter-btn" data-filter="branding">Branding</button>
          <button class="filter-btn" data-filter="mobile">Mobile Apps</button>
        </div>
        <div class="portfolio-items">
          <div class="portfolio-item" data-category="web">
            <img src="{project1Image}" alt="{project1Title}">
            <div class="portfolio-item-info">
              <h3>{project1Title}</h3>
              <span>{project1Category}</span>
            </div>
          </div>
          <div class="portfolio-item" data-category="branding">
            <img src="{project2Image}" alt="{project2Title}">
            <div class="portfolio-item-info">
              <h3>{project2Title}</h3>
              <span>{project2Category}</span>
            </div>
          </div>
          <div class="portfolio-item" data-category="mobile">
            <img src="{project3Image}" alt="{project3Title}">
            <div class="portfolio-item-info">
              <h3>{project3Title}</h3>
              <span>{project3Category}</span>
            </div>
          </div>
          <div class="portfolio-item" data-category="web">
            <img src="{project4Image}" alt="{project4Title}">
            <div class="portfolio-item-info">
              <h3>{project4Title}</h3>
              <span>{project4Category}</span>
            </div>
          </div>
          <div class="portfolio-item" data-category="branding">
            <img src="{project5Image}" alt="{project5Title}">
            <div class="portfolio-item-info">
              <h3>{project5Title}</h3>
              <span>{project5Category}</span>
            </div>
          </div>
          <div class="portfolio-item" data-category="mobile">
            <img src="{project6Image}" alt="{project6Title}">
            <div class="portfolio-item-info">
              <h3>{project6Title}</h3>
              <span>{project6Category}</span>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .portfolio-grid {
        padding: 80px 40px;
        background: #ffffff;
      }

      .portfolio-grid-header {
        text-align: center;
        margin-bottom: 40px;
      }

      .portfolio-grid-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .portfolio-grid-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .portfolio-filter {
        display: flex;
        justify-content: center;
        gap: 16px;
        margin-bottom: 40px;
        flex-wrap: wrap;
      }

      .filter-btn {
        padding: 12px 24px;
        border: 2px solid #e2e8f0;
        background: transparent;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        color: #64748b;
      }

      .filter-btn:hover,
      .filter-btn.active {
        background: #1a1a2e;
        border-color: #1a1a2e;
        color: white;
      }

      .portfolio-items {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .portfolio-item {
        position: relative;
        border-radius: 16px;
        overflow: hidden;
        cursor: pointer;
        aspect-ratio: 4/3;
      }

      .portfolio-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .portfolio-item:hover img {
        transform: scale(1.05);
      }

      .portfolio-item-info {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(0deg, rgba(0,0,0,0.9) 0%, transparent 100%);
        padding: 60px 24px 24px;
        color: white;
        transform: translateY(100%);
        transition: transform 0.3s ease;
      }

      .portfolio-item:hover .portfolio-item-info {
        transform: translateY(0);
      }

      .portfolio-item-info h3 {
        font-size: 20px;
        font-weight: 600;
        margin: 0 0 6px 0;
      }

      .portfolio-item-info span {
        font-size: 14px;
        opacity: 0.8;
      }

      @media (max-width: 968px) {
        .portfolio-items {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .portfolio-items {
          grid-template-columns: 1fr;
        }

        .portfolio-grid {
          padding: 60px 20px;
        }

        .portfolio-grid-title {
          font-size: 32px;
        }

        .portfolio-item-info {
          transform: translateY(0);
        }
      }
    `,
    js: `
      const filterBtns = document.querySelectorAll('.portfolio-grid .filter-btn');
      const portfolioItems = document.querySelectorAll('.portfolio-grid .portfolio-item');

      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const filter = btn.dataset.filter;
          
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          
          portfolioItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
              item.style.display = 'block';
              gsap.from(item, { opacity: 0, scale: 0.9, duration: 0.3 });
            } else {
              item.style.display = 'none';
            }
          });
        });
      });

      gsap.from('.portfolio-item', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.portfolio-grid',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .portfolio-items { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .portfolio-items { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .portfolio-items { grid-template-columns: repeat(3, 1fr); } }'
    }
  },

  /**
   * Carousel - Sliding portfolio
   */
  carousel: {
    html: `
      <section class="portfolio-carousel">
        <div class="carousel-header-section">
          <div class="carousel-header-content">
            <h2 class="carousel-header-title">{sectionTitle}</h2>
            <p class="carousel-header-subtitle">{sectionSubtitle}</p>
          </div>
          <div class="carousel-controls">
            <button class="carousel-control prev-control">←</button>
            <button class="carousel-control next-control">→</button>
          </div>
        </div>
        <div class="portfolio-carousel-track">
          <div class="portfolio-slide">
            <img src="{project1Image}" alt="{project1Title}">
            <div class="slide-content">
              <span class="slide-category">{project1Category}</span>
              <h3>{project1Title}</h3>
              <p>{project1Desc}</p>
              <a href="#" class="slide-link">View Project →</a>
            </div>
          </div>
          <div class="portfolio-slide">
            <img src="{project2Image}" alt="{project2Title}">
            <div class="slide-content">
              <span class="slide-category">{project2Category}</span>
              <h3>{project2Title}</h3>
              <p>{project2Desc}</p>
              <a href="#" class="slide-link">View Project →</a>
            </div>
          </div>
          <div class="portfolio-slide">
            <img src="{project3Image}" alt="{project3Title}">
            <div class="slide-content">
              <span class="slide-category">{project3Category}</span>
              <h3>{project3Title}</h3>
              <p>{project3Desc}</p>
              <a href="#" class="slide-link">View Project →</a>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .portfolio-carousel {
        padding: 80px 40px;
        background: #f8fafc;
        overflow: hidden;
      }

      .carousel-header-section {
        display: flex;
        justify-content: space-between;
        align-items: center;
        max-width: 1200px;
        margin: 0 auto 40px;
      }

      .carousel-header-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 12px 0;
        color: #1a1a2e;
      }

      .carousel-header-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .carousel-controls {
        display: flex;
        gap: 12px;
      }

      .carousel-control {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: 2px solid #e2e8f0;
        background: white;
        font-size: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .carousel-control:hover {
        background: #1a1a2e;
        border-color: #1a1a2e;
        color: white;
      }

      .portfolio-carousel-track {
        display: flex;
        gap: 30px;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        padding: 20px 0;
        max-width: 1200px;
        margin: 0 auto;
      }

      .portfolio-carousel-track::-webkit-scrollbar {
        display: none;
      }

      .portfolio-slide {
        min-width: 500px;
        background: white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        scroll-snap-align: start;
        transition: transform 0.3s ease;
      }

      .portfolio-slide:hover {
        transform: translateY(-8px);
      }

      .portfolio-slide img {
        width: 100%;
        height: 280px;
        object-fit: cover;
      }

      .slide-content {
        padding: 30px;
      }

      .slide-category {
        font-size: 12px;
        font-weight: 600;
        color: #667eea;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .slide-content h3 {
        font-size: 24px;
        font-weight: 600;
        margin: 12px 0;
        color: #1a1a2e;
      }

      .slide-content p {
        font-size: 15px;
        color: #64748b;
        margin: 0 0 20px 0;
        line-height: 1.6;
      }

      .slide-link {
        color: #667eea;
        text-decoration: none;
        font-weight: 600;
        font-size: 15px;
        transition: color 0.3s ease;
      }

      .slide-link:hover {
        color: #764ba2;
      }

      @media (max-width: 768px) {
        .carousel-header-section {
          flex-direction: column;
          text-align: center;
          gap: 20px;
        }

        .portfolio-slide {
          min-width: 320px;
        }

        .portfolio-carousel {
          padding: 60px 20px;
        }

        .carousel-header-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      const carouselTrack = document.querySelector('.portfolio-carousel-track');
      const prevControl = document.querySelector('.prev-control');
      const nextControl = document.querySelector('.next-control');

      if (carouselTrack && prevControl && nextControl) {
        prevControl.addEventListener('click', () => {
          carouselTrack.scrollBy({ left: -530, behavior: 'smooth' });
        });

        nextControl.addEventListener('click', () => {
          carouselTrack.scrollBy({ left: 530, behavior: 'smooth' });
        });
      }

      gsap.from('.portfolio-slide', {
        opacity: 0,
        x: 100,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.portfolio-carousel',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .portfolio-slide { min-width: 280px; } }',
      tablet: '@media (max-width: 768px) { .portfolio-slide { min-width: 320px; } }',
      desktop: '@media (min-width: 1024px) { .portfolio-slide { min-width: 500px; } }'
    }
  },

  /**
   * Fullwidth - Full width single project
   */
  fullwidth: {
    html: `
      <section class="portfolio-fullwidth">
        <div class="fullwidth-project">
          <div class="fullwidth-image">
            <img src="{project1Image}" alt="{project1Title}">
          </div>
          <div class="fullwidth-content">
            <span class="fullwidth-category">{project1Category}</span>
            <h2 class="fullwidth-title">{project1Title}</h2>
            <p class="fullwidth-desc">{project1Desc}</p>
            <div class="fullwidth-meta">
              <div class="meta-item">
                <span class="meta-label">Client</span>
                <span class="meta-value">{project1Client}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Year</span>
                <span class="meta-value">{project1Year}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Services</span>
                <span class="meta-value">{project1Services}</span>
              </div>
            </div>
            <a href="#" class="fullwidth-link">View Full Case Study →</a>
          </div>
        </div>
        <div class="fullwidth-nav">
          <button class="fullwidth-nav-btn prev-project">← Previous</button>
          <span class="fullwidth-counter">01 / 05</span>
          <button class="fullwidth-nav-btn next-project">Next →</button>
        </div>
      </section>
    `,
    css: `
      .portfolio-fullwidth {
        background: #1a1a2e;
        color: white;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }

      .fullwidth-project {
        display: grid;
        grid-template-columns: 1.5fr 1fr;
        flex: 1;
      }

      .fullwidth-image {
        position: relative;
        overflow: hidden;
      }

      .fullwidth-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .fullwidth-content {
        padding: 80px 60px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .fullwidth-category {
        font-size: 12px;
        font-weight: 600;
        color: #667eea;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 20px;
      }

      .fullwidth-title {
        font-size: 48px;
        font-weight: 700;
        margin: 0 0 24px 0;
        line-height: 1.2;
      }

      .fullwidth-desc {
        font-size: 18px;
        opacity: 0.8;
        margin: 0 0 40px 0;
        line-height: 1.7;
      }

      .fullwidth-meta {
        display: flex;
        gap: 40px;
        margin-bottom: 40px;
        padding-bottom: 40px;
        border-bottom: 1px solid rgba(255,255,255,0.1);
      }

      .meta-item {
        display: flex;
        flex-direction: column;
      }

      .meta-label {
        font-size: 12px;
        opacity: 0.5;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 6px;
      }

      .meta-value {
        font-size: 16px;
        font-weight: 500;
      }

      .fullwidth-link {
        color: #667eea;
        text-decoration: none;
        font-weight: 600;
        font-size: 16px;
        transition: color 0.3s ease;
      }

      .fullwidth-link:hover {
        color: #764ba2;
      }

      .fullwidth-nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24px 60px;
        border-top: 1px solid rgba(255,255,255,0.1);
      }

      .fullwidth-nav-btn {
        background: transparent;
        border: none;
        color: white;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: color 0.3s ease;
      }

      .fullwidth-nav-btn:hover {
        color: #667eea;
      }

      .fullwidth-counter {
        font-size: 14px;
        opacity: 0.5;
      }

      @media (max-width: 968px) {
        .fullwidth-project {
          grid-template-columns: 1fr;
        }

        .fullwidth-image {
          height: 400px;
        }

        .fullwidth-content {
          padding: 60px 40px;
        }

        .fullwidth-title {
          font-size: 36px;
        }
      }

      @media (max-width: 600px) {
        .fullwidth-content {
          padding: 40px 20px;
        }

        .fullwidth-title {
          font-size: 28px;
        }

        .fullwidth-meta {
          flex-wrap: wrap;
          gap: 20px;
        }

        .fullwidth-nav {
          padding: 20px;
        }

        .fullwidth-image {
          height: 300px;
        }
      }
    `,
    js: `
      gsap.from('.fullwidth-image img', {
        scale: 1.2,
        duration: 1.5,
        scrollTrigger: {
          trigger: '.portfolio-fullwidth',
          start: 'top 80%'
        }
      });

      gsap.from('.fullwidth-content > *', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.portfolio-fullwidth',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .fullwidth-project { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .fullwidth-project { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .fullwidth-project { grid-template-columns: 1.5fr 1fr; } }'
    }
  },

  /**
   * Cards - Project cards with details
   */
  cards: {
    html: `
      <section class="portfolio-cards">
        <div class="cards-header">
          <h2 class="cards-title">{sectionTitle}</h2>
          <p class="cards-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="cards-grid">
          <div class="project-card">
            <div class="project-card-image">
              <img src="{project1Image}" alt="{project1Title}">
              <div class="project-card-overlay">
                <a href="#" class="view-project">View Project</a>
              </div>
            </div>
            <div class="project-card-content">
              <span class="project-card-category">{project1Category}</span>
              <h3 class="project-card-title">{project1Title}</h3>
              <p class="project-card-desc">{project1Desc}</p>
              <div class="project-card-tags">
                <span>{tag1}</span>
                <span>{tag2}</span>
                <span>{tag3}</span>
              </div>
            </div>
          </div>
          <div class="project-card">
            <div class="project-card-image">
              <img src="{project2Image}" alt="{project2Title}">
              <div class="project-card-overlay">
                <a href="#" class="view-project">View Project</a>
              </div>
            </div>
            <div class="project-card-content">
              <span class="project-card-category">{project2Category}</span>
              <h3 class="project-card-title">{project2Title}</h3>
              <p class="project-card-desc">{project2Desc}</p>
              <div class="project-card-tags">
                <span>{tag1}</span>
                <span>{tag2}</span>
              </div>
            </div>
          </div>
          <div class="project-card">
            <div class="project-card-image">
              <img src="{project3Image}" alt="{project3Title}">
              <div class="project-card-overlay">
                <a href="#" class="view-project">View Project</a>
              </div>
            </div>
            <div class="project-card-content">
              <span class="project-card-category">{project3Category}</span>
              <h3 class="project-card-title">{project3Title}</h3>
              <p class="project-card-desc">{project3Desc}</p>
              <div class="project-card-tags">
                <span>{tag1}</span>
                <span>{tag2}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .portfolio-cards {
        padding: 80px 40px;
        background: #f8fafc;
      }

      .cards-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .cards-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .cards-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .cards-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .project-card {
        background: white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      .project-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(0,0,0,0.15);
      }

      .project-card-image {
        position: relative;
        overflow: hidden;
        aspect-ratio: 16/10;
      }

      .project-card-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .project-card:hover .project-card-image img {
        transform: scale(1.1);
      }

      .project-card-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .project-card:hover .project-card-overlay {
        opacity: 1;
      }

      .view-project {
        padding: 12px 24px;
        background: white;
        color: #1a1a2e;
        text-decoration: none;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        transition: all 0.3s ease;
      }

      .view-project:hover {
        background: #667eea;
        color: white;
      }

      .project-card-content {
        padding: 24px;
      }

      .project-card-category {
        font-size: 12px;
        font-weight: 600;
        color: #667eea;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .project-card-title {
        font-size: 22px;
        font-weight: 600;
        margin: 10px 0 12px 0;
        color: #1a1a2e;
      }

      .project-card-desc {
        font-size: 15px;
        color: #64748b;
        margin: 0 0 16px 0;
        line-height: 1.6;
      }

      .project-card-tags {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .project-card-tags span {
        padding: 4px 12px;
        background: #f1f5f9;
        border-radius: 20px;
        font-size: 12px;
        color: #64748b;
      }

      @media (max-width: 968px) {
        .cards-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .cards-grid {
          grid-template-columns: 1fr;
        }

        .portfolio-cards {
          padding: 60px 20px;
        }

        .cards-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.project-card', {
        opacity: 0,
        y: 50,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.portfolio-cards',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .cards-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .cards-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .cards-grid { grid-template-columns: repeat(3, 1fr); } }'
    }
  },

  /**
   * Timeline - Portfolio timeline
   */
  timeline: {
    html: `
      <section class="portfolio-timeline">
        <div class="timeline-section-header">
          <h2 class="timeline-section-title">{sectionTitle}</h2>
          <p class="timeline-section-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="timeline-projects">
          <div class="timeline-project">
            <div class="timeline-year">{project1Year}</div>
            <div class="timeline-connector"></div>
            <div class="timeline-project-content">
              <img src="{project1Image}" alt="{project1Title}">
              <div class="timeline-project-info">
                <span>{project1Category}</span>
                <h3>{project1Title}</h3>
                <p>{project1Desc}</p>
              </div>
            </div>
          </div>
          <div class="timeline-project">
            <div class="timeline-year">{project2Year}</div>
            <div class="timeline-connector"></div>
            <div class="timeline-project-content">
              <img src="{project2Image}" alt="{project2Title}">
              <div class="timeline-project-info">
                <span>{project2Category}</span>
                <h3>{project2Title}</h3>
                <p>{project2Desc}</p>
              </div>
            </div>
          </div>
          <div class="timeline-project">
            <div class="timeline-year">{project3Year}</div>
            <div class="timeline-connector"></div>
            <div class="timeline-project-content">
              <img src="{project3Image}" alt="{project3Title}">
              <div class="timeline-project-info">
                <span>{project3Category}</span>
                <h3>{project3Title}</h3>
                <p>{project3Desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .portfolio-timeline {
        padding: 80px 40px;
        background: #ffffff;
      }

      .timeline-section-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .timeline-section-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .timeline-section-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .timeline-projects {
        max-width: 900px;
        margin: 0 auto;
      }

      .timeline-project {
        display: grid;
        grid-template-columns: 100px 40px 1fr;
        gap: 20px;
        margin-bottom: 40px;
      }

      .timeline-year {
        font-size: 24px;
        font-weight: 700;
        color: #667eea;
        text-align: right;
        padding-top: 20px;
      }

      .timeline-connector {
        position: relative;
        display: flex;
        justify-content: center;
      }

      .timeline-connector::before {
        content: '';
        position: absolute;
        width: 4px;
        top: 0;
        bottom: -40px;
        background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
        border-radius: 2px;
      }

      .timeline-connector::after {
        content: '';
        position: absolute;
        width: 16px;
        height: 16px;
        top: 24px;
        background: white;
        border: 4px solid #667eea;
        border-radius: 50%;
      }

      .timeline-project:last-child .timeline-connector::before {
        bottom: 24px;
      }

      .timeline-project-content {
        background: #f8fafc;
        border-radius: 16px;
        overflow: hidden;
        display: grid;
        grid-template-columns: 200px 1fr;
      }

      .timeline-project-content img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .timeline-project-info {
        padding: 24px;
      }

      .timeline-project-info span {
        font-size: 12px;
        font-weight: 600;
        color: #667eea;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .timeline-project-info h3 {
        font-size: 22px;
        font-weight: 600;
        margin: 8px 0 12px 0;
        color: #1a1a2e;
      }

      .timeline-project-info p {
        font-size: 15px;
        color: #64748b;
        margin: 0;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .timeline-project {
          grid-template-columns: 60px 30px 1fr;
        }

        .timeline-project-content {
          grid-template-columns: 1fr;
        }

        .timeline-project-content img {
          height: 180px;
        }

        .timeline-year {
          font-size: 18px;
        }

        .portfolio-timeline {
          padding: 60px 20px;
        }

        .timeline-section-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.timeline-project', {
        opacity: 0,
        x: -50,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.portfolio-timeline',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .timeline-project-content { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 768px) { .timeline-project-content { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .timeline-project-content { grid-template-columns: 200px 1fr; } }'
    }
  },

  /**
   * Gallery - Lightbox gallery
   */
  gallery: {
    html: `
      <section class="portfolio-gallery">
        <div class="gallery-header">
          <h2 class="gallery-title">{sectionTitle}</h2>
          <p class="gallery-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="gallery-grid">
          <div class="gallery-item" data-src="{project1Image}">
            <img src="{project1Image}" alt="{project1Title}">
            <div class="gallery-zoom">🔍</div>
          </div>
          <div class="gallery-item" data-src="{project2Image}">
            <img src="{project2Image}" alt="{project2Title}">
            <div class="gallery-zoom">🔍</div>
          </div>
          <div class="gallery-item" data-src="{project3Image}">
            <img src="{project3Image}" alt="{project3Title}">
            <div class="gallery-zoom">🔍</div>
          </div>
          <div class="gallery-item" data-src="{project4Image}">
            <img src="{project4Image}" alt="{project4Title}">
            <div class="gallery-zoom">🔍</div>
          </div>
          <div class="gallery-item" data-src="{project5Image}">
            <img src="{project5Image}" alt="{project5Title}">
            <div class="gallery-zoom">🔍</div>
          </div>
          <div class="gallery-item" data-src="{project6Image}">
            <img src="{project6Image}" alt="{project6Title}">
            <div class="gallery-zoom">🔍</div>
          </div>
        </div>
        <div class="gallery-lightbox" id="lightbox">
          <button class="lightbox-close">×</button>
          <img src="" alt="" class="lightbox-img">
          <button class="lightbox-prev">←</button>
          <button class="lightbox-next">→</button>
        </div>
      </section>
    `,
    css: `
      .portfolio-gallery {
        padding: 80px 40px;
        background: #1a1a2e;
        color: white;
      }

      .gallery-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .gallery-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .gallery-subtitle {
        font-size: 18px;
        opacity: 0.8;
        margin: 0;
      }

      .gallery-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .gallery-item {
        position: relative;
        aspect-ratio: 4/3;
        border-radius: 12px;
        overflow: hidden;
        cursor: pointer;
      }

      .gallery-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .gallery-item:hover img {
        transform: scale(1.1);
      }

      .gallery-zoom {
        position: absolute;
        inset: 0;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32px;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .gallery-item:hover .gallery-zoom {
        opacity: 1;
      }

      .gallery-lightbox {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.95);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }

      .gallery-lightbox.active {
        display: flex;
      }

      .lightbox-img {
        max-width: 90%;
        max-height: 90%;
        object-fit: contain;
      }

      .lightbox-close {
        position: absolute;
        top: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: rgba(255,255,255,0.1);
        border: none;
        color: white;
        font-size: 30px;
        border-radius: 50%;
        cursor: pointer;
        transition: background 0.3s ease;
      }

      .lightbox-close:hover {
        background: rgba(255,255,255,0.2);
      }

      .lightbox-prev,
      .lightbox-next {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 50px;
        height: 50px;
        background: rgba(255,255,255,0.1);
        border: none;
        color: white;
        font-size: 24px;
        border-radius: 50%;
        cursor: pointer;
        transition: background 0.3s ease;
      }

      .lightbox-prev { left: 20px; }
      .lightbox-next { right: 20px; }

      .lightbox-prev:hover,
      .lightbox-next:hover {
        background: rgba(255,255,255,0.2);
      }

      @media (max-width: 968px) {
        .gallery-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .gallery-grid {
          grid-template-columns: 1fr;
        }

        .portfolio-gallery {
          padding: 60px 20px;
        }

        .gallery-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      const galleryItems = document.querySelectorAll('.gallery-item');
      const lightbox = document.getElementById('lightbox');
      const lightboxImg = document.querySelector('.lightbox-img');
      const lightboxClose = document.querySelector('.lightbox-close');
      const lightboxPrev = document.querySelector('.lightbox-prev');
      const lightboxNext = document.querySelector('.lightbox-next');
      let currentIndex = 0;

      const images = Array.from(galleryItems).map(item => item.dataset.src);

      function openLightbox(index) {
        currentIndex = index;
        lightboxImg.src = images[currentIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }

      function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }

      function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex];
      }

      function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex];
      }

      galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
      });

      lightboxClose?.addEventListener('click', closeLightbox);
      lightboxNext?.addEventListener('click', showNext);
      lightboxPrev?.addEventListener('click', showPrev);

      lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      gsap.from('.gallery-item', {
        opacity: 0,
        scale: 0.9,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.portfolio-gallery',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .gallery-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .gallery-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .gallery-grid { grid-template-columns: repeat(3, 1fr); } }'
    }
  },

  /**
   * Filters - Filterable portfolio with animations
   */
  filters: {
    html: `
      <section class="portfolio-filters">
        <div class="filters-header">
          <h2 class="filters-title">{sectionTitle}</h2>
          <p class="filters-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="filters-tabs">
          <button class="filter-tab active" data-filter="all">All Work</button>
          <button class="filter-tab" data-filter="design">Design</button>
          <button class="filter-tab" data-filter="development">Development</button>
          <button class="filter-tab" data-filter="branding">Branding</button>
        </div>
        <div class="filters-grid">
          <div class="filter-item" data-category="design">
            <img src="{project1Image}" alt="{project1Title}">
            <div class="filter-item-content">
              <h3>{project1Title}</h3>
              <span>{project1Category}</span>
            </div>
          </div>
          <div class="filter-item" data-category="development">
            <img src="{project2Image}" alt="{project2Title}">
            <div class="filter-item-content">
              <h3>{project2Title}</h3>
              <span>{project2Category}</span>
            </div>
          </div>
          <div class="filter-item" data-category="branding">
            <img src="{project3Image}" alt="{project3Title}">
            <div class="filter-item-content">
              <h3>{project3Title}</h3>
              <span>{project3Category}</span>
            </div>
          </div>
          <div class="filter-item" data-category="design">
            <img src="{project4Image}" alt="{project4Title}">
            <div class="filter-item-content">
              <h3>{project4Title}</h3>
              <span>{project4Category}</span>
            </div>
          </div>
          <div class="filter-item" data-category="development">
            <img src="{project5Image}" alt="{project5Title}">
            <div class="filter-item-content">
              <h3>{project5Title}</h3>
              <span>{project5Category}</span>
            </div>
          </div>
          <div class="filter-item" data-category="branding">
            <img src="{project6Image}" alt="{project6Title}">
            <div class="filter-item-content">
              <h3>{project6Title}</h3>
              <span>{project6Category}</span>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .portfolio-filters {
        padding: 80px 40px;
        background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
      }

      .filters-header {
        text-align: center;
        margin-bottom: 40px;
      }

      .filters-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .filters-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .filters-tabs {
        display: flex;
        justify-content: center;
        gap: 12px;
        margin-bottom: 50px;
        flex-wrap: wrap;
      }

      .filter-tab {
        padding: 12px 28px;
        border: none;
        background: transparent;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        color: #64748b;
        border-radius: 30px;
        transition: all 0.3s ease;
      }

      .filter-tab:hover,
      .filter-tab.active {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }

      .filters-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .filter-item {
        position: relative;
        border-radius: 16px;
        overflow: hidden;
        cursor: pointer;
        aspect-ratio: 1;
        transition: all 0.4s ease;
      }

      .filter-item.hidden {
        transform: scale(0);
        opacity: 0;
        position: absolute;
      }

      .filter-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .filter-item:hover img {
        transform: scale(1.1);
      }

      .filter-item-content {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.9) 100%);
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 24px;
        color: white;
      }

      .filter-item-content h3 {
        font-size: 20px;
        font-weight: 600;
        margin: 0 0 4px 0;
      }

      .filter-item-content span {
        font-size: 14px;
        opacity: 0.8;
      }

      @media (max-width: 968px) {
        .filters-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .filters-grid {
          grid-template-columns: 1fr;
        }

        .portfolio-filters {
          padding: 60px 20px;
        }

        .filters-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      const filterTabs = document.querySelectorAll('.portfolio-filters .filter-tab');
      const filterItems = document.querySelectorAll('.portfolio-filters .filter-item');

      filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const filter = tab.dataset.filter;
          
          filterTabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          
          filterItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
              item.classList.remove('hidden');
              gsap.from(item, { 
                opacity: 0, 
                scale: 0.8, 
                duration: 0.4,
                ease: 'back.out(1.7)'
              });
            } else {
              item.classList.add('hidden');
            }
          });
        });
      });

      gsap.from('.filter-item', {
        opacity: 0,
        y: 40,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.portfolio-filters',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .filters-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .filters-grid { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .filters-grid { grid-template-columns: repeat(3, 1fr); } }'
    }
  }
};

// Helper functions
export function getPortfolioCount(): number {
  return Object.keys(advancedPortfolio).length;
}

export function getAllPortfolioVariants(): string[] {
  return Object.keys(advancedPortfolio);
}

export function getPortfolio(variant: string): PortfolioComponent | null {
  return advancedPortfolio[variant] || null;
}
