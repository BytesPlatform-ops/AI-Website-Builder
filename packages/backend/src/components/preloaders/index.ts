/**
 * Premium Preloader Components
 * Inspired by CodeGrid's loading animations
 */

export type PreloaderStyle = 
  | 'counter-reveal' 
  | 'progress-bar' 
  | 'logo-reveal' 
  | 'blocks-reveal' 
  | 'minimal-fade';

export interface PreloaderConfig {
  style: PreloaderStyle;
  duration: number;
  primaryColor: string;
  backgroundColor: string;
  businessName: string;
}

/**
 * Generate counter-based preloader (Sony Music style)
 */
export function generateCounterPreloaderHTML(config: PreloaderConfig): string {
  return `
    <div class="preloader" id="preloader">
      <div class="preloader-counter">
        <h1 class="counter-value">0</h1>
      </div>
      <div class="preloader-progress">
        <div class="progress-bar"></div>
      </div>
    </div>
  `;
}

export function generateCounterPreloaderCSS(config: PreloaderConfig): string {
  return `
    .preloader {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: ${config.backgroundColor};
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      will-change: opacity;
    }
    
    .preloader-counter {
      position: relative;
      overflow: hidden;
    }
    
    .preloader-counter h1 {
      font-size: clamp(4rem, 15vw, 15rem);
      font-weight: 300;
      color: ${config.primaryColor};
      line-height: 1;
      font-family: var(--font-heading);
    }
    
    .preloader-progress {
      position: absolute;
      bottom: 20%;
      left: 10%;
      width: 80%;
      height: 2px;
      background: rgba(255, 255, 255, 0.1);
      overflow: hidden;
    }
    
    .preloader-progress .progress-bar {
      width: 0%;
      height: 100%;
      background: ${config.primaryColor};
      will-change: width;
    }
    
    .preloader.loaded {
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.5s ease;
    }
  `;
}

export function generateCounterPreloaderJS(config: PreloaderConfig): string {
  return `
// Counter Preloader Animation
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  
  const counterElement = preloader.querySelector('.counter-value');
  const progressBar = preloader.querySelector('.progress-bar');
  const counter = { value: 0 };
  
  const tl = gsap.timeline({
    onComplete: () => {
      // Animate out the preloader
      gsap.to(preloader, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => {
          preloader.classList.add('loaded');
          preloader.style.display = 'none';
          // Trigger page reveal animations
          if (typeof initPageReveal === 'function') {
            initPageReveal();
          }
        }
      });
    }
  });
  
  tl.to(counter, {
    value: 100,
    duration: ${config.duration},
    ease: 'power3.out',
    onUpdate: () => {
      const val = Math.floor(counter.value);
      counterElement.textContent = val;
    }
  });
  
  tl.to(progressBar, {
    width: '100%',
    duration: ${config.duration},
    ease: 'power3.out',
  }, 0);
}

document.addEventListener('DOMContentLoaded', initPreloader);
`;
}

/**
 * Generate blocks reveal preloader (FPKPXTF style)
 */
export function generateBlocksPreloaderHTML(config: PreloaderConfig): string {
  return `
    <div class="preloader-blocks" id="preloader">
      <div class="blocks">
        <div class="block"></div>
        <div class="block"></div>
        <div class="block"></div>
        <div class="block"></div>
        <div class="block"></div>
        <div class="block"></div>
      </div>
      <div class="preloader-counter">
        <div class="counter-wrap">
          <p>3</p>
          <p>2</p>
          <p>1</p>
        </div>
      </div>
    </div>
  `;
}

export function generateBlocksPreloaderCSS(config: PreloaderConfig): string {
  return `
    .preloader-blocks {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 9999;
      pointer-events: none;
    }
    
    .blocks {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
    }
    
    .block {
      flex: 1;
      height: 100%;
      background: ${config.backgroundColor};
      clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
      will-change: clip-path;
    }
    
    .preloader-counter {
      position: absolute;
      bottom: 4rem;
      left: 50%;
      transform: translateX(-50%);
      width: 40px;
      height: 40px;
      overflow: hidden;
    }
    
    .counter-wrap {
      position: relative;
    }
    
    .counter-wrap p {
      font-size: 2rem;
      font-weight: 500;
      color: ${config.primaryColor};
      line-height: 1.2;
      text-align: center;
    }
  `;
}

export function generateBlocksPreloaderJS(config: PreloaderConfig): string {
  return `
// Blocks Reveal Preloader
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  
  const blocks = preloader.querySelectorAll('.block');
  const counterWrap = preloader.querySelector('.counter-wrap');
  
  gsap.set(counterWrap, { y: 0 });
  
  const tl = gsap.timeline({
    delay: 0.5,
    onComplete: () => {
      preloader.style.display = 'none';
      if (typeof initPageReveal === 'function') {
        initPageReveal();
      }
    }
  });
  
  // Countdown
  tl.to(counterWrap, { y: '-40px', duration: 0.5, ease: 'power3.out', delay: 0.5 });
  tl.to(counterWrap, { y: '-80px', duration: 0.5, ease: 'power3.out', delay: 0.5 });
  tl.to(counterWrap, { y: '-120px', duration: 0.5, ease: 'power3.out', delay: 0.5 });
  
  // Reveal blocks
  tl.to(blocks, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    duration: 0.75,
    stagger: { amount: 0.5, from: 'random' },
    ease: 'power3.out',
  });
}

document.addEventListener('DOMContentLoaded', initPreloader);
`;
}

/**
 * Generate progress bar preloader (BloomParis style)
 */
export function generateProgressPreloaderHTML(config: PreloaderConfig): string {
  return `
    <div class="preloader-progress-full" id="preloader">
      <div class="preloader-content">
        <div class="preloader-text">
          <span class="loading-text">loading</span>
          <span class="loading-counter">/<span id="counter">0</span></span>
        </div>
      </div>
      <div class="preloader-bar">
        <div class="preloader-bar-inner"></div>
      </div>
    </div>
  `;
}

export function generateProgressPreloaderCSS(config: PreloaderConfig): string {
  return `
    .preloader-progress-full {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: ${config.backgroundColor};
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      clip-path: polygon(0% 45%, 0% 45%, 0% 55%, 0% 55%);
      will-change: clip-path;
    }
    
    .preloader-content {
      position: absolute;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
      width: 25vw;
      padding: 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .preloader-text {
      display: flex;
      gap: 1rem;
      color: ${config.primaryColor};
      font-size: 0.875rem;
      font-weight: 500;
      text-transform: uppercase;
    }
    
    .preloader-bar {
      position: absolute;
      bottom: 30%;
      left: 10%;
      width: 80%;
      height: 2px;
      background: rgba(255, 255, 255, 0.1);
    }
    
    .preloader-bar-inner {
      width: 0%;
      height: 100%;
      background: ${config.primaryColor};
      will-change: width;
    }
  `;
}

export function generateProgressPreloaderJS(config: PreloaderConfig): string {
  return `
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
`;
}

/**
 * Get preloader by style
 */
export function getPreloader(config: PreloaderConfig): { html: string; css: string; js: string } {
  switch (config.style) {
    case 'counter-reveal':
      return {
        html: generateCounterPreloaderHTML(config),
        css: generateCounterPreloaderCSS(config),
        js: generateCounterPreloaderJS(config),
      };
    case 'blocks-reveal':
      return {
        html: generateBlocksPreloaderHTML(config),
        css: generateBlocksPreloaderCSS(config),
        js: generateBlocksPreloaderJS(config),
      };
    case 'progress-bar':
      return {
        html: generateProgressPreloaderHTML(config),
        css: generateProgressPreloaderCSS(config),
        js: generateProgressPreloaderJS(config),
      };
    case 'minimal-fade':
    default:
      return {
        html: `<div class="preloader-minimal" id="preloader"><div class="loader-spinner"></div></div>`,
        css: `
          .preloader-minimal {
            position: fixed;
            inset: 0;
            background: ${config.backgroundColor};
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
          }
          .loader-spinner {
            width: 40px;
            height: 40px;
            border: 3px solid rgba(255,255,255,0.1);
            border-top-color: ${config.primaryColor};
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin { to { transform: rotate(360deg); } }
          .preloader-minimal.loaded { opacity: 0; pointer-events: none; }
        `,
        js: `
          document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
              const preloader = document.getElementById('preloader');
              preloader.classList.add('loaded');
              setTimeout(() => { preloader.style.display = 'none'; }, 500);
            }, 1500);
          });
        `,
      };
  }
}
