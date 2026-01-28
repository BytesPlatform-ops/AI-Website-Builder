/**
 * Premium Navigation Components
 */

export interface NavConfig {
  businessName: string;
  logoUrl?: string;
  links: { text: string; href: string }[];
  primaryColor: string;
  style?: 'minimal' | 'centered' | 'transparent' | 'dark';
}

/**
 * Generate Modern Fixed Navigation
 */
export function generateNavigation(config: NavConfig): { html: string; css: string; js: string } {
  const linksHTML = config.links.map(link => `
    <li class="nav-link-item">
      <a href="${link.href}" class="nav-link">${link.text}</a>
    </li>
  `).join('');

  const html = `
    <header class="site-header" id="siteHeader">
      <nav class="navbar">
        <div class="nav-container">
          <a href="#home" class="nav-logo">
            ${config.logoUrl ? `<img src="${config.logoUrl}" alt="${config.businessName}" class="logo-image">` : `<span class="logo-text">${config.businessName}</span>`}
          </a>
          
          <ul class="nav-links">
            ${linksHTML}
          </ul>
          
          <div class="nav-actions">
            <a href="#contact" class="nav-cta">Get Started</a>
            <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
              <span class="toggle-line"></span>
              <span class="toggle-line"></span>
              <span class="toggle-line"></span>
            </button>
          </div>
        </div>
      </nav>
      
      <!-- Mobile Menu -->
      <div class="mobile-menu" id="mobileMenu">
        <ul class="mobile-nav-links">
          ${linksHTML}
        </ul>
        <a href="#contact" class="btn btn-primary btn-lg mobile-cta">Get Started</a>
      </div>
    </header>
  `;

  const css = `
    .site-header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .site-header.scrolled {
      background: var(--color-bg);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }
    
    .navbar {
      width: 100%;
    }
    
    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1400px;
      margin: 0 auto;
      padding: 1.25rem 2rem;
    }
    
    .nav-logo {
      text-decoration: none;
      z-index: 1001;
    }
    
    .logo-text {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--color-text);
      letter-spacing: -0.02em;
    }
    
    .logo-image {
      height: 40px;
      width: auto;
    }
    
    .nav-links {
      display: flex;
      align-items: center;
      gap: 2.5rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    
    .nav-link {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--color-text);
      text-decoration: none;
      position: relative;
      padding: 0.25rem 0;
      transition: color 0.3s ease;
    }
    
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background: ${config.primaryColor};
      transition: width 0.3s ease;
    }
    
    .nav-link:hover {
      color: ${config.primaryColor};
    }
    
    .nav-link:hover::after {
      width: 100%;
    }
    
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    
    .nav-cta {
      padding: 0.75rem 1.5rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: white;
      background: ${config.primaryColor};
      border-radius: 50px;
      text-decoration: none;
      transition: all 0.3s ease;
    }
    
    .nav-cta:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px ${config.primaryColor}40;
    }
    
    .nav-toggle {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 10px;
      background: none;
      border: none;
      cursor: pointer;
      z-index: 1001;
    }
    
    .toggle-line {
      width: 24px;
      height: 2px;
      background: var(--color-text);
      transition: all 0.3s ease;
    }
    
    .nav-toggle.active .toggle-line:nth-child(1) {
      transform: rotate(45deg) translateY(8px);
    }
    
    .nav-toggle.active .toggle-line:nth-child(2) {
      opacity: 0;
    }
    
    .nav-toggle.active .toggle-line:nth-child(3) {
      transform: rotate(-45deg) translateY(-8px);
    }
    
    .mobile-menu {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      background: var(--color-bg);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      opacity: 0;
      visibility: hidden;
      transition: all 0.4s ease;
      z-index: 999;
    }
    
    .mobile-menu.active {
      opacity: 1;
      visibility: visible;
    }
    
    .mobile-nav-links {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
      list-style: none;
      padding: 0;
    }
    
    .mobile-nav-links .nav-link {
      font-size: 1.5rem;
      font-weight: 500;
    }
    
    .mobile-cta {
      margin-top: 1rem;
    }
    
    @media (max-width: 900px) {
      .nav-links {
        display: none;
      }
      
      .nav-cta {
        display: none;
      }
      
      .nav-toggle {
        display: flex;
      }
    }
  `;

  const js = `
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
`;

  return { html, css, js };
}

/**
 * Generate Footer Component
 */
export function generateFooter(
  config: NavConfig,
  contactInfo?: { email?: string; phone?: string; address?: string },
  socialLinks?: { facebook?: string; twitter?: string; instagram?: string; linkedin?: string }
): { html: string; css: string } {
  const socialHTML = socialLinks ? Object.entries(socialLinks)
    .filter(([, url]) => url)
    .map(([platform, url]) => `
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="${platform}">
        ${getSocialIcon(platform)}
      </a>
    `).join('') : '';

  const html = `
    <footer class="site-footer">
      <div class="footer-container">
        <div class="footer-grid">
          <div class="footer-brand">
            ${config.logoUrl ? `<img src="${config.logoUrl}" alt="${config.businessName}" class="footer-logo">` : `<span class="footer-logo-text">${config.businessName}</span>`}
            <p class="footer-description">Crafting exceptional experiences for forward-thinking businesses.</p>
            ${socialHTML ? `<div class="footer-social">${socialHTML}</div>` : ''}
          </div>
          
          <div class="footer-links-group">
            <h4 class="footer-heading">Quick Links</h4>
            <ul class="footer-links">
              ${config.links.map(link => `<li><a href="${link.href}">${link.text}</a></li>`).join('')}
            </ul>
          </div>
          
          ${contactInfo ? `
            <div class="footer-contact">
              <h4 class="footer-heading">Contact</h4>
              <ul class="footer-links">
                ${contactInfo.email ? `<li><a href="mailto:${contactInfo.email}">${contactInfo.email}</a></li>` : ''}
                ${contactInfo.phone ? `<li><a href="tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}">${contactInfo.phone}</a></li>` : ''}
                ${contactInfo.address ? `<li>${contactInfo.address}</li>` : ''}
              </ul>
            </div>
          ` : ''}
        </div>
        
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} ${config.businessName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;

  const css = `
    .site-footer {
      background: var(--color-dark, #0f0f0f);
      color: var(--color-light, #fff);
      padding: 5rem 0 2rem;
    }
    
    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }
    
    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 4rem;
      padding-bottom: 3rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .footer-brand {
      max-width: 300px;
    }
    
    .footer-logo {
      height: 40px;
      width: auto;
      margin-bottom: 1rem;
    }
    
    .footer-logo-text {
      font-size: 1.5rem;
      font-weight: 700;
      display: block;
      margin-bottom: 1rem;
    }
    
    .footer-description {
      font-size: 0.9375rem;
      color: rgba(255, 255, 255, 0.7);
      line-height: 1.7;
      margin-bottom: 1.5rem;
    }
    
    .footer-social {
      display: flex;
      gap: 1rem;
    }
    
    .social-link {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      text-decoration: none;
      transition: all 0.3s ease;
    }
    
    .social-link:hover {
      background: ${config.primaryColor};
      transform: translateY(-3px);
    }
    
    .footer-heading {
      font-size: 0.875rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 1.5rem;
      color: white;
    }
    
    .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    
    .footer-links li {
      margin-bottom: 0.75rem;
    }
    
    .footer-links a,
    .footer-links li {
      font-size: 0.9375rem;
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      transition: color 0.3s ease;
    }
    
    .footer-links a:hover {
      color: ${config.primaryColor};
    }
    
    .footer-bottom {
      padding-top: 2rem;
      text-align: center;
    }
    
    .footer-bottom p {
      font-size: 0.875rem;
      color: rgba(255, 255, 255, 0.5);
    }
    
    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
      
      .footer-brand {
        max-width: 100%;
      }
    }
  `;

  return { html, css };
}

function getSocialIcon(platform: string): string {
  const icons: Record<string, string> = {
    facebook: '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    twitter: '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>',
    instagram: '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
    linkedin: '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  };
  return icons[platform] || '';
}
