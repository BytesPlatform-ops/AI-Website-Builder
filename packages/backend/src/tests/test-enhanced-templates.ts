/**
 * Test Enhanced Template Generation
 * 
 * This script tests the new enhanced template system with GSAP animations
 */

import path from 'path';
import fs from 'fs/promises';

// Import the component library directly to test
import { assembleTemplate, TemplateType, TEMPLATE_PRESETS } from '../components/assembler';

async function testEnhancedGeneration() {
  console.log('🧪 Testing Enhanced Template Generation\n');

  const testCases: Array<{
    name: string;
    templateType: TemplateType;
    businessName: string;
    tagline: string;
  }> = [
    {
      name: 'Portfolio',
      templateType: 'portfolio',
      businessName: 'Creative Studio X',
      tagline: 'Award-winning design & development',
    },
    {
      name: 'Business',
      templateType: 'business',
      businessName: 'Smith & Associates Law Firm',
      tagline: 'Trusted legal counsel since 1985',
    },
    {
      name: 'Startup',
      templateType: 'startup',
      businessName: 'TechFlow AI',
      tagline: 'Next-generation automation platform',
    },
  ];

  const outputDir = path.join(__dirname, '../../generated-sites/test-enhanced');

  // Create output directory
  await fs.mkdir(outputDir, { recursive: true });

  for (const testCase of testCases) {
    console.log(`\n📝 Testing ${testCase.name} template...`);

    const preset = TEMPLATE_PRESETS[testCase.templateType];
    console.log(`   Preloader: ${preset.preloader}`);
    console.log(`   Hero Style: ${preset.heroStyle}`);
    console.log(`   Dark Mode: ${preset.darkMode}`);
    console.log(`   Animation Intensity: ${preset.animationIntensity}`);

    try {
      const result = assembleTemplate({
        templateType: testCase.templateType,
        businessName: testCase.businessName,
        tagline: testCase.tagline,
        about: 'We are a dedicated team committed to delivering exceptional results for our clients. With years of experience and a passion for excellence, we help businesses achieve their goals.',
        services: [
          { title: 'Consulting', description: 'Expert guidance for your business needs' },
          { title: 'Development', description: 'Custom solutions built for growth' },
          { title: 'Design', description: 'Beautiful experiences that convert' },
        ],
        contactInfo: {
          email: 'hello@example.com',
          phone: '(555) 123-4567',
          address: '123 Main Street, City, State 12345',
        },
        testimonials: [
          {
            quote: 'Outstanding service! They exceeded our expectations.',
            author: 'John Doe',
            role: 'CEO',
            company: 'Tech Corp',
          },
          {
            quote: 'Professional and reliable. Highly recommended!',
            author: 'Jane Smith',
            role: 'Director',
            company: 'Innovation Inc',
          },
        ],
        aboutStats: [
          { value: '10+', label: 'Years Experience' },
          { value: '500+', label: 'Happy Clients' },
          { value: '99%', label: 'Satisfaction' },
        ],
        socialLinks: {
          twitter: 'https://twitter.com/example',
          linkedin: 'https://linkedin.com/company/example',
        },
      });

      // Create folder for this template
      const templateDir = path.join(outputDir, testCase.templateType);
      await fs.mkdir(templateDir, { recursive: true });

      // Write files
      await fs.writeFile(path.join(templateDir, 'index.html'), result.html);
      await fs.writeFile(path.join(templateDir, 'styles.css'), result.css);
      await fs.writeFile(path.join(templateDir, 'script.js'), result.js);

      console.log(`   ✅ Generated successfully!`);
      console.log(`   📄 HTML: ${result.html.length} bytes`);
      console.log(`   🎨 CSS: ${result.css.length} bytes`);
      console.log(`   ⚡ JS: ${result.js.length} bytes`);

      // Check for key features
      const hasPreloader = result.html.includes('preloader');
      const hasGSAP = result.html.includes('gsap');
      const hasScrollProgress = result.html.includes('scroll-progress');
      const hasAnimations = result.js.includes('gsap');

      console.log(`   🔍 Features:`);
      console.log(`      - Preloader: ${hasPreloader ? '✅' : '❌'}`);
      console.log(`      - GSAP CDN: ${hasGSAP ? '✅' : '❌'}`);
      console.log(`      - Scroll Progress: ${hasScrollProgress ? '✅' : '❌'}`);
      console.log(`      - GSAP Animations: ${hasAnimations ? '✅' : '❌'}`);

    } catch (error) {
      console.log(`   ❌ Error: ${error}`);
      throw error;
    }
  }

  console.log(`\n✨ All tests completed!`);
  console.log(`📁 Output directory: ${outputDir}`);
}

// Run test
testEnhancedGeneration().catch(console.error);
