/**
 * Visual Effects and CSS Utilities
 */

export interface EffectsConfig {
  primaryColor: string;
  accentColor: string;
  darkMode?: boolean;
}

/**
 * Generate premium button styles with hover effects
 */
export function generateButtonStyles(config: EffectsConfig): string {
  return `
    /* Premium Button Styles */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.875rem 1.75rem;
      font-size: 0.9375rem;
      font-weight: 600;
      text-decoration: none;
      border-radius: 50px;
      border: 2px solid transparent;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
      overflow: hidden;
    }
    
    .btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255,255,255,0.2), transparent);
      transform: translateX(-100%);
      transition: transform 0.6s ease;
    }
    
    .btn:hover::before {
      transform: translateX(100%);
    }
    
    .btn-primary {
      background: ${config.primaryColor};
      color: white;
    }
    
    .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px -5px ${config.primaryColor}50;
    }
    
    .btn-secondary {
      background: transparent;
      color: var(--color-text);
      border-color: var(--color-border);
    }
    
    .btn-secondary:hover {
      border-color: ${config.primaryColor};
      color: ${config.primaryColor};
    }
    
    .btn-outline {
      background: transparent;
      color: ${config.primaryColor};
      border-color: ${config.primaryColor};
    }
    
    .btn-outline:hover {
      background: ${config.primaryColor};
      color: white;
    }
    
    .btn-light {
      background: white;
      color: var(--color-dark);
    }
    
    .btn-light:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    }
    
    .btn-outline-light {
      background: transparent;
      color: white;
      border-color: rgba(255, 255, 255, 0.3);
    }
    
    .btn-outline-light:hover {
      background: white;
      color: var(--color-dark);
      border-color: white;
    }
    
    .btn-text {
      background: transparent;
      color: ${config.primaryColor};
      padding-left: 0;
      padding-right: 0;
    }
    
    .btn-text:hover {
      opacity: 0.8;
    }
    
    .btn-lg {
      padding: 1rem 2rem;
      font-size: 1rem;
    }
    
    .btn-xl {
      padding: 1.25rem 2.5rem;
      font-size: 1.125rem;
    }
    
    .btn-sm {
      padding: 0.625rem 1.25rem;
      font-size: 0.875rem;
    }
  `;
}

/**
 * Generate card hover effects
 */
export function generateCardEffects(config: EffectsConfig): string {
  return `
    /* Card Hover Effects */
    .card-hover {
      transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .card-hover:hover {
      transform: translateY(-10px);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
    }
    
    .card-lift {
      transition: all 0.4s ease;
    }
    
    .card-lift:hover {
      transform: translateY(-5px) scale(1.02);
    }
    
    .card-glow {
      transition: all 0.4s ease;
    }
    
    .card-glow:hover {
      box-shadow: 0 0 40px ${config.primaryColor}30;
    }
    
    .card-border-animate {
      position: relative;
    }
    
    .card-border-animate::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 2px;
      background: linear-gradient(135deg, ${config.primaryColor}, ${config.accentColor});
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      opacity: 0;
      transition: opacity 0.4s ease;
    }
    
    .card-border-animate:hover::before {
      opacity: 1;
    }
  `;
}

/**
 * Generate gradient backgrounds
 */
export function generateGradientBackgrounds(config: EffectsConfig): string {
  return `
    /* Gradient Backgrounds */
    .bg-gradient-primary {
      background: linear-gradient(135deg, ${config.primaryColor} 0%, ${adjustColor(config.primaryColor, -20)} 100%);
    }
    
    .bg-gradient-accent {
      background: linear-gradient(135deg, ${config.accentColor} 0%, ${adjustColor(config.accentColor, -20)} 100%);
    }
    
    .bg-gradient-mixed {
      background: linear-gradient(135deg, ${config.primaryColor} 0%, ${config.accentColor} 100%);
    }
    
    .bg-gradient-radial {
      background: radial-gradient(circle at 30% 30%, ${config.primaryColor}20 0%, transparent 50%),
                  radial-gradient(circle at 70% 70%, ${config.accentColor}20 0%, transparent 50%);
    }
    
    .bg-mesh {
      background: 
        linear-gradient(135deg, ${config.primaryColor}05 0%, transparent 50%),
        linear-gradient(225deg, ${config.accentColor}05 0%, transparent 50%),
        var(--color-bg);
    }
    
    .bg-noise {
      position: relative;
    }
    
    .bg-noise::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
      opacity: 0.03;
      pointer-events: none;
    }
  `;
}

/**
 * Generate animated decorative elements
 */
export function generateDecorativeElements(config: EffectsConfig): string {
  return `
    /* Decorative Elements */
    .floating-shapes {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
    }
    
    .shape {
      position: absolute;
      border-radius: 50%;
      opacity: 0.5;
      filter: blur(60px);
      animation: float 20s infinite ease-in-out;
    }
    
    .shape-1 {
      width: 400px;
      height: 400px;
      background: ${config.primaryColor};
      top: -200px;
      right: -100px;
      animation-delay: 0s;
    }
    
    .shape-2 {
      width: 300px;
      height: 300px;
      background: ${config.accentColor};
      bottom: -150px;
      left: -100px;
      animation-delay: -5s;
    }
    
    .shape-3 {
      width: 250px;
      height: 250px;
      background: linear-gradient(135deg, ${config.primaryColor}, ${config.accentColor});
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation-delay: -10s;
    }
    
    @keyframes float {
      0%, 100% {
        transform: translate(0, 0) scale(1);
      }
      33% {
        transform: translate(30px, -30px) scale(1.05);
      }
      66% {
        transform: translate(-20px, 20px) scale(0.95);
      }
    }
    
    /* Animated Line */
    .line-animate {
      position: relative;
      overflow: hidden;
    }
    
    .line-animate::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, ${config.primaryColor}, ${config.accentColor});
      transform: translateX(-100%);
      animation: lineSlide 3s ease-in-out infinite;
    }
    
    @keyframes lineSlide {
      0% { transform: translateX(-100%); }
      50% { transform: translateX(0); }
      100% { transform: translateX(100%); }
    }
    
    /* Dot Pattern */
    .dot-pattern {
      background-image: radial-gradient(${config.primaryColor}20 1px, transparent 1px);
      background-size: 20px 20px;
    }
    
    /* Grid Pattern */
    .grid-pattern {
      background-image: 
        linear-gradient(to right, ${config.primaryColor}08 1px, transparent 1px),
        linear-gradient(to bottom, ${config.primaryColor}08 1px, transparent 1px);
      background-size: 40px 40px;
    }
  `;
}

/**
 * Generate cursor effects
 */
export function generateCursorEffects(config: EffectsConfig): string {
  return `
    /* Custom Cursor */
    .custom-cursor {
      pointer-events: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 20px;
      height: 20px;
      border: 2px solid ${config.primaryColor};
      border-radius: 50%;
      transform: translate(-50%, -50%);
      transition: width 0.2s, height 0.2s, border-color 0.2s;
      z-index: 9999;
      mix-blend-mode: difference;
    }
    
    .custom-cursor.hover {
      width: 50px;
      height: 50px;
      background: ${config.primaryColor}20;
    }
    
    .cursor-dot {
      position: fixed;
      top: 0;
      left: 0;
      width: 6px;
      height: 6px;
      background: ${config.primaryColor};
      border-radius: 50%;
      pointer-events: none;
      transform: translate(-50%, -50%);
      z-index: 10000;
    }
    
    @media (max-width: 768px) {
      .custom-cursor,
      .cursor-dot {
        display: none;
      }
    }
  `;
}

/**
 * Generate image effects
 */
export function generateImageEffects(config: EffectsConfig): string {
  return `
    /* Image Effects */
    .img-reveal {
      position: relative;
      overflow: hidden;
    }
    
    .img-reveal img {
      transition: transform 1.5s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .img-reveal::before {
      content: '';
      position: absolute;
      inset: 0;
      background: ${config.primaryColor};
      transform-origin: right;
      transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 1;
    }
    
    .img-reveal.revealed::before {
      transform: scaleX(0);
    }
    
    .img-reveal.revealed img {
      transform: scale(1);
    }
    
    .img-zoom {
      overflow: hidden;
    }
    
    .img-zoom img {
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .img-zoom:hover img {
      transform: scale(1.1);
    }
    
    .img-grayscale {
      filter: grayscale(100%);
      transition: filter 0.4s ease;
    }
    
    .img-grayscale:hover {
      filter: grayscale(0%);
    }
    
    .img-tint {
      position: relative;
    }
    
    .img-tint::after {
      content: '';
      position: absolute;
      inset: 0;
      background: ${config.primaryColor};
      mix-blend-mode: multiply;
      opacity: 0.3;
      transition: opacity 0.4s ease;
    }
    
    .img-tint:hover::after {
      opacity: 0;
    }
  `;
}

// Utility function to adjust color brightness
function adjustColor(color: string, amount: number): string {
  // Simple color adjustment - in production, use a proper color library
  const hex = color.replace('#', '');
  const r = Math.max(0, Math.min(255, parseInt(hex.slice(0, 2), 16) + amount));
  const g = Math.max(0, Math.min(255, parseInt(hex.slice(2, 4), 16) + amount));
  const b = Math.max(0, Math.min(255, parseInt(hex.slice(4, 6), 16) + amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}
