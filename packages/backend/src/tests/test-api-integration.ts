/**
 * Test API Integration
 * Tests that the actual site generation uses enhanced templates
 */

import { siteGeneratorService } from '../services/site-generator.service';
import fs from 'fs/promises';
import path from 'path';

async function testEnhancedIntegration() {
  console.log('🧪 Testing Enhanced Template Integration...\n');

  const testInput = {
    siteId: 'integration-test-' + Date.now(),
    businessName: 'NextWave Marketing',
    tagline: 'Elevate Your Brand',
    about: 'We are a cutting-edge marketing agency specializing in digital transformation, brand strategy, and creative campaigns that drive results.',
    services: [
      'Brand Strategy',
      'Digital Marketing',
      'Social Media Management',
      'Content Creation',
      'SEO Optimization',
    ],
    contactInfo: {
      email: 'hello@nextwavemarketing.com',
      phone: '+1 (555) 987-6543',
      address: '456 Innovation Drive, Suite 200',
    },
    templateId: 'modern-business',
    // THIS IS THE KEY FLAG
    useEnhancedTemplate: true,
  };

  try {
    console.log('📝 Generating site with useEnhancedTemplate: true');
    const result = await siteGeneratorService.generateSite(testInput);
    
    console.log('\n✅ Site generated successfully!');
    console.log('   📁 Folder:', result.folderPath);
    console.log('   📄 Files:', result.files.join(', '));
    
    // Read the generated HTML to verify it has GSAP
    const htmlPath = path.join(result.folderPath, 'index.html');
    const html = await fs.readFile(htmlPath, 'utf-8');
    
    // Check for enhanced template markers
    const hasGSAP = html.includes('gsap.min.js');
    const hasPreloader = html.includes('preloader');
    const hasScrollProgress = html.includes('scroll-progress');
    const hasAnimations = html.includes('initScrollAnimations');
    const hasEmbeddedStyles = html.includes('<style>') && html.includes(':root');
    
    console.log('\n🔍 Enhanced Template Verification:');
    console.log('   ✓ GSAP Library:', hasGSAP ? '✅' : '❌');
    console.log('   ✓ Preloader:', hasPreloader ? '✅' : '❌');
    console.log('   ✓ Scroll Progress:', hasScrollProgress ? '✅' : '❌');
    console.log('   ✓ Animations:', hasAnimations ? '✅' : '❌');
    console.log('   ✓ Embedded Styles:', hasEmbeddedStyles ? '✅' : '❌');
    
    const allPassed = hasGSAP && hasPreloader && hasScrollProgress && hasAnimations && hasEmbeddedStyles;
    console.log('\n' + (allPassed ? '🎉 ALL CHECKS PASSED - Enhanced templates are working!' : '⚠️ SOME CHECKS FAILED'));
    console.log('   HTML Size:', (html.length / 1024).toFixed(1), 'KB');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

testEnhancedIntegration();
