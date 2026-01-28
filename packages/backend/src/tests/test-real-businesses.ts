/**
 * Comprehensive Integration Test
 * Tests enhanced templates with real business details
 */

import { siteGeneratorService } from '../services/site-generator.service';
import * as fs from 'fs';
import * as path from 'path';

async function testWithRealBusinesses() {
  console.log('🧪 Testing Enhanced Template Integration with Real Business Details...\n');

  // Test 1: Restaurant/Bakery
  const bakeryData = {
    siteId: 'test-bakery-' + Date.now(),
    businessName: 'Sweet Dreams Bakery',
    tagline: 'Artisan Pastries & Custom Cakes Since 2010',
    about: 'At Sweet Dreams Bakery, we believe every celebration deserves a perfect cake. Our master bakers craft each creation with love, using only the finest ingredients sourced locally. From wedding cakes to birthday treats, we make your sweetest dreams come true.',
    services: [
      'Custom Wedding Cakes',
      'Birthday & Celebration Cakes', 
      'Fresh Daily Pastries',
      'Corporate Catering',
      'Gluten-Free Options'
    ],
    templateId: 'enhanced',
    contactInfo: {
      email: 'hello@sweetdreamsbakery.com',
      phone: '(555) 123-CAKE',
      address: '456 Baker Street, Sugartown, CA 94102',
      hours: 'Mon-Sat: 7am-7pm, Sun: 8am-3pm'
    },
    colors: {
      primary: '#e91e63',
      secondary: '#ff9800',
      accent: '#4caf50'
    }
  };

  // Test 2: Tech Startup
  const techData = {
    siteId: 'test-tech-' + Date.now(),
    businessName: 'NexaCloud Solutions',
    tagline: 'Cloud Infrastructure That Scales With You',
    about: 'NexaCloud Solutions provides enterprise-grade cloud infrastructure for startups and growing businesses. Our platform offers 99.99% uptime, automatic scaling, and 24/7 expert support. Join over 500 companies who trust us with their critical applications.',
    services: [
      'Cloud Hosting & Infrastructure',
      'DevOps Automation',
      'Kubernetes Management',
      'Security & Compliance',
      'AI/ML Platform Services'
    ],
    templateId: 'enhanced',
    contactInfo: {
      email: 'sales@nexacloud.io',
      phone: '1-800-NEXA-CLOUD',
      address: 'One Innovation Way, San Francisco, CA 94105'
    },
    colors: {
      primary: '#6366f1',
      secondary: '#06b6d4',
      accent: '#10b981'
    }
  };

  // Test 3: Law Firm
  const lawData = {
    siteId: 'test-law-' + Date.now(),
    businessName: 'Morrison & Associates',
    tagline: 'Trusted Legal Counsel for Over 30 Years',
    about: 'Morrison & Associates is a premier law firm specializing in corporate law, litigation, and estate planning. Our experienced attorneys have successfully represented Fortune 500 companies and individuals alike.',
    services: [
      'Corporate & Business Law',
      'Civil Litigation',
      'Estate Planning & Trusts',
      'Real Estate Transactions',
      'Employment Law'
    ],
    templateId: 'enhanced',
    contactInfo: {
      email: 'contact@morrisonlaw.com',
      phone: '(555) 789-1234',
      address: '100 Legal Plaza, Suite 500, New York, NY 10001'
    },
    colors: {
      primary: '#1e3a5f',
      secondary: '#0d47a1',
      accent: '#b8860b'
    }
  };

  const testCases = [
    { name: 'Sweet Dreams Bakery', data: bakeryData },
    { name: 'NexaCloud (Tech Startup)', data: techData },
    { name: 'Morrison & Associates (Law Firm)', data: lawData }
  ];

  const outputDir = path.join(process.cwd(), 'generated-sites', 'integration-tests');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const testCase of testCases) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`📋 Testing: ${testCase.name}`);
    console.log(`${'='.repeat(60)}`);
    console.log(`   Business: ${testCase.data.businessName}`);
    console.log(`   Tagline: ${testCase.data.tagline}`);
    console.log(`   Services: ${testCase.data.services.length} services`);

    try {
      const startTime = Date.now();

      const result = await siteGeneratorService.generateSite({
        ...testCase.data,
        useEnhancedTemplate: true,
      });

      const duration = ((Date.now() - startTime) / 1000).toFixed(2);
      console.log(`\n   ✅ Generated in ${duration}s`);
      console.log(`   📂 Folder: ${result.folderPath}`);

      // Read and verify the HTML
      const indexPath = path.join(result.folderPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        const html = fs.readFileSync(indexPath, 'utf-8');
        const fileSize = (Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1);
        
        // Check if actual business content is present
        const hasBusinessName = html.includes(testCase.data.businessName);
        const hasTagline = html.includes(testCase.data.tagline.substring(0, 15));
        const hasFirstService = html.includes(testCase.data.services[0]);
        const hasSecondService = html.includes(testCase.data.services[1]);
        const hasEmail = html.includes(testCase.data.contactInfo.email);
        const hasPhone = html.includes(testCase.data.contactInfo.phone);
        const hasGSAP = html.includes('gsap') || html.includes('GSAP');
        const hasPreloader = html.includes('preloader');
        
        console.log(`\n   🔍 YOUR Business Content Verification:`);
        console.log(`      ✓ Business Name "${testCase.data.businessName}": ${hasBusinessName ? '✅ Found' : '❌ Missing'}`);
        console.log(`      ✓ Tagline: ${hasTagline ? '✅ Found' : '❌ Missing'}`);
        console.log(`      ✓ Service 1 "${testCase.data.services[0]}": ${hasFirstService ? '✅ Found' : '❌ Missing'}`);
        console.log(`      ✓ Service 2 "${testCase.data.services[1]}": ${hasSecondService ? '✅ Found' : '❌ Missing'}`);
        console.log(`      ✓ Email "${testCase.data.contactInfo.email}": ${hasEmail ? '✅ Found' : '❌ Missing'}`);
        console.log(`      ✓ Phone: ${hasPhone ? '✅ Found' : '❌ Missing'}`);
        
        console.log(`\n   🎨 Premium Features:`);
        console.log(`      ✓ GSAP Animations: ${hasGSAP ? '✅ Found' : '❌ Missing'}`);
        console.log(`      ✓ Preloader: ${hasPreloader ? '✅ Found' : '❌ Missing'}`);
        console.log(`      ✓ HTML Size: ${fileSize} KB`);
        
        const contentScore = [hasBusinessName, hasTagline, hasFirstService, hasSecondService, hasEmail, hasPhone].filter(Boolean).length;
        const featureScore = [hasGSAP, hasPreloader].filter(Boolean).length;
        
        console.log(`\n   📊 Content Score: ${contentScore}/6 | Feature Score: ${featureScore}/2`);
        
        if (contentScore >= 5 && featureScore >= 2) {
          console.log('   🎉 SUCCESS! Business details + Premium features integrated!');
        } else if (contentScore >= 3) {
          console.log('   ⚠️  Partial - Some content present');
        } else {
          console.log('   ❌ FAILED - Business content not properly integrated');
        }
      }

    } catch (error: any) {
      console.error(`   ❌ Error: ${error.message || error}`);
    }
  }

  console.log(`\n${'='.repeat(60)}`);
  console.log('🏁 Integration Test Complete!');
  console.log(`${'='.repeat(60)}`);
  console.log('\n📌 Preview the generated sites:');
  console.log(`   cd "${outputDir}" && npx serve -p 3336\n`);
}

testWithRealBusinesses();
