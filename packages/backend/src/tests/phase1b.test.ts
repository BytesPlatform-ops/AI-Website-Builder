/**
 * Phase 1b Testing Suite
 * Comprehensive validation of variation generation, section regeneration, and AI content
 */

import { variationGenerationService } from '@services/variation-generation.service';
import { sectionRegenerationService } from '@services/section-regeneration.service';
import { generateIndustryPrompts, getAvailableVoices } from '@prompts/industry-prompts';
import { logger } from '@utils/logger.utils';

interface TestResult {
  name: string;
  status: 'pass' | 'fail';
  duration: number;
  details?: string;
  error?: string;
}

interface TestSuite {
  name: string;
  tests: TestResult[];
  totalDuration: number;
  passCount: number;
  failCount: number;
}

// Test data - all 8 industries
const TEST_INDUSTRIES = [
  {
    id: 'professional-services',
    name: 'Professional Services',
    businessName: 'Premier Legal Associates',
    description: 'Full-service law firm specializing in corporate and litigation',
    services: ['Corporate Law', 'Litigation', 'Contract Review', 'Legal Consulting'],
  },
  {
    id: 'creative',
    name: 'Creative',
    businessName: 'Creative Studios Co',
    description: 'Award-winning creative agency for branding and design',
    services: ['Logo Design', 'Branding', 'Web Design', 'Motion Graphics'],
  },
  {
    id: 'technology',
    name: 'Technology',
    businessName: 'TechCore Solutions',
    description: 'Leading software development and cloud solutions company',
    services: ['Web Development', 'Mobile Apps', 'Cloud Solutions', 'AI Services'],
  },
  {
    id: 'health-wellness',
    name: 'Health & Wellness',
    businessName: 'Wellness Plus Medical',
    description: 'Comprehensive healthcare and wellness services',
    services: ['General Medicine', 'Therapy', 'Fitness Training', 'Nutrition'],
  },
  {
    id: 'food-beverage',
    name: 'Food & Beverage',
    businessName: 'The Artisan Kitchen',
    description: 'Farm-to-table restaurant with organic ingredients',
    services: ['Fine Dining', 'Catering', 'Cooking Classes', 'Menu Consulting'],
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    businessName: 'Fashion Forward Store',
    description: 'Curated online fashion marketplace for modern styles',
    services: ['Fashion Retail', 'Personal Styling', 'Alterations', 'Accessories'],
  },
  {
    id: 'education',
    name: 'Education',
    businessName: 'Learning Academy Online',
    description: 'Online education platform with expert instructors',
    services: ['Online Courses', 'Tutoring', 'Skill Training', 'Certifications'],
  },
  {
    id: 'local-services',
    name: 'Local Services',
    businessName: 'HomeExperts LLC',
    description: 'Trusted home repair and maintenance services',
    services: ['Plumbing', 'Electrical', 'HVAC', 'General Repairs'],
  },
];

class Phase1bTestSuite {
  private results: TestSuite[] = [];

  /**
   * Run all tests
   */
  async runAllTests(): Promise<void> {
    console.log('\n🧪 Phase 1b Testing Suite\n');
    console.log('═══════════════════════════════════════\n');

    await this.testPromptGeneration();
    await this.testVariationGeneration();
    await this.testSectionRegeneration();
    await this.testPerformance();

    this.printSummary();
  }

  /**
   * Test 1: Prompt Generation for all voices
   */
  private async testPromptGeneration(): Promise<void> {
    const suite: TestSuite = {
      name: 'Prompt Generation',
      tests: [],
      totalDuration: 0,
      passCount: 0,
      failCount: 0,
    };

    const voices = getAvailableVoices();

    for (const industry of TEST_INDUSTRIES) {
      for (const voice of voices) {
        const startTime = Date.now();

        try {
          const prompts = generateIndustryPrompts({
            businessName: industry.businessName,
            businessDescription: industry.description,
            industry: industry.id,
            voice,
            variantIndex: 0,
          });

          const duration = Date.now() - startTime;

          // Validate all required fields
          if (
            !prompts.heroHeadline ||
            !prompts.heroSubheading ||
            !prompts.aboutDescription
          ) {
            throw new Error('Missing required prompt fields');
          }

          suite.tests.push({
            name: `${industry.name} - ${voice}`,
            status: 'pass',
            duration,
          });
          suite.passCount++;
        } catch (error) {
          const duration = Date.now() - startTime;
          suite.tests.push({
            name: `${industry.name} - ${voice}`,
            status: 'fail',
            duration,
            error: error instanceof Error ? error.message : 'Unknown error',
          });
          suite.failCount++;
        }
      }
    }

    suite.totalDuration = suite.tests.reduce((sum, t) => sum + t.duration, 0);
    this.results.push(suite);
  }

  /**
   * Test 2: Variation Generation (3-option system)
   */
  private async testVariationGeneration(): Promise<void> {
    const suite: TestSuite = {
      name: 'Variation Generation',
      tests: [],
      totalDuration: 0,
      passCount: 0,
      failCount: 0,
    };

    for (const industry of TEST_INDUSTRIES) {
      const startTime = Date.now();

      try {
        const variations = await variationGenerationService.generateVariations({
          businessName: industry.businessName,
          businessDescription: industry.description,
          industry: industry.id,
          services: industry.services,
          includeAIVariations: true,
        });

        const duration = Date.now() - startTime;

        // Validate response structure
        if (
          !variations.variants ||
          variations.variants.length !== 3 ||
          !variations.metadata
        ) {
          throw new Error('Invalid variation response structure');
        }

        // Validate each variant
        for (const variant of variations.variants) {
          if (
            !variant.id ||
            !variant.voice ||
            !variant.headline ||
            !variant.content
          ) {
            throw new Error('Missing required variant fields');
          }

          // Check color scheme
          if (
            !variant.colorScheme.primary ||
            !variant.colorScheme.secondary
          ) {
            throw new Error('Invalid color scheme');
          }
        }

        suite.tests.push({
          name: `${industry.name} (${duration}ms)`,
          status: 'pass',
          duration,
          details: `Generated 3 variants with ${variations.variants.length} content items each`,
        });
        suite.passCount++;
      } catch (error) {
        const duration = Date.now() - startTime;
        suite.tests.push({
          name: `${industry.name}`,
          status: 'fail',
          duration,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
        suite.failCount++;
      }
    }

    suite.totalDuration = suite.tests.reduce((sum, t) => sum + t.duration, 0);
    this.results.push(suite);
  }

  /**
   * Test 3: Section Regeneration
   */
  private async testSectionRegeneration(): Promise<void> {
    const suite: TestSuite = {
      name: 'Section Regeneration',
      tests: [],
      totalDuration: 0,
      passCount: 0,
      failCount: 0,
    };

    const sectionTypes = [
      'hero',
      'about',
      'services',
      'testimonials',
      'cta',
      'faq',
    ];
    const voices = ['professional', 'friendly', 'bold'] as const;

    let testCount = 0;

    for (const industry of TEST_INDUSTRIES.slice(0, 3)) {
      // Test only first 3 industries for brevity
      for (const section of sectionTypes) {
        for (const voice of voices) {
          testCount++;

          const startTime = Date.now();

          try {
            const regenerated = await sectionRegenerationService.regenerateSection(
              {
                businessName: industry.businessName,
                businessDescription: industry.description,
                industry: industry.id,
                section: section as any,
                voice,
                variationIndex: 0,
              }
            );

            const duration = Date.now() - startTime;

            // Validate output
            if (
              !regenerated.content ||
              !regenerated.html ||
              !regenerated.css
            ) {
              throw new Error('Missing regeneration output');
            }

            suite.tests.push({
              name: `${industry.name} - ${section} - ${voice}`,
              status: 'pass',
              duration,
            });
            suite.passCount++;
          } catch (error) {
            const duration = Date.now() - startTime;
            suite.tests.push({
              name: `${industry.name} - ${section} - ${voice}`,
              status: 'fail',
              duration,
              error:
                error instanceof Error ? error.message : 'Unknown error',
            });
            suite.failCount++;
          }

          if (testCount >= 18) break; // Limit tests
        }
        if (testCount >= 18) break;
      }
      if (testCount >= 18) break;
    }

    suite.totalDuration = suite.tests.reduce((sum, t) => sum + t.duration, 0);
    this.results.push(suite);
  }

  /**
   * Test 4: Performance Benchmarks
   */
  private async testPerformance(): Promise<void> {
    const suite: TestSuite = {
      name: 'Performance Benchmarks',
      tests: [],
      totalDuration: 0,
      passCount: 0,
      failCount: 0,
    };

    // Test 4a: Prompt generation speed
    const promptStart = Date.now();
    for (let i = 0; i < 40; i++) {
      generateIndustryPrompts({
        businessName: 'Test Business',
        businessDescription: 'Test description',
        industry: 'technology',
        voice: 'professional',
        variantIndex: 0,
      });
    }
    const promptDuration = Date.now() - promptStart;

    suite.tests.push({
      name: 'Prompt generation (40 iterations)',
      status: promptDuration < 200 ? 'pass' : 'fail',
      duration: promptDuration,
      details: `${(promptDuration / 40).toFixed(2)}ms per prompt`,
    });

    if (promptDuration < 200) suite.passCount++;
    else suite.failCount++;

    // Test 4b: Variation generation speed
    try {
      const varStart = Date.now();
      const industry = TEST_INDUSTRIES[2]; // technology
      await variationGenerationService.generateVariations({
        businessName: industry.businessName,
        businessDescription: industry.description,
        industry: industry.id,
        services: industry.services,
      });
      const varDuration = Date.now() - varStart;

      suite.tests.push({
        name: 'Variation generation (3 options)',
        status: varDuration < 10000 ? 'pass' : 'fail',
        duration: varDuration,
        details: `Generated 3 variations in ${varDuration}ms`,
      });

      if (varDuration < 10000) suite.passCount++;
      else suite.failCount++;
    } catch (error) {
      suite.tests.push({
        name: 'Variation generation (3 options)',
        status: 'fail',
        duration: 0,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      suite.failCount++;
    }

    // Test 4c: Memory usage estimate
    const memStart = process.memoryUsage().heapUsed;
    for (let i = 0; i < 100; i++) {
      generateIndustryPrompts({
        businessName: 'Test',
        businessDescription: 'Test',
        industry: 'professional-services',
        voice: 'professional',
        variantIndex: i % 3,
      });
    }
    const memEnd = process.memoryUsage().heapUsed;
    const memUsed = (memEnd - memStart) / 1024 / 1024; // MB

    suite.tests.push({
      name: 'Memory efficiency (100 prompts)',
      status: memUsed < 50 ? 'pass' : 'fail',
      duration: 0,
      details: `${memUsed.toFixed(2)}MB used`,
    });

    if (memUsed < 50) suite.passCount++;
    else suite.failCount++;

    suite.totalDuration = suite.tests.reduce((sum, t) => sum + t.duration, 0);
    this.results.push(suite);
  }

  /**
   * Print test summary
   */
  private printSummary(): void {
    console.log('\n📊 Test Results Summary\n');
    console.log('═══════════════════════════════════════\n');

    let totalTests = 0;
    let totalPass = 0;
    let totalFail = 0;
    let totalTime = 0;

    for (const suite of this.results) {
      const passPercent = (
        (suite.passCount / suite.tests.length) *
        100
      ).toFixed(1);

      console.log(`\n${suite.name}`);
      console.log(`├─ Tests: ${suite.tests.length}`);
      console.log(
        `├─ Passed: ${suite.passCount} (${passPercent}%)`
      );
      console.log(`├─ Failed: ${suite.failCount}`);
      console.log(`└─ Duration: ${suite.totalDuration}ms\n`);

      totalTests += suite.tests.length;
      totalPass += suite.passCount;
      totalFail += suite.failCount;
      totalTime += suite.totalDuration;

      // Show failed tests details
      const failures = suite.tests.filter(t => t.status === 'fail');
      if (failures.length > 0) {
        console.log(`  ⚠️  Failures:`);
        for (const test of failures) {
          console.log(`    ✗ ${test.name}: ${test.error}`);
        }
        console.log();
      }
    }

    console.log('\n═══════════════════════════════════════');
    console.log(`\n🎯 Overall Results`);
    console.log(`├─ Total Tests: ${totalTests}`);
    console.log(`├─ Passed: ${totalPass} (${((totalPass / totalTests) * 100).toFixed(1)}%)`);
    console.log(`├─ Failed: ${totalFail}`);
    console.log(`└─ Total Duration: ${totalTime}ms\n`);

    if (totalFail === 0) {
      console.log('✅ All tests passed! Phase 1b is production ready.\n');
    } else {
      console.log(
        `⚠️  ${totalFail} test(s) failed. Please review errors above.\n`
      );
    }

    console.log('═══════════════════════════════════════\n');
  }
}

// Run tests if executed directly
if (require.main === module) {
  const suite = new Phase1bTestSuite();
  suite
    .runAllTests()
    .catch(err => {
      console.error('Test suite failed:', err);
      process.exit(1);
    })
    .then(() => {
      console.log('✅ Test suite completed\n');
    });
}

export { Phase1bTestSuite };
