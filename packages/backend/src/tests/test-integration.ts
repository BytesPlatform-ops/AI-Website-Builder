/**
 * Test script to verify enhanced templates are integrated into the AI builder
 */

import { siteGeneratorService } from '../services/site-generator.service';
import * as fs from 'fs';
import * as path from 'path';

async function testEnhancedIntegration() {
  console.log('🧪 Testing Enhanced Template Integration...\n');

  const testData = {
    siteId: 'test-integration-' + Date.now(),
    businessName: 'TechVision Studios',
    tagline: 'Building Tomorrow\'s Technology Today',
    about: 'We help startups and enterprises build cutting-edge software solutions with AI, cloud, and modern development practices.',
    services: [
      'AI & Machine Learning Solutions',
      'Cloud Architecture & DevOps', 
      'Custom Software Development',
      'Digital Transformation Consulting'
    ],
    templateId: 'enhanced',
    contactInfo: {
      email: 'hello@techvision.io',
      phone: '+1 (555) 123-4567',
      address: '123 Innovation Drive, San Francisco, CA'
    },
    colors: {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#ec4899'
    }
  };

  try {
    console.log('📋 Test Configuration:');
    console.log(`   Business: ${testData.businessName}`);
    console.log(`   Type: ${testData.businessType}`);
    console.log(`   Style: ${testData.style}`);
    console.log('');

    console.log('🚀 Generating site with ENHANCED templates...');
    const startTime = Date.now();

    const result = await siteGeneratorService.generateSite({
      ...testData,
      useEnhancedTemplate: true,  // This should now be passed from site.service.ts
      templateType: 'startup'
    });

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`✅ Generation completed in ${duration}s\n`);

    // Check the output
    console.log('📂 Output Details:');
    console.log(`   Site ID: ${result.siteId}`);
    console.log(`   Folder: ${result.folderPath}`);

    // Read the generated HTML to verify it has enhanced features
    const indexPath = path.join(result.folderPath, 'index.html');
    if (fs.existsSync(indexPath)) {
      const html = fs.readFileSync(indexPath, 'utf-8');
      const fileSize = (Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1);
      
      console.log(`   HTML Size: ${fileSize} KB`);
      
      // Check for enhanced template markers
      const hasGSAP = html.includes('gsap') || html.includes('GSAP');
      const hasPreloader = html.includes('preloader') || html.includes('loading-screen');
      const hasAnimations = html.includes('data-animate') || html.includes('gsap.to') || html.includes('gsap.from');
      const hasScrollTrigger = html.includes('ScrollTrigger');
      const hasPremiumCSS = html.includes('--primary') && html.includes('cubic-bezier');
      
      console.log('\n🔍 Enhanced Features Check:');
      console.log(`   ✓ GSAP Library: ${hasGSAP ? '✅ Found' : '❌ Missing'}`);
      console.log(`   ✓ Preloader: ${hasPreloader ? '✅ Found' : '❌ Missing'}`);
      console.log(`   ✓ Animations: ${hasAnimations ? '✅ Found' : '❌ Missing'}`);
      console.log(`   ✓ ScrollTrigger: ${hasScrollTrigger ? '✅ Found' : '❌ Missing'}`);
      console.log(`   ✓ Premium CSS: ${hasPremiumCSS ? '✅ Found' : '❌ Missing'}`);
      
      const enhancedScore = [hasGSAP, hasPreloader, hasAnimations, hasScrollTrigger, hasPremiumCSS].filter(Boolean).length;
      
      console.log(`\n📊 Enhanced Template Score: ${enhancedScore}/5`);
      
      if (enhancedScore >= 4) {
        console.log('🎉 SUCCESS! Enhanced templates are properly integrated!\n');
      } else if (enhancedScore >= 2) {
        console.log('⚠️  PARTIAL - Some enhanced features are present but not all.\n');
      } else {
        console.log('❌ FAILED - Enhanced templates are NOT being used.\n');
      }

      // Show preview path
      console.log(`🌐 Preview: file://${indexPath}`);
      
    } else {
      console.log('❌ index.html not found!');
    }

  } catch (error) {
    console.error('❌ Error during generation:', error);
  }
}

testEnhancedIntegration();
