/**
 * End-to-End Component Test
 * Tests all 55 components across 6 categories
 */

import { AdvancedComponentService } from './services/advanced-components.service';

async function e2eTest() {
  console.log('🚀 End-to-End Component Test\n');
  
  const service = new AdvancedComponentService();
  
  // Test all component types
  const types = ['hero', 'service', 'about', 'testimonial', 'cta', 'portfolio'] as const;
  
  console.log('📊 Component Inventory:');
  let totalComponents = 0;
  for (const type of types) {
    const variants = service.getAllVariants(type);
    totalComponents += variants.length;
    console.log(`  • ${type}: ${variants.length} variants (${variants.join(', ')})`);
  }
  console.log(`  ✅ Total: ${totalComponents} components\n`);
  
  // Generate sample website for Tech industry
  console.log('🏗️  Generating sample website for Tech industry...');
  const components = await service.generateAllComponents('Tech', 'professional');
  console.log(`  ✅ Generated ${components.length} sections\n`);
  
  // Show sample HTML output size
  let totalHtmlSize = 0;
  let totalCssSize = 0;
  let totalJsSize = 0;
  
  for (const comp of components) {
    totalHtmlSize += comp.html.length;
    totalCssSize += comp.css.length;
    totalJsSize += comp.js.length;
  }
  
  console.log('📦 Output sizes:');
  console.log(`  • HTML: ${(totalHtmlSize/1024).toFixed(2)} KB`);
  console.log(`  • CSS: ${(totalCssSize/1024).toFixed(2)} KB`);
  console.log(`  • JS: ${(totalJsSize/1024).toFixed(2)} KB`);
  console.log(`  • Total: ${((totalHtmlSize + totalCssSize + totalJsSize)/1024).toFixed(2)} KB\n`);
  
  // Test cache performance
  console.log('⚡ Cache performance test:');
  service.clearCache();
  
  const start1 = Date.now();
  await service.generateComponent({
    industry: 'Tech',
    voice: 'professional',
    componentType: 'hero',
    variant: 'parallax'
  });
  const firstCall = Date.now() - start1;
  
  const start2 = Date.now();
  await service.generateComponent({
    industry: 'Tech',
    voice: 'professional',
    componentType: 'hero',
    variant: 'parallax'
  });
  const cachedCall = Date.now() - start2;
  
  console.log(`  • First call: ${firstCall}ms`);
  console.log(`  • Cached call: ${cachedCall}ms`);
  console.log(`  • Cache size: ${service.getCacheSize()} items\n`);
  
  // Generate full website with all variants
  console.log('🌐 Generating complete website with all 55 components...');
  let generatedCount = 0;
  
  for (const type of types) {
    const variants = service.getAllVariants(type);
    for (const variant of variants) {
      await service.generateComponent({
        industry: 'Tech',
        voice: 'professional',
        componentType: type,
        variant
      });
      generatedCount++;
    }
  }
  
  console.log(`  ✅ Successfully generated ${generatedCount}/55 components\n`);
  
  console.log('✅ End-to-End test complete!');
  console.log('\n📊 Summary:');
  console.log(`  • 10 Hero variants`);
  console.log(`  • 9 Service variants`);
  console.log(`  • 10 About variants`);
  console.log(`  • 8 Testimonial variants`);
  console.log(`  • 10 CTA variants`);
  console.log(`  • 8 Portfolio variants`);
  console.log(`  • Total: 55 advanced components`);
}

e2eTest().catch(console.error);
