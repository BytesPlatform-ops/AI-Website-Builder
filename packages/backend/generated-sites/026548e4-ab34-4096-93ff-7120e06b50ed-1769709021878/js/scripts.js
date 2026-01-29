
// Premium Template JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      this.classList.toggle('active');
    });
    
    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      // Only prevent default for internal anchor links
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }
    });
  });
  
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
      navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
    } else {
      navbar.classList.remove('scrolled');
      navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
  
  // Active nav link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const navHeight = navbar?.offsetHeight || 0;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - navHeight - 100;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
  
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('[style*="--delay"]').forEach(el => {
    observer.observe(el);
  });
  
  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const faqItem = button.parentElement;
      faqItem.classList.toggle('active');
    });
  });
  
  // Contact form handling with Formspree or fallback
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const btn = this.querySelector('button[type="submit"]');
      const feedback = this.querySelector('.form-feedback');
      const originalText = btn.textContent;
      const formAction = this.getAttribute('action');
      
      // Show loading state
      btn.disabled = true;
      btn.textContent = 'Sending...';
      if (feedback) feedback.innerHTML = '';
      
      try {
        // Check if Formspree is configured (not the placeholder)
        if (formAction && !formAction.includes('YOUR_FORMSPREE_ID')) {
          // Use Formspree
          const response = await fetch(formAction, {
            method: 'POST',
            body: new FormData(this),
            headers: { 'Accept': 'application/json' }
          });
          
          if (response.ok) {
            showFormSuccess(btn, feedback, originalText, this);
          } else {
            throw new Error('Form submission failed');
          }
        } else {
          // Fallback: Simulate success (for demo) or use mailto
          const email = this.querySelector('input[name="email"]')?.value;
          const name = this.querySelector('input[name="name"]')?.value;
          const message = this.querySelector('textarea[name="message"]')?.value;
          
          // Try to open email client as fallback
          const businessEmail = document.querySelector('.contact-item a[href^="mailto:"]')?.href;
          if (businessEmail) {
            const subject = encodeURIComponent('Contact from ' + name);
            const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message);
            window.location.href = businessEmail + '?subject=' + subject + '&body=' + body;
          }
          
          showFormSuccess(btn, feedback, originalText, this);
        }
      } catch (error) {
        btn.textContent = 'Error - Try Again';
        if (feedback) {
          feedback.innerHTML = '<p class="error">Something went wrong. Please try again or email us directly.</p>';
        }
        
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 3000);
      }
    });
  }
  
  function showFormSuccess(btn, feedback, originalText, form) {
    btn.textContent = '✓ Message Sent!';
    btn.classList.add('success');
    
    if (feedback) {
      feedback.innerHTML = '<p class="success">Thank you! We\'ll get back to you soon.</p>';
    }
    
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      btn.classList.remove('success');
      form.reset();
      if (feedback) feedback.innerHTML = '';
    }, 4000);
  }
  
  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = this.querySelector('input');
      const btn = this.querySelector('button');
      
      btn.textContent = '✓ Subscribed!';
      input.value = '';
      
      setTimeout(() => {
        btn.textContent = 'Subscribe';
      }, 3000);
    });
  }
  
  // CTA button tracking
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
      // Add subtle feedback
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
  
  // Testimonials Carousel
  const carousel = document.querySelector('[data-testimonial-carousel]');
  if (carousel) {
    const slides = carousel.querySelectorAll('.testimonial-slide');
    const dots = carousel.querySelectorAll('.carousel-dot');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    let currentSlide = 0;
    let autoPlayInterval;
    
    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
      currentSlide = index;
    }
    
    function nextSlide() {
      showSlide((currentSlide + 1) % slides.length);
    }
    
    function prevSlide() {
      showSlide((currentSlide - 1 + slides.length) % slides.length);
    }
    
    if (nextBtn) nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoPlay();
    });
    
    if (prevBtn) prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoPlay();
    });
    
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showSlide(i);
        resetAutoPlay();
      });
    });
    
    // Auto-play
    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    }
    
    startAutoPlay();
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    carousel.addEventListener('mouseleave', startAutoPlay);
  }
});
