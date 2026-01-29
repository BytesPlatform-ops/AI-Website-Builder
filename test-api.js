/**
 * Website Generation Test Script
 * Tests all the functionality we've built
 */

const http = require('http');

const BASE_URL = 'http://localhost:5000';

// Simple HTTP request helper
function request(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });

    req.on('error', (err) => reject(err));
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  console.log('\n========================================');
  console.log('🧪 WEBSITE BUILDER - FUNCTIONALITY TEST');
  console.log('========================================\n');

  // Test 1: Health Check
  console.log('1️⃣ Testing Health Endpoint...');
  try {
    const health = await request('GET', '/health');
    console.log('   ✅ Health:', health.status === 200 ? 'PASS' : 'FAIL');
    console.log('   Response:', JSON.stringify(health.data).substring(0, 100));
  } catch (err) {
    console.log('   ❌ Health: FAIL -', err.message);
    console.log('\n⚠️  Server not running! Start it with: cd packages/backend && pnpm run dev\n');
    return;
  }

  // Test 2: Get Available Voices
  console.log('\n2️⃣ Testing Brand Voices Endpoint...');
  try {
    const voices = await request('GET', '/api/variations/voices');
    console.log('   ✅ Voices:', voices.status === 200 ? 'PASS' : 'FAIL');
    if (voices.data?.data) {
      console.log('   Available voices:', voices.data.data.map(v => v.id).join(', '));
    }
  } catch (err) {
    console.log('   ❌ Voices: FAIL -', err.message);
  }

  // Test 3: Generate Variations for Tech Industry
  console.log('\n3️⃣ Testing Variation Generation (Tech Industry)...');
  try {
    const startTime = Date.now();
    const variations = await request('POST', '/api/variations/generate', {
      businessName: 'TechFlow AI',
      businessDescription: 'AI-powered workflow automation platform that helps businesses streamline operations',
      industry: 'technology',
      services: ['AI Automation', 'Workflow Optimization', 'Data Analytics', 'Integration Platform'],
      preferredVoice: 'professional'
    });
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    console.log('   ✅ Variations:', variations.status === 200 ? 'PASS' : 'FAIL');
    console.log(`   Generation time: ${duration}s`);
    
    if (variations.data?.data?.variants) {
      console.log(`   Generated ${variations.data.data.variants.length} variations:`);
      variations.data.data.variants.forEach((v, i) => {
        console.log(`     ${i+1}. ${v.voice}: "${v.headline?.substring(0, 50)}..."`);
      });
    }
  } catch (err) {
    console.log('   ❌ Variations: FAIL -', err.message);
  }

  // Test 4: Generate Variations for Restaurant Industry
  console.log('\n4️⃣ Testing Variation Generation (Restaurant Industry)...');
  try {
    const startTime = Date.now();
    const variations = await request('POST', '/api/variations/generate', {
      businessName: 'Bella Cucina',
      businessDescription: 'Authentic Italian restaurant serving family recipes since 1985',
      industry: 'restaurant',
      services: ['Dine-in', 'Takeout', 'Catering', 'Private Events'],
      preferredVoice: 'friendly'
    });
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    console.log('   ✅ Restaurant:', variations.status === 200 ? 'PASS' : 'FAIL');
    console.log(`   Generation time: ${duration}s`);
    
    if (variations.data?.data?.variants) {
      console.log(`   Generated ${variations.data.data.variants.length} variations:`);
      variations.data.data.variants.forEach((v, i) => {
        console.log(`     ${i+1}. ${v.voice}: "${v.headline?.substring(0, 50)}..."`);
      });
    }
  } catch (err) {
    console.log('   ❌ Restaurant: FAIL -', err.message);
  }

  // Test 5: Generate Variations for Healthcare Industry
  console.log('\n5️⃣ Testing Variation Generation (Healthcare Industry)...');
  try {
    const startTime = Date.now();
    const variations = await request('POST', '/api/variations/generate', {
      businessName: 'Wellness Medical Center',
      businessDescription: 'Comprehensive healthcare clinic providing family medicine and specialized care',
      industry: 'healthcare',
      services: ['Primary Care', 'Pediatrics', 'Women\'s Health', 'Preventive Medicine'],
      preferredVoice: 'professional'
    });
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    console.log('   ✅ Healthcare:', variations.status === 200 ? 'PASS' : 'FAIL');
    console.log(`   Generation time: ${duration}s`);
    
    if (variations.data?.data?.variants) {
      console.log(`   Generated ${variations.data.data.variants.length} variations:`);
      variations.data.data.variants.forEach((v, i) => {
        console.log(`     ${i+1}. ${v.voice}: "${v.headline?.substring(0, 50)}..."`);
      });
    }
  } catch (err) {
    console.log('   ❌ Healthcare: FAIL -', err.message);
  }

  // Test 6: List Sites
  console.log('\n6️⃣ Testing List Sites Endpoint...');
  try {
    const sites = await request('GET', '/api/site');
    console.log('   ✅ List Sites:', sites.status === 200 ? 'PASS' : 'FAIL');
    if (sites.data?.data?.sites) {
      console.log(`   Found ${sites.data.data.sites.length} sites`);
    }
  } catch (err) {
    console.log('   ❌ List Sites: FAIL -', err.message);
  }

  console.log('\n========================================');
  console.log('🏁 TEST COMPLETE');
  console.log('========================================\n');
}

runTests().catch(console.error);
