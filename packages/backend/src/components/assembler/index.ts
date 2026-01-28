/**
 * Premium Template Assembler
 * 
 * Assembles complete websites using the component library
 * based on template type (portfolio, business, startup)
 */

import { 
  PreloaderStyle, 
  getPreloader,
  PreloaderConfig 
} from '../preloaders';
import { 
  HeroStyle, 
  getHeroComponent,
  HeroConfig 
} from '../heroes';
import { 
  generateServicesSection, 
  generateAboutSection, 
  generateTestimonialsSection, 
  generateContactSection,
  SectionConfig 
} from '../sections';
import { 
  generateNavigation, 
  generateFooter,
  NavConfig 
} from '../navigation';
import { 
  generateButtonStyles, 
  generateCardEffects, 
  generateGradientBackgrounds, 
  generateDecorativeElements, 
  generateImageEffects,
  EffectsConfig 
} from '../effects';
import { 
  generateTypographyCSS, 
  FONT_PAIRINGS,
  getFontPairing,
  generateGoogleFontsLink,
  TypographyConfig 
} from '../typography';
import { generateLayoutCSS } from '../layouts';
import { 
  generateTextRevealScript, 
  generateStaggerAnimationScript, 
  generateScrollTriggerScript, 
  generateParallaxScript, 
  generateMagneticButtonScript 
} from '../animations';

export type TemplateType = 'portfolio' | 'business' | 'startup';

export interface TemplateConfig {
  preloader: PreloaderStyle;
  heroStyle: HeroStyle;
  darkMode: boolean;
  animationIntensity: 'subtle' | 'moderate' | 'high';
  fonts: {
    heading: string;
    body: string;
  };
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
}

// Pre-configured template presets
export const TEMPLATE_PRESETS: Record<TemplateType, TemplateConfig> = {
  portfolio: {
    preloader: 'counter-reveal',
    heroStyle: 'text-reveal',
    darkMode: true,
    animationIntensity: 'high',
    fonts: {
      heading: 'Space Grotesk',
      body: 'Inter',
    },
    colors: {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#f59e0b',
      background: '#0a0a0a',
      text: '#ffffff',
    },
  },
  business: {
    preloader: 'minimal-fade',
    heroStyle: 'split-image',
    darkMode: false,
    animationIntensity: 'subtle',
    fonts: {
      heading: 'Playfair Display',
      body: 'Source Sans Pro',
    },
    colors: {
      primary: '#1e40af',
      secondary: '#3b82f6',
      accent: '#059669',
      background: '#ffffff',
      text: '#1e293b',
    },
  },
  startup: {
    preloader: 'progress-bar',
    heroStyle: 'gsap-reveal',
    darkMode: false,
    animationIntensity: 'moderate',
    fonts: {
      heading: 'Sora',
      body: 'Inter',
    },
    colors: {
      primary: '#7c3aed',
      secondary: '#06b6d4',
      accent: '#f43f5e',
      background: '#fafafa',
      text: '#18181b',
    },
  },
};

export interface AssemblerInput {
  templateType: TemplateType;
  businessName: string;
  tagline?: string;
  about?: string;
  services: { title: string; description: string; icon?: string }[];
  contactInfo: {
    email?: string;
    phone?: string;
    address?: string;
    hours?: string;
  };
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
  };
  heroImage?: string;
  logoUrl?: string;
  testimonials?: { quote: string; author: string; role: string; company?: string; image?: string }[];
  aboutStats?: { value: string; label: string }[];
  aboutImage?: string;
}

export interface AssembledTemplate {
  html: string;
  css: string;
  js: string;
}

/**
 * Main template assembler function
 */
export function assembleTemplate(input: AssemblerInput): AssembledTemplate {
  const preset = TEMPLATE_PRESETS[input.templateType];
  const fontPairing = getFontPairing(input.templateType);
  
  // Merge user colors with preset
  const colors = {
    primary: input.colors?.primary || preset.colors.primary,
    secondary: input.colors?.secondary || preset.colors.secondary,
    accent: input.colors?.accent || preset.colors.accent,
  };

  // Prepare configs
  const preloaderConfig: PreloaderConfig = {
    style: preset.preloader,
    duration: 2.5,
    primaryColor: colors.primary,
    backgroundColor: preset.darkMode ? '#0a0a0a' : '#ffffff',
    businessName: input.businessName,
  };

  const heroConfig: HeroConfig = {
    style: preset.heroStyle,
    headline: input.tagline || input.businessName,
    subheadline: input.about?.substring(0, 150),
    ctaPrimary: { text: 'Get Started', href: '#contact' },
    ctaSecondary: { text: 'Learn More', href: '#about' },
    primaryColor: colors.primary,
    accentColor: colors.accent,
    businessName: input.businessName,
    image: input.heroImage,
    badge: input.templateType === 'portfolio' ? 'Creative Professional' : 
           input.templateType === 'startup' ? 'Innovation Driven' : 'Trusted Partner',
    navLinks: [
      { text: 'Home', href: '#home' },
      { text: 'Services', href: '#services' },
      { text: 'About', href: '#about' },
      { text: 'Contact', href: '#contact' },
    ],
  };

  const navConfig: NavConfig = {
    businessName: input.businessName,
    logoUrl: input.logoUrl,
    links: [
      { text: 'Home', href: '#home' },
      { text: 'Services', href: '#services' },
      { text: 'About', href: '#about' },
      { text: 'Contact', href: '#contact' },
    ],
    primaryColor: colors.primary,
  };

  const effectsConfig: EffectsConfig = {
    primaryColor: colors.primary,
    accentColor: colors.accent,
    darkMode: preset.darkMode,
  };

  const sectionConfig: SectionConfig = {
    primaryColor: colors.primary,
    accentColor: colors.accent,
    darkMode: preset.darkMode,
  };

  // Generate components
  const preloader = getPreloader(preloaderConfig);
  const hero = getHeroComponent(heroConfig);
  const navigation = generateNavigation(navConfig);
  const footer = generateFooter(navConfig, input.contactInfo, input.socialLinks);
  
  const services = generateServicesSection(input.services, sectionConfig);
  const about = generateAboutSection({
    title: `About ${input.businessName}`,
    paragraphs: input.about ? [input.about] : ['We are dedicated to delivering exceptional results for our clients.'],
    image: input.aboutImage,
    stats: input.aboutStats,
  }, sectionConfig);

  const testimonials = input.testimonials && input.testimonials.length > 0
    ? generateTestimonialsSection(input.testimonials, sectionConfig)
    : null;

  const contact = generateContactSection(input.contactInfo, sectionConfig);

  // Build CSS
  const css = buildCSS(input, preset, colors, fontPairing, effectsConfig, {
    preloader, hero, navigation, services, about, testimonials, contact, footer
  });

  // Build JavaScript  
  const js = buildJS(input, preset, {
    preloader, hero, navigation, services, about, testimonials, contact
  });

  // Build HTML
  const html = buildHTML(input, preset, fontPairing, css, js, {
    preloader, hero, navigation, services, about, testimonials, contact, footer
  });

  return { html, css, js };
}

/**
 * Build complete CSS
 */
function buildCSS(
  input: AssemblerInput,
  preset: TemplateConfig,
  colors: { primary: string; secondary: string; accent: string },
  fontPairing: ReturnType<typeof getFontPairing>,
  effectsConfig: EffectsConfig,
  components: {
    preloader: { css: string };
    hero: { css: string };
    navigation: { css: string };
    services: { css: string };
    about: { css: string };
    testimonials: { css: string } | null;
    contact: { css: string };
    footer: { css: string };
  }
): string {
  const colorVars = preset.darkMode ? `
    :root {
      --color-bg: #0a0a0a;
      --color-bg-alt: #111111;
      --color-text: #ffffff;
      --color-text-muted: rgba(255, 255, 255, 0.7);
      --color-border: rgba(255, 255, 255, 0.1);
      --color-primary: ${colors.primary};
      --color-secondary: ${colors.secondary};
      --color-accent: ${colors.accent};
    }
  ` : `
    :root {
      --color-bg: #ffffff;
      --color-bg-alt: #f8f9fa;
      --color-text: #1a1a2e;
      --color-text-muted: #64748b;
      --color-border: #e2e8f0;
      --color-primary: ${colors.primary};
      --color-secondary: ${colors.secondary};
      --color-accent: ${colors.accent};
    }
  `;

  const typographyConfig: TypographyConfig = {
    headingFont: fontPairing.heading,
    bodyFont: fontPairing.body,
    primaryColor: colors.primary,
  };

  return `
/* ===============================================
   ${input.businessName} - Premium Website Styles
   Template: ${input.templateType}
=============================================== */

/* Reset */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
}

body {
  font-family: var(--font-body);
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.6;
  overflow-x: hidden;
}

body.loading {
  overflow: hidden;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

/* Color Variables */
${colorVars}

/* Typography */
${generateTypographyCSS(typographyConfig)}

/* Layout System */
${generateLayoutCSS()}

/* Button Styles */
${generateButtonStyles(effectsConfig)}

/* Card Effects */
${generateCardEffects(effectsConfig)}

/* Gradient Backgrounds */
${generateGradientBackgrounds(effectsConfig)}

/* Decorative Elements */
${generateDecorativeElements(effectsConfig)}

/* Image Effects */
${generateImageEffects(effectsConfig)}

/* Preloader */
${components.preloader.css}

/* Navigation */
${components.navigation.css}

/* Hero */
${components.hero.css}

/* Services Section */
${components.services.css}

/* About Section */
${components.about.css}

${components.testimonials ? `
/* Testimonials Section */
${components.testimonials.css}
` : ''}

/* Contact Section */
${components.contact.css}

/* Footer */
${components.footer.css}

/* Scroll Progress */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 0%;
  height: 3px;
  background: linear-gradient(90deg, ${colors.primary}, ${colors.accent});
  z-index: 9999;
  transition: width 0.1s linear;
}

/* Selection Color */
::selection {
  background: ${colors.primary}30;
  color: ${colors.primary};
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--color-bg-alt);
}
::-webkit-scrollbar-thumb {
  background: ${colors.primary}50;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: ${colors.primary};
}

/* Responsive */
@media (max-width: 768px) {
  html { font-size: 14px; }
}
  `.trim();
}

/**
 * Build complete JavaScript
 */
function buildJS(
  input: AssemblerInput,
  preset: TemplateConfig,
  components: {
    preloader: { js: string };
    hero: { js: string };
    navigation: { js: string };
    services: { js: string };
    about: { js: string };
    testimonials: { js: string } | null;
    contact: { js: string };
  }
): string {
  return `
/**
 * ${input.businessName} - Premium Website Scripts
 * Powered by GSAP Animation Library
 */

// GSAP Animation Utilities
${generateTextRevealScript()}
${generateStaggerAnimationScript()}
${generateScrollTriggerScript()}
${generateParallaxScript()}
${generateMagneticButtonScript()}

// Preloader
${components.preloader.js}

// Hero Animations
${components.hero.js}

// Navigation
${components.navigation.js}

// Services Animations
${components.services.js}

// About Animations
${components.about.js}

${components.testimonials ? `
// Testimonials
${components.testimonials.js}
` : ''}

// Contact Form
${components.contact.js}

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
  console.log('${input.businessName} website initialized ✨');
});
  `.trim();
}

/**
 * Build complete HTML
 */
function buildHTML(
  input: AssemblerInput,
  preset: TemplateConfig,
  fontPairing: ReturnType<typeof getFontPairing>,
  css: string,
  js: string,
  components: {
    preloader: { html: string };
    hero: { html: string };
    navigation: { html: string };
    services: { html: string };
    about: { html: string };
    testimonials: { html: string } | null;
    contact: { html: string };
    footer: { html: string };
  }
): string {
  const seoDescription = input.about?.substring(0, 160) || 
    `${input.businessName} - ${input.tagline || 'Professional services'}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${escapeHtml(seoDescription)}">
    <meta name="theme-color" content="${preset.colors.primary}">
    
    <meta property="og:title" content="${escapeHtml(input.businessName)}">
    <meta property="og:description" content="${escapeHtml(seoDescription)}">
    <meta property="og:type" content="website">
    
    <title>${escapeHtml(input.businessName)}${input.tagline ? ` | ${input.tagline}` : ''}</title>
    
    <link rel="icon" type="image/x-icon" href="favicon.ico">
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://cdnjs.cloudflare.com">
    
    ${generateGoogleFontsLink(fontPairing.googleFonts)}
    
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/CustomEase.min.js" defer></script>
    
    <!-- Embedded Styles for reliability -->
    <style>
${css}
    </style>
</head>
<body class="${preset.darkMode ? 'dark-mode' : 'light-mode'}">
    <div class="scroll-progress"></div>
    
    ${components.preloader.html}
    
    ${components.navigation.html}
    
    <main>
        ${components.hero.html}
        ${components.services.html}
        ${components.about.html}
        ${components.testimonials ? components.testimonials.html : ''}
        ${components.contact.html}
    </main>
    
    ${components.footer.html}
    
    <!-- Embedded Scripts -->
    <script>
${js}
    </script>
</body>
</html>`;
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, char => map[char]);
}
