# Enhanced Template System

This document describes the new enhanced template system that uses CodeGrid-quality GSAP animations and premium components.

## Overview

The enhanced template system provides three professionally designed template types:

| Template Type | Best For | Style | Animations |
|--------------|----------|-------|------------|
| **Portfolio** | Creative agencies, designers, photographers | Dark mode, dramatic | High intensity GSAP |
| **Business** | Law firms, consulting, professional services | Light mode, subtle | Subtle transitions |
| **Startup** | Tech companies, SaaS, apps | Modern light, energetic | Moderate GSAP |

## Usage

### Enable Enhanced Templates

When generating a site, set `useEnhancedTemplate: true`:

```typescript
const result = await siteGeneratorService.generateSite({
  siteId: 'your-site-id',
  businessName: 'My Business',
  // ... other fields
  useEnhancedTemplate: true,  // Enable enhanced templates
  templateType: 'portfolio',   // Optional: 'portfolio' | 'business' | 'startup'
});
```

If `templateType` is not specified, the system automatically detects the best template based on the business industry.

### Template Detection

The system analyzes the business industry to determine the best template:

- **Portfolio**: Creative, photography, design, art, music, film, freelance
- **Business**: Legal, finance, consulting, healthcare, real estate
- **Startup**: Technology, SaaS, software, fintech, AI, ecommerce

## Component Library

Located in `/packages/backend/src/components/`:

### Animations (`/animations`)
- `generateTextRevealScript()` - Character-by-character text reveals
- `generateStaggerAnimationScript()` - Staggered element animations
- `generateScrollTriggerScript()` - Scroll-triggered animations
- `generateParallaxScript()` - Parallax effects
- `generateMagneticButtonScript()` - Magnetic button hover effects

### Preloaders (`/preloaders`)
- `counter-reveal` - Sony Music style counter (0-100%)
- `blocks-reveal` - 6-block grid reveal
- `progress-bar` - Linear progress bar with clip-path
- `minimal-fade` - Simple fade out

### Heroes (`/heroes`)
- `gsap-reveal` - Blocks reveal with video background
- `text-reveal` - Character-by-character headline animation
- `split-image` - Split layout with image
- `portfolio-grid` - Editorial grid with nav items

### Sections (`/sections`)
- `generateServicesSection()` - Grid with hover animations
- `generateAboutSection()` - With stats and image
- `generateTestimonialsSection()` - Carousel with autoplay
- `generateContactSection()` - Form with validation

### Effects (`/effects`)
- Button hover effects
- Card reveal effects
- Gradient backgrounds
- Cursor effects (portfolio mode)
- Image hover effects

### Typography (`/typography`)
- 8 font pairing presets
- Dynamic Google Fonts loading
- Responsive typography scales

## Template Presets

### Portfolio
```javascript
{
  preloader: 'counter-reveal',
  heroStyle: 'text-reveal',
  darkMode: true,
  animationIntensity: 'high',
  fonts: { heading: 'Space Grotesk', body: 'Inter' },
  colors: {
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#f59e0b',
    background: '#0a0a0a',
    text: '#ffffff',
  }
}
```

### Business
```javascript
{
  preloader: 'minimal-fade',
  heroStyle: 'split-image',
  darkMode: false,
  animationIntensity: 'subtle',
  fonts: { heading: 'Playfair Display', body: 'Source Sans Pro' },
  colors: {
    primary: '#1e40af',
    secondary: '#3b82f6',
    accent: '#059669',
    background: '#ffffff',
    text: '#1e293b',
  }
}
```

### Startup
```javascript
{
  preloader: 'progress-bar',
  heroStyle: 'gsap-reveal',
  darkMode: false,
  animationIntensity: 'moderate',
  fonts: { heading: 'Sora', body: 'Inter' },
  colors: {
    primary: '#7c3aed',
    secondary: '#06b6d4',
    accent: '#f43f5e',
    background: '#fafafa',
    text: '#18181b',
  }
}
```

## Key Features

### GSAP Integration
All templates include GSAP 3.12.5 from CDN with:
- Core GSAP library
- CustomEase plugin
- Scroll-triggered animations
- Performance-optimized transforms

### Preloaders
Each template has a unique preloader that:
- Prevents content flash
- Creates anticipation
- Enables hero entrance animations
- Supports custom branding

### Responsive Design
- Mobile-first CSS
- Fluid typography
- Touch-optimized interactions
- Reduced motion support

### SEO Optimized
- Semantic HTML5
- Open Graph meta tags
- Theme color
- Proper heading hierarchy

## File Structure

Generated sites include:
```
├── index.html      # Main HTML with embedded preloader CSS
├── styles.css      # Complete stylesheet
├── script.js       # GSAP animations and interactions
├── favicon.ico     # Site icon
└── assets/
    └── images/     # Logo and uploaded images
```

## Customization

### Override Colors
Pass custom colors to override template defaults:

```typescript
{
  colors: {
    primary: '#ff6b35',
    secondary: '#f7c59f',
    accent: '#2ec4b6',
  }
}
```

### Custom Testimonials
```typescript
{
  testimonials: [
    {
      quote: 'Amazing work!',
      author: 'John Doe',
      role: 'CEO',
      company: 'Tech Corp',
    }
  ]
}
```

### Custom Stats
```typescript
{
  stats: [
    { value: '15+', label: 'Years Experience' },
    { value: '1000+', label: 'Projects Delivered' },
  ]
}
```

## Testing

Run the test script:
```bash
cd packages/backend
npx tsx src/tests/test-enhanced-templates.ts
```

This generates test sites in `/generated-sites/test-enhanced/`.

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13.1+
- Edge 80+

GSAP animations gracefully degrade on older browsers.
