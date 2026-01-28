/**
 * NexaCloud Solutions - Premium Website Scripts
 * Powered by GSAP Animation Library
 */

// GSAP Animation Utilities

// Text Reveal Animation - Character by character
function initTextRevealAnimations() {
  const textElements = document.querySelectorAll('[data-text-reveal]');
  
  textElements.forEach(element => {
    const text = element.textContent;
    element.innerHTML = '';
    
    // Create wrapper for overflow hidden
    const wrapper = document.createElement('div');
    wrapper.style.overflow = 'hidden';
    wrapper.style.display = 'inline-block';
    
    // Split into characters
    text.split('').forEach((char, index) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      span.style.transform = 'translateY(100%)';
      span.style.willChange = 'transform';
      span.className = 'reveal-char';
      wrapper.appendChild(span);
    });
    
    element.appendChild(wrapper);
  });
}

function animateTextReveal(element, delay = 0) {
  const chars = element.querySelectorAll('.reveal-char');
  gsap.to(chars, {
    y: '0%',
    duration: 0.8,
    ease: 'power4.out',
    stagger: 0.03,
    delay: delay,
  });
}


// Staggered Reveal Animation
function initStaggerAnimations() {
  const staggerGroups = document.querySelectorAll('[data-stagger-parent]');
  
  staggerGroups.forEach(parent => {
    const children = parent.querySelectorAll('[data-stagger-child]');
    const direction = parent.dataset.staggerDirection || 'up';
    
    const fromVars = {
      opacity: 0,
      y: direction === 'up' ? 60 : direction === 'down' ? -60 : 0,
      x: direction === 'left' ? 60 : direction === 'right' ? -60 : 0,
    };
    
    gsap.set(children, fromVars);
    
    // Use Intersection Observer to trigger animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.to(children, {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: { amount: 0.5 },
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    
    observer.observe(parent);
  });
}


// Scroll-Triggered Animations
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('[data-scroll-animate]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const animation = el.dataset.scrollAnimate || 'fadeInUp';
        
        switch(animation) {
          case 'fadeInUp':
            gsap.fromTo(el, 
              { opacity: 0, y: 60 },
              { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
            );
            break;
          case 'fadeInLeft':
            gsap.fromTo(el,
              { opacity: 0, x: -60 },
              { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
            );
            break;
          case 'fadeInRight':
            gsap.fromTo(el,
              { opacity: 0, x: 60 },
              { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
            );
            break;
          case 'scaleIn':
            gsap.fromTo(el,
              { opacity: 0, scale: 0.8 },
              { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
            );
            break;
          case 'clipReveal':
            gsap.fromTo(el,
              { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
              { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1.5, ease: 'power4.inOut' }
            );
            break;
        }
        
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  
  animatedElements.forEach(el => observer.observe(el));
}


// Parallax Effects
function initParallaxEffects() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  if (parallaxElements.length === 0) return;
  
  function updateParallax() {
    const scrollY = window.scrollY;
    
    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.5;
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const offset = (centerY - viewportCenter) * speed;
      
      el.style.transform = `translateY(${offset}px)`;
    });
  }
  
  window.addEventListener('scroll', () => {
    requestAnimationFrame(updateParallax);
  });
  
  updateParallax();
}


// Magnetic Button Effect
function initMagneticButtons() {
  const magneticButtons = document.querySelectorAll('[data-magnetic]');
  
  magneticButtons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(button, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.4,
        ease: 'power2.out',
      });
    });
    
    button.addEventListener('mouseleave', () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.3)',
      });
    });
  });
}


// Preloader

// Progress Bar Preloader (BloomParis style)
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  
  const counter = document.getElementById('counter');
  const progressBar = preloader.querySelector('.preloader-bar-inner');
  
  gsap.registerPlugin(CustomEase);
  const customEase = CustomEase.create('custom', '.87,0,.13,1');
  
  const tl = gsap.timeline();
  
  // Initial horizontal line reveal
  tl.to(preloader, {
    clipPath: 'polygon(0% 45%, 25% 45%, 25% 55%, 0% 55%)',
    duration: 1.5,
    ease: customEase,
    delay: 0.5,
  });
  
  // Expand line across screen
  tl.to(preloader, {
    clipPath: 'polygon(0% 45%, 100% 45%, 100% 55%, 0% 55%)',
    duration: 2,
    ease: customEase,
    onStart: () => {
      gsap.to(progressBar, {
        width: '100%',
        duration: 2,
        ease: customEase,
      });
      
      gsap.to(counter, {
        innerHTML: 100,
        duration: 2,
        ease: customEase,
        snap: { innerHTML: 1 },
      });
    }
  });
  
  // Reveal full screen
  tl.to(preloader, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    duration: 1,
    ease: customEase,
    onComplete: () => {
      gsap.to(preloader, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          preloader.style.display = 'none';
          if (typeof initPageReveal === 'function') {
            initPageReveal();
          }
        }
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', initPreloader);


// Hero Animations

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
      char === ' ' ? ' ' : `<span class="char">${char}</span>`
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


// Navigation

// Navigation Functionality
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = mobileMenu?.querySelectorAll('a');
  
  // Scroll effect
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    // Add/remove scrolled class
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Hide/show on scroll direction (optional)
    if (currentScroll > lastScroll && currentScroll > 200) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
  });
  
  // Mobile menu toggle
  navToggle?.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu?.classList.toggle('active');
    document.body.style.overflow = mobileMenu?.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close mobile menu on link click
  mobileLinks?.forEach(link => {
    link.addEventListener('click', () => {
      navToggle?.classList.remove('active');
      mobileMenu?.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = header.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initNavigation);


// Services Animations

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


// About Animations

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



// Testimonials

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



// Contact Form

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


// Scroll Progress
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress');
  if (!progressBar) return;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initStaggerAnimations();
  initParallaxEffects();
  initMagneticButtons();
  initScrollProgress();
  console.log('NexaCloud Solutions website initialized ✨');
});