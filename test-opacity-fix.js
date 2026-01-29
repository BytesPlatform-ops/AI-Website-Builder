#!/usr/bin/env node

const http = require('http');

async function generateTestSite() {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      businessName: 'Test Restaurant',
      businessType: 'restaurant',
      industry: 'hospitality',
      tone: 'friendly',
      heroHeadline: 'Welcome to Test Restaurant',
      heroSubheadline: 'Experience culinary excellence',
      aboutHeadline: 'Our Story',
      aboutContent: 'We believe in quality and tradition',
      servicesHeadline: 'What We Offer',
      contactHeadline: 'Get in Touch'
    });

    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/sites/generate',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          data: data
        });
      });
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

async function checkGeneratedFile(filePath) {
  const fs = require('fs').promises;
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    
    // Check for the old problem
    const hasOldAboutOpacity = content.includes('.about-content {\n      opacity: 0;');
    const hasOldContactOpacity = content.includes('.contact-content {\n    opacity: 0;');
    
    // Check for the new fix
    const hasNewAboutOpacity = content.includes('.about-content {\n      opacity: 1;') && 
                              content.includes('.js .about-content {\n      opacity: 0;');
    const hasNewContactOpacity = content.includes('.contact-content {\n    opacity: 1;') &&
                                content.includes('.js .contact-content {\n    opacity: 0;');
    
    // Check for JS detection
    const hasJsDetection = content.includes("document.documentElement.classList.add('js')");
    
    // Check for GSAP safety check
    const hasGsapSafetyCheck = content.includes("if (typeof gsap !== 'undefined')");
    
    console.log('=== CSS Opacity Fix Verification ===\n');
    console.log(`Old about-content opacity: ${hasOldAboutOpacity ? '❌ FOUND' : '✅ NOT FOUND'}`);
    console.log(`Old contact-content opacity: ${hasOldContactOpacity ? '❌ FOUND' : '✅ NOT FOUND'}`);
    console.log(`New about-content opacity fix: ${hasNewAboutOpacity ? '✅ FOUND' : '❌ NOT FOUND'}`);
    console.log(`New contact-content opacity fix: ${hasNewContactOpacity ? '✅ FOUND' : '❌ NOT FOUND'}`);
    console.log(`JS detection script: ${hasJsDetection ? '✅ FOUND' : '❌ NOT FOUND'}`);
    console.log(`GSAP safety check: ${hasGsapSafetyCheck ? '✅ FOUND' : '❌ NOT FOUND'}`);
    
    return {
      hasAllFixes: hasNewAboutOpacity && hasNewContactOpacity && hasJsDetection && hasGsapSafetyCheck,
      hasNoOldIssues: !hasOldAboutOpacity && !hasOldContactOpacity
    };
  } catch (error) {
    console.error('Error reading generated file:', error);
    return { hasAllFixes: false, hasNoOldIssues: false };
  }
}

async function main() {
  try {
    console.log('Generating test website...\n');
    const response = await generateTestSite();
    
    if (response.statusCode === 200) {
      const responseData = JSON.parse(response.data);
      const siteId = responseData.siteId || responseData.id;
      console.log(`✅ Site generated: ${siteId}\n`);
      
      // Give it a moment to write the file
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Find the generated file
      const path = require('path');
      const fs = require('fs');
      
      const uploadsDir = '/Users/bytes/Desktop/website builder/packages/backend/uploads';
      const dirs = fs.readdirSync(uploadsDir)
        .filter(f => fs.statSync(path.join(uploadsDir, f)).isDirectory())
        .sort()
        .reverse();
      
      if (dirs.length > 0) {
        const latestDir = dirs[0];
        const filePath = path.join(uploadsDir, latestDir, 'index.html');
        
        console.log(`Checking generated file: ${latestDir}/index.html\n`);
        const result = await checkGeneratedFile(filePath);
        
        console.log(`\n=== RESULT ===`);
        if (result.hasAllFixes && result.hasNoOldIssues) {
          console.log('✅ CSS OPACITY FIX VERIFIED! Website should render correctly.');
        } else {
          console.log('❌ CSS OPACITY FIX NOT COMPLETE');
          console.log(`All fixes found: ${result.hasAllFixes}`);
          console.log(`No old issues: ${result.hasNoOldIssues}`);
        }
      }
    } else {
      console.log(`❌ Generation failed: ${response.statusCode}`);
      console.log(response.data);
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

main();
