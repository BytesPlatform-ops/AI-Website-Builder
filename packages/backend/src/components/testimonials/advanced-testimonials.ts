/**
 * Advanced Testimonial Components - Phase 2 Week 1
 * 8 different testimonial layouts for various industries
 */

export interface TestimonialComponent {
  html: string;
  css: string;
  js: string;
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const advancedTestimonials: Record<string, TestimonialComponent> = {
  /**
   * Cards - Simple testimonial cards
   */
  cards: {
    html: `
      <section class="testimonials-cards">
        <div class="testimonials-header">
          <h2 class="testimonials-title">{sectionTitle}</h2>
          <p class="testimonials-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="testimonials-grid">
          <div class="testimonial-card">
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-text">"{testimonial1Text}"</p>
            <div class="testimonial-author">
              <img src="{author1Image}" alt="{author1Name}" class="author-image">
              <div class="author-info">
                <span class="author-name">{author1Name}</span>
                <span class="author-role">{author1Role}</span>
              </div>
            </div>
          </div>
          <div class="testimonial-card">
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-text">"{testimonial2Text}"</p>
            <div class="testimonial-author">
              <img src="{author2Image}" alt="{author2Name}" class="author-image">
              <div class="author-info">
                <span class="author-name">{author2Name}</span>
                <span class="author-role">{author2Role}</span>
              </div>
            </div>
          </div>
          <div class="testimonial-card">
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-text">"{testimonial3Text}"</p>
            <div class="testimonial-author">
              <img src="{author3Image}" alt="{author3Name}" class="author-image">
              <div class="author-info">
                <span class="author-name">{author3Name}</span>
                <span class="author-role">{author3Role}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .testimonials-cards {
        padding: 80px 40px;
        background: #f8fafc;
      }

      .testimonials-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .testimonials-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .testimonials-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .testimonials-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .testimonial-card {
        background: white;
        padding: 40px;
        border-radius: 16px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      .testimonial-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 40px rgba(0,0,0,0.15);
      }

      .testimonial-rating {
        color: #fbbf24;
        font-size: 18px;
        margin-bottom: 20px;
      }

      .testimonial-text {
        font-size: 16px;
        line-height: 1.8;
        color: #475569;
        margin: 0 0 24px 0;
        font-style: italic;
      }

      .testimonial-author {
        display: flex;
        align-items: center;
        gap: 16px;
      }

      .author-image {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        object-fit: cover;
      }

      .author-info {
        display: flex;
        flex-direction: column;
      }

      .author-name {
        font-weight: 600;
        color: #1a1a2e;
        font-size: 16px;
      }

      .author-role {
        font-size: 14px;
        color: #64748b;
      }

      @media (max-width: 968px) {
        .testimonials-grid {
          grid-template-columns: 1fr;
          max-width: 500px;
        }
      }

      @media (max-width: 480px) {
        .testimonials-cards {
          padding: 60px 20px;
        }

        .testimonials-title {
          font-size: 32px;
        }

        .testimonial-card {
          padding: 30px;
        }
      }
    `,
    js: `
      gsap.from('.testimonial-card', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.testimonials-cards',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .testimonials-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .testimonials-grid { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .testimonials-grid { grid-template-columns: repeat(3, 1fr); } }'
    }
  },

  /**
   * Carousel - Sliding testimonials
   */
  carousel: {
    html: `
      <section class="testimonials-carousel">
        <div class="carousel-inner">
          <div class="testimonials-carousel-header">
            <h2 class="testimonials-carousel-title">{sectionTitle}</h2>
            <p class="testimonials-carousel-subtitle">{sectionSubtitle}</p>
          </div>
          <div class="testimonials-carousel-container">
            <button class="carousel-nav prev-btn">←</button>
            <div class="carousel-slides">
              <div class="carousel-slide active">
                <div class="big-quote">"</div>
                <p class="carousel-testimonial-text">{testimonial1Text}</p>
                <div class="carousel-author">
                  <img src="{author1Image}" alt="{author1Name}">
                  <div>
                    <strong>{author1Name}</strong>
                    <span>{author1Role}</span>
                  </div>
                </div>
              </div>
              <div class="carousel-slide">
                <div class="big-quote">"</div>
                <p class="carousel-testimonial-text">{testimonial2Text}</p>
                <div class="carousel-author">
                  <img src="{author2Image}" alt="{author2Name}">
                  <div>
                    <strong>{author2Name}</strong>
                    <span>{author2Role}</span>
                  </div>
                </div>
              </div>
              <div class="carousel-slide">
                <div class="big-quote">"</div>
                <p class="carousel-testimonial-text">{testimonial3Text}</p>
                <div class="carousel-author">
                  <img src="{author3Image}" alt="{author3Name}">
                  <div>
                    <strong>{author3Name}</strong>
                    <span>{author3Role}</span>
                  </div>
                </div>
              </div>
            </div>
            <button class="carousel-nav next-btn">→</button>
          </div>
          <div class="carousel-dots">
            <span class="dot active"></span>
            <span class="dot"></span>
            <span class="dot"></span>
          </div>
        </div>
      </section>
    `,
    css: `
      .testimonials-carousel {
        padding: 100px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }

      .carousel-inner {
        max-width: 800px;
        margin: 0 auto;
      }

      .testimonials-carousel-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .testimonials-carousel-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .testimonials-carousel-subtitle {
        font-size: 18px;
        opacity: 0.9;
        margin: 0;
      }

      .testimonials-carousel-container {
        display: flex;
        align-items: center;
        gap: 30px;
      }

      .carousel-nav {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
        flex-shrink: 0;
      }

      .carousel-nav:hover {
        background: rgba(255,255,255,0.3);
      }

      .carousel-slides {
        flex: 1;
        position: relative;
        min-height: 250px;
      }

      .carousel-slide {
        position: absolute;
        inset: 0;
        opacity: 0;
        transition: opacity 0.5s ease;
        text-align: center;
      }

      .carousel-slide.active {
        opacity: 1;
      }

      .big-quote {
        font-size: 80px;
        line-height: 1;
        opacity: 0.3;
        font-family: Georgia, serif;
      }

      .carousel-testimonial-text {
        font-size: 22px;
        line-height: 1.7;
        margin: 0 0 30px 0;
        font-style: italic;
      }

      .carousel-author {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 16px;
      }

      .carousel-author img {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        object-fit: cover;
        border: 3px solid rgba(255,255,255,0.3);
      }

      .carousel-author strong {
        display: block;
        font-size: 18px;
      }

      .carousel-author span {
        font-size: 14px;
        opacity: 0.8;
      }

      .carousel-dots {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-top: 40px;
      }

      .dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: rgba(255,255,255,0.3);
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .dot.active {
        background: white;
        transform: scale(1.2);
      }

      @media (max-width: 768px) {
        .carousel-nav {
          display: none;
        }

        .carousel-testimonial-text {
          font-size: 18px;
        }

        .testimonials-carousel {
          padding: 60px 20px;
        }

        .testimonials-carousel-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      const slides = document.querySelectorAll('.testimonials-carousel .carousel-slide');
      const dots = document.querySelectorAll('.testimonials-carousel .dot');
      const prevBtn = document.querySelector('.testimonials-carousel .prev-btn');
      const nextBtn = document.querySelector('.testimonials-carousel .next-btn');
      let currentSlide = 0;

      function showSlide(index) {
        if (index >= slides.length) index = 0;
        if (index < 0) index = slides.length - 1;
        
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
      }

      if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
      }

      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => showSlide(i));
      });

      setInterval(() => showSlide(currentSlide + 1), 5000);
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .carousel-testimonial-text { font-size: 16px; } }',
      tablet: '@media (max-width: 768px) { .carousel-nav { display: none; } }',
      desktop: '@media (min-width: 1024px) { .carousel-testimonial-text { font-size: 22px; } }'
    }
  },

  /**
   * Quotes - Large quote style
   */
  quotes: {
    html: `
      <section class="testimonials-quotes">
        <div class="quotes-container">
          <div class="quote-main">
            <div class="quote-icon">"</div>
            <blockquote class="quote-text">{testimonial1Text}</blockquote>
            <div class="quote-author">
              <img src="{author1Image}" alt="{author1Name}">
              <div class="quote-author-info">
                <strong>{author1Name}</strong>
                <span>{author1Role}, {author1Company}</span>
              </div>
            </div>
          </div>
          <div class="quote-side-list">
            <div class="quote-side">
              <p>"{testimonial2Text}"</p>
              <span class="quote-side-author">— {author2Name}</span>
            </div>
            <div class="quote-side">
              <p>"{testimonial3Text}"</p>
              <span class="quote-side-author">— {author3Name}</span>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .testimonials-quotes {
        padding: 80px 40px;
        background: #1a1a2e;
        color: white;
      }

      .quotes-container {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 60px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .quote-main {
        padding: 60px;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%);
        border-radius: 24px;
        position: relative;
      }

      .quote-icon {
        font-size: 120px;
        font-family: Georgia, serif;
        color: #667eea;
        opacity: 0.5;
        position: absolute;
        top: 20px;
        left: 30px;
        line-height: 1;
      }

      .quote-text {
        font-size: 28px;
        line-height: 1.6;
        margin: 0 0 40px 0;
        position: relative;
        z-index: 1;
      }

      .quote-author {
        display: flex;
        align-items: center;
        gap: 20px;
      }

      .quote-author img {
        width: 70px;
        height: 70px;
        border-radius: 50%;
        object-fit: cover;
        border: 3px solid #667eea;
      }

      .quote-author-info strong {
        display: block;
        font-size: 20px;
        margin-bottom: 4px;
      }

      .quote-author-info span {
        font-size: 14px;
        opacity: 0.7;
      }

      .quote-side-list {
        display: flex;
        flex-direction: column;
        gap: 30px;
      }

      .quote-side {
        padding: 30px;
        background: rgba(255,255,255,0.05);
        border-radius: 16px;
        border-left: 3px solid #667eea;
      }

      .quote-side p {
        font-size: 16px;
        line-height: 1.7;
        margin: 0 0 16px 0;
        font-style: italic;
      }

      .quote-side-author {
        font-size: 14px;
        color: #667eea;
        font-weight: 600;
      }

      @media (max-width: 968px) {
        .quotes-container {
          grid-template-columns: 1fr;
        }

        .quote-text {
          font-size: 22px;
        }

        .quote-main {
          padding: 40px;
        }
      }

      @media (max-width: 480px) {
        .testimonials-quotes {
          padding: 60px 20px;
        }

        .quote-text {
          font-size: 18px;
        }

        .quote-icon {
          font-size: 80px;
        }
      }
    `,
    js: `
      gsap.from('.quote-main', {
        opacity: 0,
        x: -50,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.testimonials-quotes',
          start: 'top 80%'
        }
      });

      gsap.from('.quote-side', {
        opacity: 0,
        x: 50,
        duration: 0.6,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.testimonials-quotes',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .quotes-container { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .quotes-container { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .quotes-container { grid-template-columns: 2fr 1fr; } }'
    }
  },

  /**
   * Video Testimonials
   */
  video: {
    html: `
      <section class="testimonials-video">
        <div class="video-header">
          <h2 class="video-title">{sectionTitle}</h2>
          <p class="video-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="video-grid">
          <div class="video-card main">
            <div class="video-thumbnail">
              <img src="{video1Thumbnail}" alt="{author1Name}">
              <button class="play-btn">▶</button>
            </div>
            <div class="video-info">
              <h3>{author1Name}</h3>
              <span>{author1Role}</span>
              <p>"{testimonial1Text}"</p>
            </div>
          </div>
          <div class="video-card">
            <div class="video-thumbnail">
              <img src="{video2Thumbnail}" alt="{author2Name}">
              <button class="play-btn">▶</button>
            </div>
            <div class="video-info">
              <h3>{author2Name}</h3>
              <span>{author2Role}</span>
            </div>
          </div>
          <div class="video-card">
            <div class="video-thumbnail">
              <img src="{video3Thumbnail}" alt="{author3Name}">
              <button class="play-btn">▶</button>
            </div>
            <div class="video-info">
              <h3>{author3Name}</h3>
              <span>{author3Role}</span>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .testimonials-video {
        padding: 80px 40px;
        background: #ffffff;
      }

      .video-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .video-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .video-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .video-grid {
        display: grid;
        grid-template-columns: 2fr 1fr;
        grid-template-rows: 1fr 1fr;
        gap: 20px;
        max-width: 1000px;
        margin: 0 auto;
      }

      .video-card {
        background: #f8fafc;
        border-radius: 16px;
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.3s ease;
      }

      .video-card:hover {
        transform: scale(1.02);
      }

      .video-card.main {
        grid-row: span 2;
      }

      .video-thumbnail {
        position: relative;
        overflow: hidden;
      }

      .video-thumbnail img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .video-card.main .video-thumbnail {
        height: 300px;
      }

      .video-card:not(.main) .video-thumbnail {
        height: 150px;
      }

      .play-btn {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: rgba(255,255,255,0.95);
        border: none;
        font-size: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
      }

      .video-card.main .play-btn {
        width: 80px;
        height: 80px;
        font-size: 24px;
      }

      .play-btn:hover {
        transform: translate(-50%, -50%) scale(1.1);
        background: #667eea;
        color: white;
      }

      .video-info {
        padding: 24px;
      }

      .video-info h3 {
        font-size: 18px;
        font-weight: 600;
        margin: 0 0 4px 0;
        color: #1a1a2e;
      }

      .video-info span {
        font-size: 14px;
        color: #667eea;
      }

      .video-info p {
        font-size: 14px;
        color: #64748b;
        margin: 16px 0 0 0;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .video-grid {
          grid-template-columns: 1fr;
          grid-template-rows: auto;
        }

        .video-card.main {
          grid-row: auto;
        }

        .video-card.main .video-thumbnail {
          height: 250px;
        }

        .testimonials-video {
          padding: 60px 20px;
        }

        .video-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.video-card', {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.testimonials-video',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .video-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 768px) { .video-grid { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .video-grid { grid-template-columns: 2fr 1fr; } }'
    }
  },

  /**
   * Grid - Masonry style grid
   */
  grid: {
    html: `
      <section class="testimonials-masonry">
        <div class="masonry-header">
          <h2 class="masonry-title">{sectionTitle}</h2>
          <p class="masonry-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="masonry-grid">
          <div class="masonry-item tall">
            <p class="masonry-text">"{testimonial1Text}"</p>
            <div class="masonry-author">
              <img src="{author1Image}" alt="{author1Name}">
              <span>{author1Name}</span>
            </div>
          </div>
          <div class="masonry-item">
            <p class="masonry-text">"{testimonial2Text}"</p>
            <div class="masonry-author">
              <img src="{author2Image}" alt="{author2Name}">
              <span>{author2Name}</span>
            </div>
          </div>
          <div class="masonry-item">
            <p class="masonry-text">"{testimonial3Text}"</p>
            <div class="masonry-author">
              <img src="{author3Image}" alt="{author3Name}">
              <span>{author3Name}</span>
            </div>
          </div>
          <div class="masonry-item wide">
            <p class="masonry-text">"{testimonial4Text}"</p>
            <div class="masonry-author">
              <img src="{author4Image}" alt="{author4Name}">
              <span>{author4Name}</span>
            </div>
          </div>
          <div class="masonry-item">
            <p class="masonry-text">"{testimonial5Text}"</p>
            <div class="masonry-author">
              <img src="{author5Image}" alt="{author5Name}">
              <span>{author5Name}</span>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .testimonials-masonry {
        padding: 80px 40px;
        background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
      }

      .masonry-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .masonry-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .masonry-subtitle {
        font-size: 18px;
        color: #64748b;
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
        background: white;
        padding: 30px;
        border-radius: 16px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        transition: transform 0.3s ease;
      }

      .masonry-item:hover {
        transform: translateY(-5px);
      }

      .masonry-item.tall {
        grid-row: span 2;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .masonry-item.wide {
        grid-column: span 2;
      }

      .masonry-text {
        font-size: 16px;
        line-height: 1.7;
        color: #475569;
        margin: 0 0 20px 0;
        font-style: italic;
      }

      .masonry-item.tall .masonry-text {
        font-size: 20px;
      }

      .masonry-author {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .masonry-author img {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        object-fit: cover;
      }

      .masonry-author span {
        font-weight: 600;
        color: #1a1a2e;
        font-size: 14px;
      }

      @media (max-width: 968px) {
        .masonry-grid {
          grid-template-columns: 1fr 1fr;
        }

        .masonry-item.tall {
          grid-row: auto;
        }

        .masonry-item.wide {
          grid-column: span 2;
        }
      }

      @media (max-width: 600px) {
        .masonry-grid {
          grid-template-columns: 1fr;
        }

        .masonry-item.wide {
          grid-column: auto;
        }

        .testimonials-masonry {
          padding: 60px 20px;
        }

        .masonry-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.masonry-item', {
        opacity: 0,
        y: 30,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.testimonials-masonry',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .masonry-grid { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .masonry-grid { grid-template-columns: 1fr 1fr; } }',
      desktop: '@media (min-width: 1024px) { .masonry-grid { grid-template-columns: repeat(3, 1fr); } }'
    }
  },

  /**
   * Slider - Horizontal scroll
   */
  slider: {
    html: `
      <section class="testimonials-slider">
        <div class="slider-header-section">
          <h2 class="slider-section-title">{sectionTitle}</h2>
          <p class="slider-section-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="slider-wrapper">
          <div class="testimonial-slides-track">
            <div class="testimonial-slide-item">
              <div class="stars">★★★★★</div>
              <p>"{testimonial1Text}"</p>
              <div class="slide-author">
                <img src="{author1Image}" alt="{author1Name}">
                <div>
                  <strong>{author1Name}</strong>
                  <span>{author1Role}</span>
                </div>
              </div>
            </div>
            <div class="testimonial-slide-item">
              <div class="stars">★★★★★</div>
              <p>"{testimonial2Text}"</p>
              <div class="slide-author">
                <img src="{author2Image}" alt="{author2Name}">
                <div>
                  <strong>{author2Name}</strong>
                  <span>{author2Role}</span>
                </div>
              </div>
            </div>
            <div class="testimonial-slide-item">
              <div class="stars">★★★★★</div>
              <p>"{testimonial3Text}"</p>
              <div class="slide-author">
                <img src="{author3Image}" alt="{author3Name}">
                <div>
                  <strong>{author3Name}</strong>
                  <span>{author3Role}</span>
                </div>
              </div>
            </div>
            <div class="testimonial-slide-item">
              <div class="stars">★★★★★</div>
              <p>"{testimonial4Text}"</p>
              <div class="slide-author">
                <img src="{author4Image}" alt="{author4Name}">
                <div>
                  <strong>{author4Name}</strong>
                  <span>{author4Role}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .testimonials-slider {
        padding: 80px 0;
        background: #1a1a2e;
        color: white;
        overflow: hidden;
      }

      .slider-header-section {
        text-align: center;
        margin-bottom: 60px;
        padding: 0 40px;
      }

      .slider-section-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }

      .slider-section-subtitle {
        font-size: 18px;
        opacity: 0.8;
        margin: 0;
      }

      .slider-wrapper {
        overflow: hidden;
        padding: 20px 0;
      }

      .testimonial-slides-track {
        display: flex;
        gap: 30px;
        animation: slide 30s linear infinite;
        width: max-content;
      }

      @keyframes slide {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }

      .testimonial-slides-track:hover {
        animation-play-state: paused;
      }

      .testimonial-slide-item {
        min-width: 350px;
        background: rgba(255,255,255,0.05);
        padding: 30px;
        border-radius: 16px;
        backdrop-filter: blur(10px);
      }

      .stars {
        color: #fbbf24;
        font-size: 18px;
        margin-bottom: 16px;
      }

      .testimonial-slide-item p {
        font-size: 16px;
        line-height: 1.7;
        margin: 0 0 20px 0;
        font-style: italic;
        opacity: 0.9;
      }

      .slide-author {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .slide-author img {
        width: 45px;
        height: 45px;
        border-radius: 50%;
        object-fit: cover;
      }

      .slide-author strong {
        display: block;
        font-size: 15px;
      }

      .slide-author span {
        font-size: 13px;
        opacity: 0.7;
      }

      @media (max-width: 768px) {
        .testimonial-slide-item {
          min-width: 300px;
        }

        .testimonials-slider {
          padding: 60px 0;
        }

        .slider-section-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      // Auto-scrolling is handled by CSS animation
      gsap.from('.slider-header-section', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.testimonials-slider',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .testimonial-slide-item { min-width: 280px; } }',
      tablet: '@media (max-width: 768px) { .testimonial-slide-item { min-width: 300px; } }',
      desktop: '@media (min-width: 1024px) { .testimonial-slide-item { min-width: 350px; } }'
    }
  },

  /**
   * Featured - Single featured testimonial
   */
  featured: {
    html: `
      <section class="testimonials-featured">
        <div class="featured-container">
          <div class="featured-image">
            <img src="{author1Image}" alt="{author1Name}">
          </div>
          <div class="featured-content">
            <div class="featured-quote">"</div>
            <blockquote class="featured-text">{testimonial1Text}</blockquote>
            <div class="featured-author">
              <strong>{author1Name}</strong>
              <span>{author1Role}</span>
              <span class="featured-company">{author1Company}</span>
            </div>
            <div class="featured-logos">
              <img src="{logo1}" alt="Client">
              <img src="{logo2}" alt="Client">
              <img src="{logo3}" alt="Client">
              <img src="{logo4}" alt="Client">
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .testimonials-featured {
        padding: 100px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }

      .featured-container {
        display: grid;
        grid-template-columns: 400px 1fr;
        gap: 80px;
        max-width: 1200px;
        margin: 0 auto;
        align-items: center;
      }

      .featured-image {
        position: relative;
      }

      .featured-image img {
        width: 100%;
        height: 500px;
        object-fit: cover;
        border-radius: 24px;
        box-shadow: 0 30px 60px rgba(0,0,0,0.3);
      }

      .featured-image::before {
        content: '';
        position: absolute;
        inset: 20px -20px -20px 20px;
        background: rgba(255,255,255,0.1);
        border-radius: 24px;
        z-index: -1;
      }

      .featured-content {
        position: relative;
      }

      .featured-quote {
        font-size: 150px;
        font-family: Georgia, serif;
        opacity: 0.2;
        position: absolute;
        top: -80px;
        left: -20px;
        line-height: 1;
      }

      .featured-text {
        font-size: 28px;
        line-height: 1.6;
        margin: 0 0 40px 0;
        position: relative;
        z-index: 1;
      }

      .featured-author {
        margin-bottom: 40px;
      }

      .featured-author strong {
        display: block;
        font-size: 24px;
        margin-bottom: 8px;
      }

      .featured-author span {
        font-size: 16px;
        opacity: 0.8;
      }

      .featured-company {
        display: block;
        margin-top: 4px;
      }

      .featured-logos {
        display: flex;
        gap: 30px;
        align-items: center;
        padding-top: 40px;
        border-top: 1px solid rgba(255,255,255,0.2);
      }

      .featured-logos img {
        height: 30px;
        opacity: 0.6;
        filter: brightness(0) invert(1);
        transition: opacity 0.3s ease;
      }

      .featured-logos img:hover {
        opacity: 1;
      }

      @media (max-width: 968px) {
        .featured-container {
          grid-template-columns: 1fr;
          gap: 40px;
        }

        .featured-image img {
          height: 400px;
        }

        .featured-text {
          font-size: 22px;
        }

        .featured-image::before {
          display: none;
        }
      }

      @media (max-width: 600px) {
        .testimonials-featured {
          padding: 60px 20px;
        }

        .featured-text {
          font-size: 18px;
        }

        .featured-image img {
          height: 300px;
        }

        .featured-logos {
          flex-wrap: wrap;
          gap: 20px;
        }
      }
    `,
    js: `
      gsap.from('.featured-image', {
        opacity: 0,
        x: -50,
        duration: 1,
        scrollTrigger: {
          trigger: '.testimonials-featured',
          start: 'top 80%'
        }
      });

      gsap.from('.featured-content', {
        opacity: 0,
        x: 50,
        duration: 1,
        delay: 0.2,
        scrollTrigger: {
          trigger: '.testimonials-featured',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .featured-container { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .featured-container { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .featured-container { grid-template-columns: 400px 1fr; } }'
    }
  },

  /**
   * Wall - Social proof wall
   */
  wall: {
    html: `
      <section class="testimonials-wall">
        <div class="wall-header">
          <h2 class="wall-title">{sectionTitle}</h2>
          <p class="wall-subtitle">{sectionSubtitle}</p>
        </div>
        <div class="wall-columns">
          <div class="wall-column">
            <div class="wall-item twitter">
              <div class="wall-item-header">
                <img src="{author1Image}" alt="{author1Name}">
                <div>
                  <strong>{author1Name}</strong>
                  <span>@{author1Handle}</span>
                </div>
                <span class="social-icon">🐦</span>
              </div>
              <p>{testimonial1Text}</p>
            </div>
            <div class="wall-item linkedin">
              <div class="wall-item-header">
                <img src="{author2Image}" alt="{author2Name}">
                <div>
                  <strong>{author2Name}</strong>
                  <span>{author2Role}</span>
                </div>
                <span class="social-icon">💼</span>
              </div>
              <p>{testimonial2Text}</p>
            </div>
          </div>
          <div class="wall-column">
            <div class="wall-item">
              <div class="wall-item-header">
                <img src="{author3Image}" alt="{author3Name}">
                <div>
                  <strong>{author3Name}</strong>
                  <span>{author3Role}</span>
                </div>
              </div>
              <p>{testimonial3Text}</p>
              <div class="wall-rating">★★★★★</div>
            </div>
            <div class="wall-item twitter">
              <div class="wall-item-header">
                <img src="{author4Image}" alt="{author4Name}">
                <div>
                  <strong>{author4Name}</strong>
                  <span>@{author4Handle}</span>
                </div>
                <span class="social-icon">🐦</span>
              </div>
              <p>{testimonial4Text}</p>
            </div>
          </div>
          <div class="wall-column">
            <div class="wall-item linkedin">
              <div class="wall-item-header">
                <img src="{author5Image}" alt="{author5Name}">
                <div>
                  <strong>{author5Name}</strong>
                  <span>{author5Role}</span>
                </div>
                <span class="social-icon">💼</span>
              </div>
              <p>{testimonial5Text}</p>
            </div>
            <div class="wall-item">
              <div class="wall-item-header">
                <img src="{author6Image}" alt="{author6Name}">
                <div>
                  <strong>{author6Name}</strong>
                  <span>{author6Role}</span>
                </div>
              </div>
              <p>{testimonial6Text}</p>
              <div class="wall-rating">★★★★★</div>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .testimonials-wall {
        padding: 80px 40px;
        background: #f8fafc;
      }

      .wall-header {
        text-align: center;
        margin-bottom: 60px;
      }

      .wall-title {
        font-size: 42px;
        font-weight: 700;
        margin: 0 0 16px 0;
        color: #1a1a2e;
      }

      .wall-subtitle {
        font-size: 18px;
        color: #64748b;
        margin: 0;
      }

      .wall-columns {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .wall-column {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .wall-item {
        background: white;
        padding: 24px;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.06);
        transition: transform 0.3s ease;
      }

      .wall-item:hover {
        transform: translateY(-4px);
      }

      .wall-item.twitter {
        border-left: 3px solid #1da1f2;
      }

      .wall-item.linkedin {
        border-left: 3px solid #0077b5;
      }

      .wall-item-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 16px;
      }

      .wall-item-header img {
        width: 45px;
        height: 45px;
        border-radius: 50%;
        object-fit: cover;
      }

      .wall-item-header strong {
        display: block;
        font-size: 15px;
        color: #1a1a2e;
      }

      .wall-item-header span {
        font-size: 13px;
        color: #64748b;
      }

      .social-icon {
        margin-left: auto;
        font-size: 18px;
      }

      .wall-item p {
        font-size: 14px;
        line-height: 1.7;
        color: #475569;
        margin: 0;
      }

      .wall-rating {
        color: #fbbf24;
        margin-top: 16px;
        font-size: 14px;
      }

      @media (max-width: 968px) {
        .wall-columns {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 600px) {
        .wall-columns {
          grid-template-columns: 1fr;
        }

        .testimonials-wall {
          padding: 60px 20px;
        }

        .wall-title {
          font-size: 32px;
        }
      }
    `,
    js: `
      gsap.from('.wall-item', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.testimonials-wall',
          start: 'top 80%'
        }
      });
    `,
    responsive: {
      mobile: '@media (max-width: 600px) { .wall-columns { grid-template-columns: 1fr; } }',
      tablet: '@media (max-width: 968px) { .wall-columns { grid-template-columns: repeat(2, 1fr); } }',
      desktop: '@media (min-width: 1024px) { .wall-columns { grid-template-columns: repeat(3, 1fr); } }'
    }
  }
};

// Helper functions
export function getTestimonialCount(): number {
  return Object.keys(advancedTestimonials).length;
}

export function getAllTestimonialVariants(): string[] {
  return Object.keys(advancedTestimonials);
}

export function getTestimonial(variant: string): TestimonialComponent | null {
  return advancedTestimonials[variant] || null;
}
