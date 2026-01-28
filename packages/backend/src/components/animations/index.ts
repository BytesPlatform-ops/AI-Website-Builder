/**
 * GSAP Animation Library
 * Provides reusable animation configurations and generators
 */

export interface AnimationConfig {
  duration: number;
  ease: string;
  delay?: number;
  stagger?: number | { amount: number; from?: string };
}

// Common easing functions used in premium animations
export const EASINGS = {
  power3Out: 'power3.out',
  power4Out: 'power4.out',
  power4InOut: 'power4.inOut',
  hop: '0.9, 0, 0.1, 1',
  smooth: 'power2.out',
  bounce: 'back.out(1.7)',
  elastic: 'elastic.out(1, 0.3)',
};

// Standard animation presets
export const ANIMATION_PRESETS = {
  fadeInUp: {
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0, duration: 1, ease: EASINGS.power3Out },
  },
  fadeInDown: {
    from: { opacity: 0, y: -40 },
    to: { opacity: 1, y: 0, duration: 1, ease: EASINGS.power3Out },
  },
  fadeInLeft: {
    from: { opacity: 0, x: -60 },
    to: { opacity: 1, x: 0, duration: 1, ease: EASINGS.power3Out },
  },
  fadeInRight: {
    from: { opacity: 0, x: 60 },
    to: { opacity: 1, x: 0, duration: 1, ease: EASINGS.power3Out },
  },
  scaleIn: {
    from: { opacity: 0, scale: 0.9 },
    to: { opacity: 1, scale: 1, duration: 0.8, ease: EASINGS.power3Out },
  },
  revealUp: {
    from: { y: '100%' },
    to: { y: '0%', duration: 1, ease: EASINGS.power4Out },
  },
  revealDown: {
    from: { y: '-100%' },
    to: { y: '0%', duration: 1, ease: EASINGS.power4Out },
  },
  clipReveal: {
    from: { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
    to: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.5, ease: EASINGS.power4InOut },
  },
  clipRevealCenter: {
    from: { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)' },
    to: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 2, ease: EASINGS.hop },
  },
};

/**
 * Generate GSAP script for text reveal animations (split text effect)
 */
export function generateTextRevealScript(): string {
  return `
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
      span.textContent = char === ' ' ? '\\u00A0' : char;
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
`;
}

/**
 * Generate GSAP script for staggered animations
 */
export function generateStaggerAnimationScript(): string {
  return `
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
`;
}

/**
 * Generate GSAP script for scroll-triggered animations
 */
export function generateScrollTriggerScript(): string {
  return `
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
`;
}

/**
 * Generate GSAP script for parallax effects
 */
export function generateParallaxScript(): string {
  return `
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
      
      el.style.transform = \`translateY(\${offset}px)\`;
    });
  }
  
  window.addEventListener('scroll', () => {
    requestAnimationFrame(updateParallax);
  });
  
  updateParallax();
}
`;
}

/**
 * Generate magnetic button effect script
 */
export function generateMagneticButtonScript(): string {
  return `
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
`;
}
