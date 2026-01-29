/**
 * Advanced Hero Components for Phase 2
 * 10 new hero variations with responsive design and GSAP animations
 */

export interface HeroComponent {
  html: string;
  css: string;
  js: string;
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const advancedHeroes: Record<string, HeroComponent> = {
  /**
   * Parallax Background Hero
   * Creates depth with background parallax scrolling effect
   */
  parallax: {
    html: `
      <section class="hero-parallax">
        <div class="hero-background" style="background-image: url({imageUrl})"></div>
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <h1 class="hero-title">{title}</h1>
          <p class="hero-subtitle">{subtitle}</p>
          <button class="hero-cta">{ctaText}</button>
        </div>
      </section>
    `,
    css: `
      .hero-parallax {
        position: relative;
        height: 100vh;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .hero-background {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 120%;
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
      }
      
      .hero-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.4);
      }
      
      .hero-content {
        position: relative;
        z-index: 10;
        text-align: center;
        color: white;
        padding: 2rem;
      }
      
      .hero-title {
        font-size: clamp(2rem, 8vw, 4.5rem);
        margin-bottom: 1rem;
        font-weight: 700;
        line-height: 1.2;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 3vw, 1.5rem);
        margin-bottom: 2rem;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
        font-weight: 300;
      }
      
      .hero-cta {
        padding: 0.875rem 2.5rem;
        font-size: 1rem;
        background: white;
        color: #000;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
      }
      
      .hero-cta:hover {
        transform: scale(1.05);
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
      }
      
      .hero-cta:active {
        transform: scale(0.98);
      }
      
      @media (max-width: 768px) {
        .hero-parallax {
          height: 70vh;
        }
        
        .hero-background {
          background-attachment: scroll;
        }
      }
    `,
    js: `
      gsap.registerPlugin(ScrollTrigger);
      
      gsap.to('.hero-background', {
        yPercent: 20,
        scrollTrigger: {
          trigger: '.hero-parallax',
          start: 'top top',
          end: 'bottom center',
          scrub: 1
        }
      });
      
      gsap.from('.hero-content', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: 0.2
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .hero-title { font-size: 1.75rem; } }',
      tablet: '@media (max-width: 768px) { .hero-title { font-size: 2.5rem; } }',
      desktop: '@media (min-width: 1024px) { .hero-background { background-attachment: fixed; } }'
    }
  },

  /**
   * Gradient Mesh Hero
   * Modern gradient background with mesh animation
   */
  gradientMesh: {
    html: `
      <section class="hero-gradient-mesh">
        <div class="gradient-blob gradient-blob-1"></div>
        <div class="gradient-blob gradient-blob-2"></div>
        <div class="gradient-blob gradient-blob-3"></div>
        <div class="hero-content">
          <h1 class="hero-title">{title}</h1>
          <p class="hero-subtitle">{subtitle}</p>
          <button class="hero-cta">{ctaText}</button>
        </div>
      </section>
    `,
    css: `
      .hero-gradient-mesh {
        position: relative;
        height: 100vh;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .gradient-blob {
        position: absolute;
        opacity: 0.7;
        mix-blend-mode: screen;
        border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
        animation: blob 8s infinite;
      }
      
      .gradient-blob-1 {
        width: 300px;
        height: 300px;
        background: linear-gradient(45deg, #ff6b6b, #ff8787);
        top: -100px;
        left: -100px;
        animation-delay: 0s;
      }
      
      .gradient-blob-2 {
        width: 250px;
        height: 250px;
        background: linear-gradient(45deg, #4ecdc4, #44a08d);
        top: 50%;
        right: -50px;
        animation-delay: 2s;
      }
      
      .gradient-blob-3 {
        width: 280px;
        height: 280px;
        background: linear-gradient(45deg, #f9ca24, #f0932b);
        bottom: -100px;
        left: 50%;
        animation-delay: 4s;
      }
      
      @keyframes blob {
        0%, 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        25% { border-radius: 20% 80% 80% 20% / 20% 60% 80% 40%; }
        50% { border-radius: 80% 20% 20% 80% / 80% 20% 40% 60%; }
        75% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
      }
      
      .hero-content {
        position: relative;
        z-index: 10;
        text-align: center;
        color: white;
        padding: 2rem;
      }
      
      .hero-title {
        font-size: clamp(2rem, 8vw, 4.5rem);
        margin-bottom: 1rem;
        font-weight: 700;
        line-height: 1.2;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 3vw, 1.5rem);
        margin-bottom: 2rem;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
        font-weight: 300;
      }
      
      .hero-cta {
        padding: 0.875rem 2.5rem;
        font-size: 1rem;
        background: white;
        color: #333;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
      }
      
      .hero-cta:hover {
        transform: translateY(-3px);
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
      }
    `,
    js: `
      gsap.from('.hero-content', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: 0.3
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .gradient-blob { width: 150px; height: 150px; } }',
      tablet: '@media (max-width: 768px) { .gradient-blob { opacity: 0.5; } }',
      desktop: '@media (min-width: 1024px) { .gradient-blob { opacity: 0.8; } }'
    }
  },

  /**
   * Video Background Hero
   * Full-screen video background with content overlay
   */
  videoBackground: {
    html: `
      <section class="hero-video">
        <video class="hero-video-bg" autoplay muted loop playsinline>
          <source src="{videoUrl}" type="video/mp4">
        </video>
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <h1 class="hero-title">{title}</h1>
          <p class="hero-subtitle">{subtitle}</p>
          <button class="hero-cta">{ctaText}</button>
        </div>
      </section>
    `,
    css: `
      .hero-video {
        position: relative;
        height: 100vh;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .hero-video-bg {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transform: translate(-50%, -50%);
      }
      
      .hero-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
      }
      
      .hero-content {
        position: relative;
        z-index: 10;
        text-align: center;
        color: white;
        padding: 2rem;
      }
      
      .hero-title {
        font-size: clamp(2rem, 8vw, 4.5rem);
        margin-bottom: 1rem;
        font-weight: 700;
        line-height: 1.2;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 3vw, 1.5rem);
        margin-bottom: 2rem;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      }
      
      .hero-cta {
        padding: 0.875rem 2.5rem;
        font-size: 1rem;
        background: white;
        color: #000;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
      }
      
      .hero-cta:hover {
        transform: scale(1.05);
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
      }
    `,
    js: `
      gsap.from('.hero-content', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: 0.2
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .hero-video { height: 70vh; } }',
      tablet: '@media (max-width: 768px) { .hero-overlay { background: rgba(0, 0, 0, 0.6); } }',
      desktop: '@media (min-width: 1024px) { .hero-overlay { background: rgba(0, 0, 0, 0.4); } }'
    }
  },

  /**
   * Split Screen Hero
   * Content on one side, image on the other
   */
  splitScreen: {
    html: `
      <section class="hero-split">
        <div class="hero-split-content">
          <h1 class="hero-title">{title}</h1>
          <p class="hero-subtitle">{subtitle}</p>
          <button class="hero-cta">{ctaText}</button>
        </div>
        <div class="hero-split-image" style="background-image: url({imageUrl})"></div>
      </section>
    `,
    css: `
      .hero-split {
        display: grid;
        grid-template-columns: 1fr 1fr;
        height: 100vh;
        align-items: center;
      }
      
      .hero-split-content {
        padding: 4rem;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      
      .hero-title {
        font-size: clamp(2rem, 5vw, 3.5rem);
        margin-bottom: 1rem;
        font-weight: 700;
        line-height: 1.2;
        color: #000;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 2vw, 1.25rem);
        margin-bottom: 2rem;
        color: #666;
        font-weight: 300;
      }
      
      .hero-cta {
        width: fit-content;
        padding: 0.875rem 2.5rem;
        font-size: 1rem;
        background: #000;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
      }
      
      .hero-cta:hover {
        background: #333;
        transform: translateX(5px);
      }
      
      .hero-split-image {
        height: 100%;
        background-size: cover;
        background-position: center;
      }
      
      @media (max-width: 768px) {
        .hero-split {
          grid-template-columns: 1fr;
          height: auto;
        }
        
        .hero-split-image {
          height: 400px;
        }
        
        .hero-split-content {
          padding: 2rem;
        }
      }
    `,
    js: `
      gsap.from('.hero-split-content', {
        x: -50,
        opacity: 0,
        duration: 0.8
      });
      
      gsap.from('.hero-split-image', {
        x: 50,
        opacity: 0,
        duration: 0.8
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .hero-split-content { padding: 1.5rem; } }',
      tablet: '@media (max-width: 768px) { .hero-split { grid-template-columns: 1fr; } }',
      desktop: '@media (min-width: 1024px) { .hero-split { grid-template-columns: 1.2fr 1fr; } }'
    }
  },

  /**
   * Animated Text Hero
   * Focus on large, animated typography
   */
  animatedText: {
    html: `
      <section class="hero-animated-text">
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="word">Transform</span>
            <span class="word">Your</span>
            <span class="word">Business</span>
          </h1>
          <p class="hero-subtitle">{subtitle}</p>
          <button class="hero-cta">{ctaText}</button>
        </div>
      </section>
    `,
    css: `
      .hero-animated-text {
        height: 100vh;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        color: white;
      }
      
      .hero-content {
        text-align: center;
        padding: 2rem;
      }
      
      .hero-title {
        font-size: clamp(2.5rem, 10vw, 5rem);
        font-weight: 700;
        line-height: 1.2;
        margin-bottom: 1.5rem;
      }
      
      .word {
        display: inline-block;
        margin: 0.25rem;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 3vw, 1.5rem);
        margin-bottom: 2rem;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
        font-weight: 300;
        opacity: 0.9;
      }
      
      .hero-cta {
        padding: 0.875rem 2.5rem;
        font-size: 1rem;
        background: white;
        color: #667eea;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
      }
      
      .hero-cta:hover {
        transform: translateY(-3px);
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
      }
    `,
    js: `
      gsap.staggerFrom(
        '.word',
        {
          opacity: 0,
          y: 50,
          duration: 0.6
        },
        0.1
      );
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .hero-title { font-size: 2rem; } }',
      tablet: '@media (max-width: 768px) { .hero-title { font-size: 2.5rem; } }',
      desktop: '@media (min-width: 1024px) { .hero-title { font-size: 4rem; } }'
    }
  },

  /**
   * Carousel Hero
   * Multiple slides rotating
   */
  carousel: {
    html: `
      <section class="hero-carousel">
        <div class="carousel-container">
          <div class="carousel-slide" style="background-image: url({imageUrl})">
            <div class="carousel-overlay"></div>
            <div class="carousel-content">
              <h1 class="hero-title">{title}</h1>
              <p class="hero-subtitle">{subtitle}</p>
            </div>
          </div>
        </div>
        <button class="carousel-prev">❮</button>
        <button class="carousel-next">❯</button>
      </section>
    `,
    css: `
      .hero-carousel {
        position: relative;
        height: 100vh;
        overflow: hidden;
      }
      
      .carousel-container {
        position: relative;
        width: 100%;
        height: 100%;
      }
      
      .carousel-slide {
        position: absolute;
        width: 100%;
        height: 100%;
        background-size: cover;
        background-position: center;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .carousel-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.4);
      }
      
      .carousel-content {
        position: relative;
        z-index: 10;
        text-align: center;
        color: white;
        padding: 2rem;
      }
      
      .hero-title {
        font-size: clamp(2rem, 8vw, 4rem);
        margin-bottom: 1rem;
        font-weight: 700;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 3vw, 1.5rem);
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      }
      
      .carousel-prev,
      .carousel-next {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        z-index: 20;
        background: rgba(255, 255, 255, 0.3);
        color: white;
        border: none;
        font-size: 2rem;
        padding: 1rem 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
      }
      
      .carousel-prev {
        left: 2rem;
      }
      
      .carousel-next {
        right: 2rem;
      }
      
      .carousel-prev:hover,
      .carousel-next:hover {
        background: rgba(255, 255, 255, 0.5);
      }
      
      @media (max-width: 768px) {
        .carousel-prev,
        .carousel-next {
          padding: 0.5rem 1rem;
          font-size: 1.5rem;
        }
      }
    `,
    js: `
      gsap.from('.carousel-content', {
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        delay: 0.2
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .carousel-prev, .carousel-next { font-size: 1.5rem; } }',
      tablet: '@media (max-width: 768px) { .hero-carousel { height: 70vh; } }',
      desktop: '@media (min-width: 1024px) { .hero-carousel { height: 100vh; } }'
    }
  },

  /**
   * Minimal Clean Hero
   * Simple, elegant design with focus on typography
   */
  minimal: {
    html: `
      <section class="hero-minimal">
        <h1 class="hero-title">{title}</h1>
        <p class="hero-subtitle">{subtitle}</p>
        <button class="hero-cta">{ctaText}</button>
      </section>
    `,
    css: `
      .hero-minimal {
        height: 100vh;
        background: #ffffff;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 2rem;
        text-align: center;
      }
      
      .hero-title {
        font-size: clamp(2rem, 8vw, 4.5rem);
        margin-bottom: 1rem;
        font-weight: 700;
        color: #000;
        line-height: 1.2;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 3vw, 1.5rem);
        margin-bottom: 2.5rem;
        max-width: 600px;
        color: #666;
        font-weight: 300;
      }
      
      .hero-cta {
        padding: 0.875rem 2.5rem;
        font-size: 1rem;
        background: #000;
        color: white;
        border: 2px solid #000;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
      }
      
      .hero-cta:hover {
        background: white;
        color: #000;
      }
    `,
    js: `
      gsap.from('.hero-title', {
        opacity: 0,
        y: 30,
        duration: 0.8
      });
      
      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2
      });
      
      gsap.from('.hero-cta', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.4
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .hero-minimal { height: 60vh; padding: 1rem; } }',
      tablet: '@media (max-width: 768px) { .hero-minimal { height: 70vh; } }',
      desktop: '@media (min-width: 1024px) { .hero-minimal { height: 100vh; } }'
    }
  },

  /**
   * Bold Asymmetric Hero
   * Modern asymmetric layout
   */
  asymmetric: {
    html: `
      <section class="hero-asymmetric">
        <div class="hero-shape"></div>
        <div class="hero-content">
          <h1 class="hero-title">{title}</h1>
          <p class="hero-subtitle">{subtitle}</p>
          <button class="hero-cta">{ctaText}</button>
        </div>
      </section>
    `,
    css: `
      .hero-asymmetric {
        position: relative;
        height: 100vh;
        background: #000;
        overflow: hidden;
      }
      
      .hero-shape {
        position: absolute;
        width: 800px;
        height: 800px;
        background: linear-gradient(135deg, #ff6b6b, #ff8787);
        border-radius: 0 0 400px 0;
        top: -200px;
        right: -200px;
      }
      
      .hero-content {
        position: relative;
        z-index: 10;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 4rem;
        color: white;
      }
      
      .hero-title {
        font-size: clamp(2.5rem, 8vw, 4.5rem);
        margin-bottom: 1rem;
        font-weight: 700;
        line-height: 1.2;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 3vw, 1.5rem);
        margin-bottom: 2rem;
        max-width: 500px;
        font-weight: 300;
      }
      
      .hero-cta {
        width: fit-content;
        padding: 0.875rem 2.5rem;
        font-size: 1rem;
        background: white;
        color: #000;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
      }
      
      .hero-cta:hover {
        transform: translateY(-3px);
        box-shadow: 0 15px 40px rgba(255, 255, 255, 0.1);
      }
      
      @media (max-width: 768px) {
        .hero-shape {
          width: 500px;
          height: 500px;
        }
      }
    `,
    js: `
      gsap.from('.hero-content', {
        opacity: 0,
        x: -50,
        duration: 0.8
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .hero-shape { width: 300px; height: 300px; } }',
      tablet: '@media (max-width: 768px) { .hero-asymmetric { height: 70vh; } }',
      desktop: '@media (min-width: 1024px) { .hero-shape { width: 800px; height: 800px; } }'
    }
  },

  /**
   * Floating Cards Hero
   * Multiple floating cards with depth
   */
  floatingCards: {
    html: `
      <section class="hero-floating-cards">
        <div class="card card-1">
          <h3>Feature 1</h3>
          <p>{feature1}</p>
        </div>
        <div class="card card-2">
          <h3>Feature 2</h3>
          <p>{feature2}</p>
        </div>
        <div class="card card-3">
          <h3>Feature 3</h3>
          <p>{feature3}</p>
        </div>
        <div class="hero-content">
          <h1 class="hero-title">{title}</h1>
          <p class="hero-subtitle">{subtitle}</p>
          <button class="hero-cta">{ctaText}</button>
        </div>
      </section>
    `,
    css: `
      .hero-floating-cards {
        position: relative;
        height: 100vh;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      
      .card {
        position: absolute;
        background: white;
        padding: 2rem;
        border-radius: 12px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        max-width: 250px;
      }
      
      .card h3 {
        margin: 0 0 0.5rem 0;
        color: #333;
        font-size: 1.25rem;
      }
      
      .card p {
        margin: 0;
        color: #666;
        font-size: 0.95rem;
      }
      
      .card-1 {
        top: 10%;
        left: 5%;
        animation: float 6s ease-in-out infinite;
      }
      
      .card-2 {
        top: 50%;
        right: 5%;
        animation: float 7s ease-in-out infinite 0.5s;
      }
      
      .card-3 {
        bottom: 10%;
        left: 50%;
        transform: translateX(-50%);
        animation: float 8s ease-in-out infinite 1s;
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      
      .hero-content {
        position: relative;
        z-index: 10;
        text-align: center;
        color: white;
      }
      
      .hero-title {
        font-size: clamp(2rem, 8vw, 4rem);
        margin-bottom: 1rem;
        font-weight: 700;
      }
      
      .hero-subtitle {
        font-size: clamp(1rem, 3vw, 1.5rem);
        margin-bottom: 2rem;
        max-width: 600px;
      }
      
      .hero-cta {
        padding: 0.875rem 2.5rem;
        font-size: 1rem;
        background: white;
        color: #667eea;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
      }
      
      .hero-cta:hover {
        transform: scale(1.05);
      }
      
      @media (max-width: 768px) {
        .card {
          max-width: 150px;
          padding: 1.5rem 1rem;
        }
        
        .card p {
          display: none;
        }
      }
    `,
    js: `
      gsap.from('.hero-content', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: 0.3
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .card { display: none; } }',
      tablet: '@media (max-width: 768px) { .card { max-width: 150px; } }',
      desktop: '@media (min-width: 1024px) { .card { max-width: 250px; } }'
    }
  },

  /**
   * Featured Hero
   * Large featured image with overlay content
   */
  featured: {
    html: `
      <section class="hero-featured">
        <img src="{imageUrl}" alt="Featured" class="hero-featured-image">
        <div class="hero-featured-overlay"></div>
        <div class="hero-featured-content">
          <div class="hero-featured-badge">{badge}</div>
          <h1 class="hero-featured-title">{title}</h1>
          <p class="hero-featured-subtitle">{subtitle}</p>
          <button class="hero-featured-cta">{ctaText}</button>
        </div>
      </section>
    `,
    css: `
      .hero-featured {
        position: relative;
        height: 600px;
        overflow: hidden;
      }

      .hero-featured-image {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .hero-featured-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 100%);
      }

      .hero-featured-content {
        position: relative;
        z-index: 2;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 60px 40px;
        color: white;
      }

      .hero-featured-badge {
        display: inline-block;
        background: rgba(255,255,255,0.2);
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        margin-bottom: 20px;
        width: fit-content;
        backdrop-filter: blur(10px);
      }

      .hero-featured-title {
        font-size: 56px;
        font-weight: 700;
        margin: 0 0 16px 0;
        line-height: 1.2;
      }

      .hero-featured-subtitle {
        font-size: 18px;
        margin: 0 0 30px 0;
        opacity: 0.95;
        max-width: 500px;
      }

      .hero-featured-cta {
        background: white;
        color: #1a1a1a;
        border: none;
        padding: 14px 32px;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        width: fit-content;
        transition: all 0.3s ease;
      }

      .hero-featured-cta:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      }

      @media (max-width: 768px) {
        .hero-featured {
          height: 400px;
        }

        .hero-featured-title {
          font-size: 36px;
        }

        .hero-featured-subtitle {
          font-size: 16px;
        }

        .hero-featured-content {
          padding: 40px 24px;
        }
      }

      @media (max-width: 480px) {
        .hero-featured {
          height: 300px;
        }

        .hero-featured-title {
          font-size: 24px;
        }

        .hero-featured-subtitle {
          font-size: 14px;
        }

        .hero-featured-content {
          padding: 24px 16px;
          justify-content: center;
        }

        .hero-featured-badge {
          font-size: 10px;
        }
      }
    `,
    js: `
      gsap.from('.hero-featured-badge', {
        opacity: 0,
        y: -10,
        duration: 0.6,
        delay: 0.1
      });

      gsap.from('.hero-featured-title', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.2
      });

      gsap.from('.hero-featured-subtitle', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.3
      });

      gsap.from('.hero-featured-cta', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.4
      });
    `,
    responsive: {
      mobile: '@media (max-width: 480px) { .hero-featured { height: 300px; } }',
      tablet: '@media (max-width: 768px) { .hero-featured { height: 400px; } }',
      desktop: '@media (min-width: 1024px) { .hero-featured { height: 600px; } }'
    }
  }
};

/**
 * Get total number of hero variations
 */
export function getHeroCount(): number {
  return Object.keys(advancedHeroes).length;
}

/**
 * Get all hero variants as array
 */
export function getAllHeroVariants(): string[] {
  return Object.keys(advancedHeroes);
}

/**
 * Get specific hero by variant name
 */
export function getHero(variant: string): HeroComponent | null {
  return advancedHeroes[variant] || null;
}
