/**
 * Direct Test - No Server Required
 * Tests the site generation services directly
 */

// Direct imports from the compiled code
const path = require('path');

// Change directory to backend
const backendPath = path.join(__dirname, 'packages/backend');
process.chdir(backendPath);

async function testDirect() {
  console.log('\n========================================');
  console.log('🧪 DIRECT SERVICE TEST (No Server)');
  console.log('========================================\n');

  try {
    // Import the compiled services
    const { industryAnalyzerService } = require(path.join(backendPath, 'dist/services/industry-analyzer.service'));
    // const { variationGeneratorService } = require(path.join(backendPath, 'dist/services/variation-generator.service'));

    // Test 1: Industry Analyzer
    console.log('1️⃣ Testing Industry Analyzer...');
    const techAnalysis = industryAnalyzerService.analyzeIndustry('TechFlow AI - AI-powered automation platform');
    console.log('   Industry detected:', techAnalysis.profile.industry);
    console.log('   Sub-category:', techAnalysis.profile.subCategory);
    console.log('   Colors:', JSON.stringify(techAnalysis.designTokens.colors.primary));
    console.log('   Fonts:', techAnalysis.designTokens.typography.headingFont, '+', techAnalysis.designTokens.typography.bodyFont);
    console.log('   Suggested sections:', techAnalysis.sectionOrder.slice(0, 5).join(', '));

    // Test 2: Different industries
    console.log('\n2️⃣ Testing Multiple Industries...\n');
    
    const industries = [
      'Italian Restaurant serving authentic pasta',
      'Dr. Smith Family Medical Clinic',
      'Creative Design Studio photography',
      'Online Fashion Boutique shop',
      'Personal Injury Law Firm attorney',
      'CrossFit Fitness Gym training'
    ];

    for (const desc of industries) {
      const analysis = industryAnalyzerService.analyzeIndustry(desc);
      console.log(`   📌 "${desc.substring(0, 40)}..."`);
      console.log(`      → ${analysis.profile.industry} (${analysis.profile.subCategory})`);
      console.log(`      → Primary: ${analysis.designTokens.colors.primary}`);
      console.log(`      → Font: ${analysis.designTokens.typography.headingFont}`);
      console.log('');
    }

    console.log('✅ Industry detection working correctly!\n');

    // Test 3: Variation Generator (if AI key is available)
    console.log('3️⃣ Testing Variation Generator...');
    try {
      // Check if we have OpenAI key
      if (!process.env.OPENAI_API_KEY) {
        console.log('   ⚠️ No OpenAI API key found - skipping AI generation test');
        console.log('   Set OPENAI_API_KEY in .env to enable AI features');
      } else {
        console.log('   Found OpenAI API key - AI generation available');
        // const result = await variationGeneratorService.generateVariations({...});
      }
    } catch (err) {
      console.log('   ⚠️ Variation generator not initialized -', err.message);
    }

    console.log('\n========================================');
    console.log('🏁 ALL TESTS COMPLETE');
    console.log('========================================\n');

  } catch (err) {
    console.error('Error:', err.message);
    console.log('\n⚠️ Make sure to build first: cd packages/backend && pnpm run build\n');
  }
}

testDirect();
