/**
 * Typography Styles and Font Configurations
 */

export interface TypographyConfig {
  headingFont: string;
  bodyFont: string;
  primaryColor: string;
}

export const FONT_PAIRINGS = {
  modern: {
    heading: "'Inter', -apple-system, sans-serif",
    body: "'Inter', -apple-system, sans-serif",
    googleFonts: 'Inter:wght@300;400;500;600;700',
  },
  elegant: {
    heading: "'Playfair Display', serif",
    body: "'Source Sans Pro', sans-serif",
    googleFonts: 'Playfair+Display:wght@400;500;600;700&family=Source+Sans+Pro:wght@300;400;600',
  },
  bold: {
    heading: "'Space Grotesk', sans-serif",
    body: "'DM Sans', sans-serif",
    googleFonts: 'Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500;700',
  },
  minimal: {
    heading: "'Outfit', sans-serif",
    body: "'Outfit', sans-serif",
    googleFonts: 'Outfit:wght@300;400;500;600;700',
  },
  creative: {
    heading: "'Sora', sans-serif",
    body: "'Work Sans', sans-serif",
    googleFonts: 'Sora:wght@400;500;600;700&family=Work+Sans:wght@300;400;500;600',
  },
  professional: {
    heading: "'Poppins', sans-serif",
    body: "'Open Sans', sans-serif",
    googleFonts: 'Poppins:wght@400;500;600;700&family=Open+Sans:wght@400;500;600',
  },
  luxury: {
    heading: "'Cormorant Garamond', serif",
    body: "'Lato', sans-serif",
    googleFonts: 'Cormorant+Garamond:wght@400;500;600;700&family=Lato:wght@300;400;700',
  },
  tech: {
    heading: "'Manrope', sans-serif",
    body: "'IBM Plex Sans', sans-serif",
    googleFonts: 'Manrope:wght@400;500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600',
  },
};

/**
 * Get font pairing based on industry/template type
 */
export function getFontPairing(templateType: string): typeof FONT_PAIRINGS.modern {
  const mappings: Record<string, keyof typeof FONT_PAIRINGS> = {
    'portfolio': 'creative',
    'business': 'professional',
    'startup': 'bold',
    'restaurant': 'elegant',
    'legal': 'professional',
    'healthcare': 'minimal',
    'technology': 'tech',
    'fitness': 'bold',
    'realestate': 'luxury',
    'creative': 'creative',
    'education': 'professional',
    'ecommerce': 'modern',
    'consulting': 'minimal',
  };

  const pairingKey = mappings[templateType] || 'modern';
  return FONT_PAIRINGS[pairingKey];
}

/**
 * Generate Google Fonts link tag
 */
export function generateGoogleFontsLink(fonts: string): string {
  return `<link href="https://fonts.googleapis.com/css2?family=${fonts}&display=swap" rel="stylesheet">`;
}

/**
 * Generate typography CSS variables and base styles
 */
export function generateTypographyCSS(config: TypographyConfig): string {
  return `
    /* Typography Base */
    :root {
      --font-heading: ${config.headingFont};
      --font-body: ${config.bodyFont};
      
      /* Type Scale (Major Third - 1.25) */
      --text-xs: 0.75rem;      /* 12px */
      --text-sm: 0.875rem;     /* 14px */
      --text-base: 1rem;       /* 16px */
      --text-lg: 1.125rem;     /* 18px */
      --text-xl: 1.25rem;      /* 20px */
      --text-2xl: 1.5rem;      /* 24px */
      --text-3xl: 1.875rem;    /* 30px */
      --text-4xl: 2.25rem;     /* 36px */
      --text-5xl: 3rem;        /* 48px */
      --text-6xl: 3.75rem;     /* 60px */
      --text-7xl: 4.5rem;      /* 72px */
      --text-8xl: 6rem;        /* 96px */
      
      /* Line Heights */
      --leading-none: 1;
      --leading-tight: 1.15;
      --leading-snug: 1.35;
      --leading-normal: 1.5;
      --leading-relaxed: 1.65;
      --leading-loose: 1.8;
      
      /* Letter Spacing */
      --tracking-tighter: -0.05em;
      --tracking-tight: -0.025em;
      --tracking-normal: 0;
      --tracking-wide: 0.025em;
      --tracking-wider: 0.05em;
      --tracking-widest: 0.1em;
    }
    
    /* Base Typography */
    html {
      font-size: 16px;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
    }
    
    body {
      font-family: var(--font-body);
      font-size: var(--text-base);
      line-height: var(--leading-relaxed);
      color: var(--color-text);
    }
    
    /* Headings */
    h1, h2, h3, h4, h5, h6 {
      font-family: var(--font-heading);
      font-weight: 600;
      line-height: var(--leading-tight);
      color: var(--color-text);
      margin: 0;
    }
    
    h1 {
      font-size: clamp(var(--text-4xl), 6vw, var(--text-7xl));
      letter-spacing: var(--tracking-tight);
    }
    
    h2 {
      font-size: clamp(var(--text-3xl), 4vw, var(--text-5xl));
      letter-spacing: var(--tracking-tight);
    }
    
    h3 {
      font-size: clamp(var(--text-2xl), 3vw, var(--text-3xl));
    }
    
    h4 {
      font-size: var(--text-xl);
    }
    
    h5 {
      font-size: var(--text-lg);
    }
    
    h6 {
      font-size: var(--text-base);
      font-weight: 700;
    }
    
    /* Paragraphs */
    p {
      margin: 0 0 1em;
      line-height: var(--leading-relaxed);
    }
    
    .lead {
      font-size: var(--text-xl);
      line-height: var(--leading-relaxed);
      color: var(--color-text-muted);
    }
    
    .small {
      font-size: var(--text-sm);
    }
    
    /* Links */
    a {
      color: ${config.primaryColor};
      text-decoration: none;
      transition: color 0.3s ease;
    }
    
    a:hover {
      color: ${adjustColor(config.primaryColor, -20)};
    }
    
    /* Text Utilities */
    .text-center { text-align: center; }
    .text-left { text-align: left; }
    .text-right { text-align: right; }
    
    .text-uppercase {
      text-transform: uppercase;
      letter-spacing: var(--tracking-wider);
    }
    
    .text-muted {
      color: var(--color-text-muted);
    }
    
    .text-primary {
      color: ${config.primaryColor};
    }
    
    .font-light { font-weight: 300; }
    .font-normal { font-weight: 400; }
    .font-medium { font-weight: 500; }
    .font-semibold { font-weight: 600; }
    .font-bold { font-weight: 700; }
    
    /* Text Reveal Animation Classes */
    .text-reveal {
      overflow: hidden;
    }
    
    .text-reveal > * {
      display: inline-block;
      transform: translateY(100%);
      will-change: transform;
    }
    
    .text-reveal.revealed > * {
      transform: translateY(0);
    }
    
    /* Highlighted Text */
    .highlight {
      position: relative;
      display: inline;
    }
    
    .highlight::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0.1em;
      width: 100%;
      height: 0.3em;
      background: ${config.primaryColor}30;
      z-index: -1;
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.4s ease;
    }
    
    .highlight:hover::after,
    .highlight.active::after {
      transform: scaleX(1);
    }
    
    /* Quote Styles */
    blockquote {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      font-style: italic;
      line-height: var(--leading-relaxed);
      border-left: 4px solid ${config.primaryColor};
      padding-left: 1.5rem;
      margin: 2rem 0;
    }
    
    /* List Styles */
    ul, ol {
      padding-left: 1.5rem;
      margin: 1rem 0;
    }
    
    li {
      margin-bottom: 0.5rem;
      line-height: var(--leading-relaxed);
    }
    
    /* Labels and Tags */
    .label {
      display: inline-block;
      font-size: var(--text-xs);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: var(--tracking-widest);
      padding: 0.375rem 0.75rem;
      background: ${config.primaryColor}15;
      color: ${config.primaryColor};
      border-radius: 50px;
    }
    
    /* Responsive Typography */
    @media (max-width: 768px) {
      html {
        font-size: 15px;
      }
    }
  `;
}

// Utility function to adjust color brightness
function adjustColor(color: string, amount: number): string {
  const hex = color.replace('#', '');
  const r = Math.max(0, Math.min(255, parseInt(hex.slice(0, 2), 16) + amount));
  const g = Math.max(0, Math.min(255, parseInt(hex.slice(2, 4), 16) + amount));
  const b = Math.max(0, Math.min(255, parseInt(hex.slice(4, 6), 16) + amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}
