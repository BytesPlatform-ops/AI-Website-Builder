/**
 * Website Generation Preview
 * Shows what websites look like for each industry
 */

// Industry design configurations (extracted from the codebase)
const INDUSTRY_CONFIGS = {
  technology: {
    name: 'Technology / SaaS',
    colors: {
      primary: '#2563eb',    // Blue
      secondary: '#1e40af',  // Dark Blue
      accent: '#3b82f6',     // Light Blue
      background: '#ffffff',
      text: '#1f2937'
    },
    fonts: {
      heading: 'Inter',
      body: 'Inter'
    },
    sections: ['hero', 'features', 'how-it-works', 'pricing', 'testimonials', 'integrations', 'cta'],
    ctas: ['Get Started', 'Start Free Trial', 'Book a Demo', 'Learn More'],
    trustSignals: ['Trusted by X Companies', 'Uptime SLA', 'Security Certified'],
    heroStyles: ['Split Screen', 'Video Background', 'Animated Text']
  },

  restaurant: {
    name: 'Restaurant / Dining',
    colors: {
      primary: '#dc2626',    // Warm Red
      secondary: '#f97316',  // Orange
      accent: '#fbbf24',     // Amber
      background: '#fffbeb',
      text: '#451a03'
    },
    fonts: {
      heading: 'Playfair Display',
      body: 'Raleway'
    },
    sections: ['hero', 'featured-menu', 'about-story', 'full-menu', 'testimonials', 'location', 'reservation-cta'],
    ctas: ['Order Online', 'Reserve a Table', 'View Menu', 'Call Us'],
    trustSignals: ['Yelp Rating', 'Years in Business', 'Local Favorite'],
    heroStyles: ['Full Image', 'Split with Menu', 'Video Background']
  },

  healthcare: {
    name: 'Healthcare / Medical',
    colors: {
      primary: '#0ea5e9',    // Sky Blue
      secondary: '#0284c7',  // Ocean Blue
      accent: '#06b6d4',     // Cyan
      background: '#f0f9ff',
      text: '#0c4a6e'
    },
    fonts: {
      heading: 'Quicksand',
      body: 'Open Sans'
    },
    sections: ['hero', 'services', 'team', 'patient-info', 'testimonials', 'insurance', 'appointment', 'location'],
    ctas: ['Book Appointment', 'Call Now', 'Patient Portal', 'Learn More'],
    trustSignals: ['Board Certified', 'Years of Care', 'Patient Reviews'],
    heroStyles: ['Clean Minimal', 'Split Screen', 'Team Photo']
  },

  creative: {
    name: 'Creative / Design Agency',
    colors: {
      primary: '#18181b',    // Near Black
      secondary: '#a855f7',  // Purple
      accent: '#d946ef',     // Fuchsia
      background: '#fafafa',
      text: '#18181b'
    },
    fonts: {
      heading: 'Poppins',
      body: 'Space Mono'
    },
    sections: ['hero', 'portfolio-grid', 'services', 'about', 'process', 'testimonials', 'contact'],
    ctas: ['View Portfolio', 'Get a Quote', 'Start a Project', 'Book a Session'],
    trustSignals: ['Projects Completed', 'Happy Clients', 'Awards'],
    heroStyles: ['Portfolio Showcase', 'Video Reel', 'Animated Text']
  },

  ecommerce: {
    name: 'E-commerce / Retail',
    colors: {
      primary: '#111827',    // Dark Gray
      secondary: '#4f46e5',  // Indigo
      accent: '#ec4899',     // Pink
      background: '#ffffff',
      text: '#111827'
    },
    fonts: {
      heading: 'Montserrat',
      body: 'Roboto'
    },
    sections: ['hero', 'featured-products', 'categories', 'bestsellers', 'about-brand', 'reviews', 'newsletter'],
    ctas: ['Shop Now', 'View Collection', 'Get 10% Off', 'Explore'],
    trustSignals: ['Free Shipping', 'Easy Returns', 'Secure Checkout'],
    heroStyles: ['Product Showcase', 'Carousel', 'Split Screen']
  },

  legal: {
    name: 'Legal / Law Firm',
    colors: {
      primary: '#1e3a5f',    // Navy Blue
      secondary: '#b8860b',  // Dark Gold
      accent: '#1e40af',     // Royal Blue
      background: '#f8fafc',
      text: '#1e293b'
    },
    fonts: {
      heading: 'Georgia',
      body: 'Helvetica'
    },
    sections: ['hero', 'practice-areas', 'attorney-profiles', 'case-results', 'testimonials', 'free-consultation', 'contact'],
    ctas: ['Free Consultation', 'Schedule a Call', 'Get Legal Help', 'Contact Us'],
    trustSignals: ['Years of Experience', 'Cases Won', 'Super Lawyers'],
    heroStyles: ['Professional Photo', 'Split Screen', 'Minimal Text']
  },

  fitness: {
    name: 'Fitness / Gym',
    colors: {
      primary: '#dc2626',    // Red
      secondary: '#111827',  // Black
      accent: '#f97316',     // Orange
      background: '#18181b',
      text: '#ffffff'
    },
    fonts: {
      heading: 'Poppins',
      body: 'Roboto'
    },
    sections: ['hero', 'programs', 'trainers', 'schedule', 'pricing', 'testimonials', 'trial-cta', 'location'],
    ctas: ['Start Your Journey', 'Free Trial', 'Join Now', 'Book a Session'],
    trustSignals: ['Certified Trainers', 'Success Stories', 'Member Count'],
    heroStyles: ['Video Background', 'Parallax', 'Split Screen']
  },

  education: {
    name: 'Education / Academy',
    colors: {
      primary: '#059669',    // Emerald
      secondary: '#0891b2',  // Cyan
      accent: '#14b8a6',     // Teal
      background: '#f0fdfa',
      text: '#134e4a'
    },
    fonts: {
      heading: 'Source Sans Pro',
      body: 'Merriweather'
    },
    sections: ['hero', 'programs', 'instructors', 'success-stories', 'enrollment', 'faq', 'contact'],
    ctas: ['Enroll Now', 'Learn More', 'Get Course Info', 'Schedule Tour'],
    trustSignals: ['Students Taught', 'Success Rate', 'Certifications'],
    heroStyles: ['Campus Photo', 'Student Testimonial', 'Split Screen']
  }
};

// Hero component variants we've built
const HERO_VARIANTS = [
  'parallax',
  'gradientMesh', 
  'videoBackground',
  'splitScreen',
  'animatedText',
  'carousel',
  'minimal',
  'asymmetric',
  'floatingCards',
  'featured'
];

console.log('\n' + '='.repeat(60));
console.log('🌐 WEBSITE BUILDER - WHAT WE GENERATE FOR EACH INDUSTRY');
console.log('='.repeat(60) + '\n');

// Show each industry
for (const [key, config] of Object.entries(INDUSTRY_CONFIGS)) {
  console.log(`\n${'━'.repeat(50)}`);
  console.log(`📌 ${config.name.toUpperCase()}`);
  console.log('━'.repeat(50));
  
  // Colors
  console.log('\n🎨 Color Scheme:');
  console.log(`   Primary:    ${config.colors.primary} ■`);
  console.log(`   Secondary:  ${config.colors.secondary} ■`);
  console.log(`   Accent:     ${config.colors.accent} ■`);
  console.log(`   Background: ${config.colors.background}`);
  
  // Typography
  console.log('\n🔤 Typography:');
  console.log(`   Heading: ${config.fonts.heading}`);
  console.log(`   Body:    ${config.fonts.body}`);
  
  // Sections
  console.log('\n📄 Page Sections:');
  config.sections.forEach((section, i) => {
    console.log(`   ${i + 1}. ${section}`);
  });
  
  // CTAs
  console.log('\n🔘 Call-to-Action Buttons:');
  config.ctas.forEach(cta => {
    console.log(`   • [${cta}]`);
  });
  
  // Trust Signals
  console.log('\n✓ Trust Signals:');
  config.trustSignals.forEach(signal => {
    console.log(`   • ${signal}`);
  });
  
  // Hero styles recommended
  console.log('\n🖼️ Recommended Hero Styles:');
  config.heroStyles.forEach(style => {
    console.log(`   • ${style}`);
  });
}

// Show our hero components
console.log('\n\n' + '='.repeat(60));
console.log('🎯 HERO COMPONENTS WE\'VE BUILT (10 Variants)');
console.log('='.repeat(60) + '\n');

HERO_VARIANTS.forEach((variant, i) => {
  console.log(`${i + 1}. ${variant}`);
});

// Summary
console.log('\n\n' + '='.repeat(60));
console.log('📊 IMPLEMENTATION STATUS');
console.log('='.repeat(60));
console.log(`
✅ Industry Detection:     8 industries configured
✅ Design Tokens:          Colors, fonts, spacing per industry
✅ Hero Components:        10 variants implemented
✅ Section Order:          Industry-specific layouts
✅ CTA Buttons:            Industry-appropriate copy
✅ Trust Signals:          Industry-specific credibility
✅ AI Content:             GPT-4 integration ready
✅ Variation Generator:    3 options per request

⏳ Remaining Components:
   • Service sections:     9 variants (not implemented)
   • About sections:       10 variants (not implemented)
   • Testimonial sections: 8 variants (not implemented)
   • CTA sections:         10 variants (not implemented)
   • Portfolio sections:   8 variants (not implemented)
`);

console.log('='.repeat(60));
console.log('🏁 Website generation framework is FUNCTIONAL');
console.log('   Just need more component variants for full coverage');
console.log('='.repeat(60) + '\n');
