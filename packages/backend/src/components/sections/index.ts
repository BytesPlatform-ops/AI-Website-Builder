/**
 * Premium Section Components
 * Reusable sections with scroll animations
 */

export interface SectionConfig {
  primaryColor: string;
  accentColor: string;
  darkMode?: boolean;
}

/**
 * Animated Services Section
 */
export function generateServicesSection(
  services: { title: string; description: string; icon?: string }[],
  config: SectionConfig
): { html: string; css: string; js: string } {
  const servicesHTML = services.map((service, index) => `
    <div class="service-card" data-scroll-animate="fadeInUp" style="--delay: ${index * 0.1}s">
      <div class="service-number">${String(index + 1).padStart(2, '0')}</div>
      ${service.icon ? `<div class="service-icon">${service.icon}</div>` : ''}
      <h3 class="service-title">${service.title}</h3>
      <p class="service-description">${service.description}</p>
      <div class="service-arrow">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M7 17L17 7M17 7H7M17 7V17"/>
        </svg>
      </div>
    </div>
  `).join('\n');

  const html = `
    <section class="section section-services" id="services">
      <div class="container">
        <div class="section-header" data-scroll-animate="fadeInUp">
          <span class="section-label">Services</span>
          <h2 class="section-title">What We Offer</h2>
        </div>
        <div class="services-grid" data-stagger-parent data-stagger-direction="up">
          ${servicesHTML}
        </div>
      </div>
    </section>
  `;

  const css = `
    .section-services {
      padding: 8rem 0;
      background: var(--color-bg-alt);
    }
    
    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }
    
    .section-label {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      color: ${config.primaryColor};
      margin-bottom: 1rem;
    }
    
    .section-title {
      font-size: clamp(2rem, 5vw, 3.5rem);
      font-weight: 500;
      color: var(--color-text);
    }
    
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    
    .service-card {
      position: relative;
      background: var(--color-bg);
      padding: 2.5rem;
      border-radius: 1rem;
      transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease;
      overflow: hidden;
    }
    
    .service-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 4px;
      background: linear-gradient(90deg, ${config.primaryColor}, ${config.accentColor});
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .service-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.15);
    }
    
    .service-card:hover::before {
      transform: scaleX(1);
    }
    
    .service-number {
      font-size: 0.75rem;
      font-weight: 600;
      color: ${config.primaryColor};
      opacity: 0.5;
      margin-bottom: 1rem;
    }
    
    .service-icon {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${config.primaryColor}15;
      color: ${config.primaryColor};
      border-radius: 12px;
      margin-bottom: 1.5rem;
      font-size: 1.5rem;
    }
    
    .service-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--color-text);
      margin-bottom: 0.75rem;
    }
    
    .service-description {
      font-size: 0.9375rem;
      color: var(--color-text-muted);
      line-height: 1.7;
    }
    
    .service-arrow {
      position: absolute;
      bottom: 2rem;
      right: 2rem;
      opacity: 0;
      transform: translate(-10px, 10px);
      transition: all 0.3s ease;
      color: ${config.primaryColor};
    }
    
    .service-card:hover .service-arrow {
      opacity: 1;
      transform: translate(0, 0);
    }
  `;

  const js = `
// Services Section Animations
function initServicesAnimations() {
  const cards = document.querySelectorAll('.service-card');
  
  cards.forEach((card, index) => {
    // Initial state
    gsap.set(card, { opacity: 0, y: 60 });
    
    // Intersection Observer for scroll trigger
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out',
          });
          observer.unobserve(card);
        }
      });
    }, { threshold: 0.2 });
    
    observer.observe(card);
  });
}

document.addEventListener('DOMContentLoaded', initServicesAnimations);
`;

  return { html, css, js };
}

/**
 * Animated About Section with Stats
 */
export function generateAboutSection(
  content: { 
    title: string; 
    paragraphs: string[]; 
    image?: string;
    stats?: { value: string; label: string }[];
  },
  config: SectionConfig
): { html: string; css: string; js: string } {
  const statsHTML = content.stats?.map((stat, i) => `
    <div class="stat-item" data-scroll-animate="fadeInUp">
      <span class="stat-value" data-count="${stat.value.replace(/[^0-9]/g, '')}">${stat.value}</span>
      <span class="stat-label">${stat.label}</span>
    </div>
  `).join('\n') || '';

  const html = `
    <section class="section section-about" id="about">
      <div class="container">
        <div class="about-grid">
          <div class="about-content">
            <span class="section-label" data-scroll-animate="fadeInUp">About Us</span>
            <h2 class="about-title" data-scroll-animate="fadeInUp">${content.title}</h2>
            <div class="about-text" data-scroll-animate="fadeInUp">
              ${content.paragraphs.map(p => `<p>${p}</p>`).join('')}
            </div>
            ${content.stats && content.stats.length > 0 ? `
              <div class="about-stats">
                ${statsHTML}
              </div>
            ` : ''}
          </div>
          ${content.image ? `
            <div class="about-media" data-scroll-animate="clipReveal">
              <div class="about-image-wrapper">
                <img src="${content.image}" alt="About" class="about-image">
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    </section>
  `;

  const css = `
    .section-about {
      padding: 8rem 0;
    }
    
    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }
    
    .about-content {
      max-width: 540px;
    }
    
    .about-title {
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 500;
      color: var(--color-text);
      margin-bottom: 1.5rem;
      line-height: 1.2;
    }
    
    .about-text p {
      font-size: 1.0625rem;
      color: var(--color-text-muted);
      line-height: 1.8;
      margin-bottom: 1.5rem;
    }
    
    .about-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
      padding-top: 3rem;
      border-top: 1px solid var(--color-border);
    }
    
    .stat-item {
      text-align: left;
    }
    
    .stat-value {
      display: block;
      font-size: 2.5rem;
      font-weight: 600;
      color: ${config.primaryColor};
      line-height: 1;
      margin-bottom: 0.5rem;
    }
    
    .stat-label {
      font-size: 0.875rem;
      color: var(--color-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    
    .about-media {
      position: relative;
    }
    
    .about-image-wrapper {
      position: relative;
      border-radius: 1rem;
      overflow: hidden;
    }
    
    .about-image-wrapper::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${config.primaryColor};
      transform-origin: left;
      z-index: 1;
    }
    
    .about-image {
      width: 100%;
      height: auto;
      display: block;
      transform: scale(1.1);
      transition: transform 1.5s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .about-image-wrapper.revealed .about-image {
      transform: scale(1);
    }
    
    @media (max-width: 900px) {
      .about-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
      
      .about-content {
        max-width: 100%;
      }
    }
  `;

  const js = `
// About Section Animations
function initAboutAnimations() {
  const aboutSection = document.querySelector('.section-about');
  if (!aboutSection) return;
  
  // Image reveal animation
  const imageWrapper = aboutSection.querySelector('.about-image-wrapper');
  if (imageWrapper) {
    const overlay = imageWrapper.querySelector('::before');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.to(imageWrapper, {
            '--reveal-progress': 1,
            duration: 1.5,
            ease: 'power4.inOut',
          });
          
          gsap.fromTo(imageWrapper.querySelector('::before'),
            { scaleX: 1 },
            { scaleX: 0, duration: 1.5, ease: 'power4.inOut' }
          );
          
          imageWrapper.classList.add('revealed');
          observer.unobserve(imageWrapper);
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(imageWrapper);
  }
  
  // Counter animation for stats
  const statValues = aboutSection.querySelectorAll('.stat-value[data-count]');
  statValues.forEach(stat => {
    const target = parseInt(stat.dataset.count);
    const suffix = stat.textContent.replace(/[0-9]/g, '');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.to({ value: 0 }, {
            value: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function() {
              stat.textContent = Math.floor(this.targets()[0].value) + suffix;
            }
          });
          observer.unobserve(stat);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(stat);
  });
}

document.addEventListener('DOMContentLoaded', initAboutAnimations);
`;

  return { html, css, js };
}

/**
 * Testimonials Carousel Section
 */
export function generateTestimonialsSection(
  testimonials: { quote: string; author: string; role: string; image?: string }[],
  config: SectionConfig
): { html: string; css: string; js: string } {
  const testimonialsHTML = testimonials.map((t, i) => `
    <div class="testimonial-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
      <div class="testimonial-content">
        <div class="quote-mark">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="${config.primaryColor}20">
            <path d="M11 7H7v4l-2 4v2h4v-2l2-4V7zm8 0h-4v4l-2 4v2h4v-2l2-4V7z"/>
          </svg>
        </div>
        <blockquote class="testimonial-quote">${t.quote}</blockquote>
        <div class="testimonial-author">
          ${t.image ? `<img src="${t.image}" alt="${t.author}" class="author-image">` : ''}
          <div class="author-info">
            <span class="author-name">${t.author}</span>
            <span class="author-role">${t.role}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('\n');

  const dotsHTML = testimonials.map((_, i) => `
    <button class="testimonial-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to testimonial ${i + 1}"></button>
  `).join('');

  const html = `
    <section class="section section-testimonials" id="testimonials">
      <div class="container">
        <div class="section-header" data-scroll-animate="fadeInUp">
          <span class="section-label">Testimonials</span>
          <h2 class="section-title">What Our Clients Say</h2>
        </div>
        <div class="testimonials-slider" data-scroll-animate="fadeInUp">
          <div class="testimonials-track">
            ${testimonialsHTML}
          </div>
          <div class="testimonials-controls">
            <button class="testimonial-arrow testimonial-prev" aria-label="Previous testimonial">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
            <div class="testimonials-dots">
              ${dotsHTML}
            </div>
            <button class="testimonial-arrow testimonial-next" aria-label="Next testimonial">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  `;

  const css = `
    .section-testimonials {
      padding: 8rem 0;
      background: var(--color-bg-alt);
    }
    
    .testimonials-slider {
      max-width: 800px;
      margin: 0 auto;
    }
    
    .testimonials-track {
      position: relative;
      overflow: hidden;
    }
    
    .testimonial-slide {
      display: none;
      opacity: 0;
      transform: translateX(30px);
    }
    
    .testimonial-slide.active {
      display: block;
      opacity: 1;
      transform: translateX(0);
    }
    
    .testimonial-content {
      text-align: center;
      padding: 2rem;
    }
    
    .quote-mark {
      margin-bottom: 1.5rem;
    }
    
    .testimonial-quote {
      font-size: clamp(1.125rem, 2.5vw, 1.5rem);
      line-height: 1.7;
      color: var(--color-text);
      margin-bottom: 2rem;
      font-style: italic;
    }
    
    .testimonial-author {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }
    
    .author-image {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      object-fit: cover;
    }
    
    .author-info {
      text-align: left;
    }
    
    .author-name {
      display: block;
      font-weight: 600;
      color: var(--color-text);
      margin-bottom: 0.25rem;
    }
    
    .author-role {
      font-size: 0.875rem;
      color: var(--color-text-muted);
    }
    
    .testimonials-controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1.5rem;
      margin-top: 2rem;
    }
    
    .testimonial-arrow {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid var(--color-border);
      background: var(--color-bg);
      color: var(--color-text);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }
    
    .testimonial-arrow:hover {
      background: ${config.primaryColor};
      border-color: ${config.primaryColor};
      color: white;
    }
    
    .testimonials-dots {
      display: flex;
      gap: 0.5rem;
    }
    
    .testimonial-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: none;
      background: var(--color-border);
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .testimonial-dot.active {
      background: ${config.primaryColor};
      transform: scale(1.2);
    }
  `;

  const js = `
// Testimonials Slider
function initTestimonialsSlider() {
  const slider = document.querySelector('.testimonials-slider');
  if (!slider) return;
  
  const slides = slider.querySelectorAll('.testimonial-slide');
  const dots = slider.querySelectorAll('.testimonial-dot');
  const prevBtn = slider.querySelector('.testimonial-prev');
  const nextBtn = slider.querySelector('.testimonial-next');
  
  let currentIndex = 0;
  let autoplayInterval;
  
  function goToSlide(index) {
    // Animate out current
    const current = slides[currentIndex];
    gsap.to(current, {
      opacity: 0,
      x: -30,
      duration: 0.3,
      onComplete: () => {
        current.classList.remove('active');
      }
    });
    
    dots[currentIndex].classList.remove('active');
    
    // Update index
    currentIndex = index;
    if (currentIndex >= slides.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = slides.length - 1;
    
    // Animate in new
    const next = slides[currentIndex];
    next.classList.add('active');
    gsap.fromTo(next,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }
    );
    
    dots[currentIndex].classList.add('active');
  }
  
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }
  
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }
  
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }
  
  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }
  
  // Event listeners
  nextBtn.addEventListener('click', () => {
    stopAutoplay();
    nextSlide();
    startAutoplay();
  });
  
  prevBtn.addEventListener('click', () => {
    stopAutoplay();
    prevSlide();
    startAutoplay();
  });
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      stopAutoplay();
      goToSlide(index);
      startAutoplay();
    });
  });
  
  // Start autoplay
  startAutoplay();
  
  // Pause on hover
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
}

document.addEventListener('DOMContentLoaded', initTestimonialsSlider);
`;

  return { html, css, js };
}

/**
 * Contact Section with Form
 */
export function generateContactSection(
  contactInfo: { email?: string; phone?: string; address?: string },
  config: SectionConfig
): { html: string; css: string; js: string } {
  const html = `
    <section class="section section-contact" id="contact">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info" data-scroll-animate="fadeInLeft">
            <span class="section-label">Get in Touch</span>
            <h2 class="contact-title">Let's Work Together</h2>
            <p class="contact-text">Have a project in mind? We'd love to hear from you.</p>
            
            <div class="contact-details">
              ${contactInfo.email ? `
                <div class="contact-item">
                  <span class="contact-label">Email</span>
                  <a href="mailto:${contactInfo.email}" class="contact-link">${contactInfo.email}</a>
                </div>
              ` : ''}
              ${contactInfo.phone ? `
                <div class="contact-item">
                  <span class="contact-label">Phone</span>
                  <a href="tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}" class="contact-link">${contactInfo.phone}</a>
                </div>
              ` : ''}
              ${contactInfo.address ? `
                <div class="contact-item">
                  <span class="contact-label">Address</span>
                  <span class="contact-link">${contactInfo.address}</span>
                </div>
              ` : ''}
            </div>
          </div>
          
          <div class="contact-form-wrapper" data-scroll-animate="fadeInRight">
            <form class="contact-form" id="contactForm">
              <div class="form-group">
                <input type="text" id="name" name="name" required class="form-input" placeholder=" ">
                <label for="name" class="form-label">Your Name</label>
              </div>
              <div class="form-group">
                <input type="email" id="email" name="email" required class="form-input" placeholder=" ">
                <label for="email" class="form-label">Your Email</label>
              </div>
              <div class="form-group">
                <textarea id="message" name="message" rows="4" required class="form-input form-textarea" placeholder=" "></textarea>
                <label for="message" class="form-label">Your Message</label>
              </div>
              <button type="submit" class="btn btn-primary btn-lg btn-full" data-magnetic>
                <span>Send Message</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;

  const css = `
    .section-contact {
      padding: 8rem 0;
      background: var(--color-bg);
    }
    
    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: start;
    }
    
    .contact-title {
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 500;
      color: var(--color-text);
      margin-bottom: 1rem;
    }
    
    .contact-text {
      color: var(--color-text-muted);
      margin-bottom: 2rem;
      font-size: 1.0625rem;
    }
    
    .contact-details {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    
    .contact-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    
    .contact-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--color-text-muted);
    }
    
    .contact-link {
      font-size: 1.125rem;
      color: var(--color-text);
      text-decoration: none;
      transition: color 0.3s ease;
    }
    
    .contact-link:hover {
      color: ${config.primaryColor};
    }
    
    .contact-form-wrapper {
      background: var(--color-bg-alt);
      padding: 2.5rem;
      border-radius: 1rem;
    }
    
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    
    .form-group {
      position: relative;
    }
    
    .form-input {
      width: 100%;
      padding: 1rem;
      padding-top: 1.5rem;
      font-size: 1rem;
      border: 1px solid var(--color-border);
      border-radius: 0.5rem;
      background: var(--color-bg);
      color: var(--color-text);
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }
    
    .form-input:focus {
      outline: none;
      border-color: ${config.primaryColor};
      box-shadow: 0 0 0 3px ${config.primaryColor}20;
    }
    
    .form-label {
      position: absolute;
      top: 50%;
      left: 1rem;
      transform: translateY(-50%);
      font-size: 1rem;
      color: var(--color-text-muted);
      pointer-events: none;
      transition: all 0.3s ease;
    }
    
    .form-textarea ~ .form-label {
      top: 1.5rem;
    }
    
    .form-input:focus ~ .form-label,
    .form-input:not(:placeholder-shown) ~ .form-label {
      top: 0.5rem;
      font-size: 0.75rem;
      color: ${config.primaryColor};
      transform: translateY(0);
    }
    
    .form-textarea {
      min-height: 120px;
      resize: vertical;
    }
    
    .btn-full {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }
    
    @media (max-width: 900px) {
      .contact-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
    }
  `;

  const js = `
// Contact Form Handling
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span>';
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Success state
      submitBtn.innerHTML = '<span>Sent!</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>';
      submitBtn.style.background = 'var(--color-success, #10B981)';
      
      // Reset form
      form.reset();
      
      // Reset button after delay
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
      }, 3000);
      
    } catch (error) {
      submitBtn.innerHTML = '<span>Error. Try again.</span>';
      submitBtn.disabled = false;
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
      }, 2000);
    }
  });
  
  // Input animations
  const inputs = form.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      gsap.to(input.parentElement, {
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out',
      });
    });
    
    input.addEventListener('blur', () => {
      gsap.to(input.parentElement, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initContactForm);
`;

  return { html, css, js };
}
