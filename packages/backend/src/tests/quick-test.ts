/**
 * Quick test to verify enhanced GSAP templates are generated
 */

import { siteGeneratorService } from '../services/site-generator.service';
import * as fs from 'fs';
import * as path from 'path';

async function quickTest() {
  console.log('\n🧪 Quick Enhanced Template Test\n');

  const testData = {
    siteId: 'quick-test-' + Date.now(),
    businessName: 'TestCo GSAP',
    tagline: 'Testing GSAP Animations',
    about: 'A quick test to verify enhanced templates work.',
    services: ['Service One', 'Service Two'],
    templateId: 'premium-gsap',
    contactInfo: {
      email: 'test@test.com',
    },
  };

  try {
    console.log('📋 Generating with useEnhancedTemplate: true...');
    
    const result = await siteGeneratorService.generateSite({
      ...testData,
      useEnhancedTemplate: true,
    });

    console.log(`✅ Generated: ${result.folderPath}`);

    // Check for GSAP in the HTML
    const htmlPath = path.join(result.folderPath, 'index.html');
    const html = fs.readFileSync(htmlPath, 'utf-8');
    
    const hasGSAP = html.includes('gsap') || html.includes('GSAP');
    const hasPreloader = html.includes('preloader');
    const size = (Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1);
    
    console.log(`📊 HTML Size: ${size} KB`);
    console.log(`🎬 GSAP Present: ${hasGSAP ? '✅ YES' : '❌ NO'}`);
    console.log(`⏳ Preloader Present: ${hasPreloader ? '✅ YES' : '❌ NO'}`);
    
    if (hasGSAP && hasPreloader) {
      console.log('\n🎉 SUCCESS! Enhanced templates are working!\n');
    } else {
      console.log('\n❌ FAILED! Enhanced templates NOT working.\n');
      
      // Show first 500 chars of HTML for debugging
      console.log('First 500 chars of HTML:');
      console.log(html.substring(0, 500));
    }

  } catch (error) {
    console.error('❌ Error:', error);
  }
}

quickTest();
