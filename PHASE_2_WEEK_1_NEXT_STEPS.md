# Phase 2 Week 1 - Next Steps Quick Guide

## Current Status
✅ **Heroes: 10/10 complete** (100%)
⏳ **Other components: 0/45 complete** (0%)

## Quick Implementation Path

### Step 1: Add Service Components (9 variants)
File: `packages/backend/src/components/services/advanced-services.ts`

Variants to implement:
1. pricing - Pricing table showcase
2. comparison - Feature comparison grid
3. slider - Service slider/carousel
4. icons - Icon-based service list
5. steps - Process steps indicator
6. reveal - Hover reveal effect
7. split - Side-by-side layout
8. grid - 3x3 grid layout
9. timeline - Vertical timeline

### Step 2: Add About Components (10 variants)
File: `packages/backend/src/components/about/advanced-about.ts`

Variants to implement:
1. team-grid - Team member grid
2. timeline - Company timeline
3. values - Company values cards
4. story - Brand story narrative
5. carousel - Team carousel
6. stats - Statistics showcase
7. awards - Awards/recognition
8. culture - Company culture
9. mission - Mission statement
10. bios - Team member bios

### Step 3: Add Testimonial Components (8 variants)
File: `packages/backend/src/components/testimonials/advanced-testimonials.ts`

Variants to implement:
1. cards - Testimonial cards grid
2. carousel - Testimonial carousel
3. quotes - Quote-style testimonials
4. video - Video testimonials
5. grid - 2x2 grid layout
6. slider - Sliding testimonials
7. featured - Large featured testimonial
8. wall - Testimonial wall/gallery

### Step 4: Add CTA Components (10 variants)
File: `packages/backend/src/components/cta/advanced-cta.ts`

Variants to implement:
1. banner - Full-width banner CTA
2. button - Single button CTA
3. form - Email form CTA
4. newsletter - Newsletter signup
5. contact - Contact form CTA
6. demo - Free demo request
7. trial - Trial signup CTA
8. pricing - Pricing CTA
9. popup - Modal/popup CTA
10. footer - Footer CTA

### Step 5: Add Portfolio Components (8 variants)
File: `packages/backend/src/components/portfolio/advanced-portfolio.ts`

Variants to implement:
1. masonry - Masonry grid layout
2. grid - Regular grid layout
3. carousel - Portfolio carousel
4. filters - Filterable portfolio
5. fullwidth - Full-width showcase
6. cards - Portfolio cards
7. timeline - Project timeline
8. gallery - Image gallery

---

## Implementation Template

### For Each Component Type:

```typescript
// File: packages/backend/src/components/[type]/advanced-[type].ts

export interface [Type]Component {
  html: string;
  css: string;
  js: string;
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export const advanced[Types]: Record<string, [Type]Component> = {
  variant1: { /* implementation */ },
  variant2: { /* implementation */ },
  // ... more variants
};

export function getComponentCount(): number { /* */ }
export function getAllVariants(): string[] { /* */ }
export function getComponent(variant: string): [Type]Component | null { /* */ }
```

### For Each Test Suite:

```typescript
// File: packages/backend/src/components/[type]/advanced-[type].spec.ts

describe('[Type]Component Generation', () => {
  let service: AdvancedComponentService;

  beforeEach(() => {
    service = new AdvancedComponentService();
    service.clearCache();
  });

  // Test each variant
  it('should generate [variant] component', () => { /* */ });
  
  // Test metadata
  it('should return all variants', () => { /* */ });
  
  // Test generation
  it('should generate valid HTML', () => { /* */ });
});
```

---

## Service Updates Required

In `packages/backend/src/services/advanced-components.service.ts`:

1. **Import statements:**
   ```typescript
   import { getAllVariants as getServiceVariants, getComponent as getService } from '@components/services/advanced-services';
   // ... repeat for other component types
   ```

2. **Add case statements in switch:**
   ```typescript
   case 'service':
     component = getService(variant || 'pricing');
     break;
   case 'about':
     component = getAbout(variant || 'team-grid');
     break;
   // ... etc
   ```

3. **Update getAllVariants() method:**
   ```typescript
   getAllVariants(componentType: string): string[] {
     switch (componentType) {
       case 'hero':
         return getAllHeroVariants();
       case 'service':
         return getServiceVariants();
       // ... etc
     }
   }
   ```

---

## Testing Strategy

### Test Order (by priority):
1. Hero variant generation ✅ (complete)
2. Metadata generation
3. Caching behavior
4. Error handling
5. Performance benchmarks

### Each Component Type Should Have:
- 8-10 variant generation tests
- 1-2 variant listing tests
- 2-3 HTML/CSS/JS validation tests
- 2-3 metadata tests

---

## Performance Guidelines

- ✅ Component generation: <100ms
- ✅ Cached retrieval: <10ms
- ✅ Metadata extraction: <50ms
- ✅ Search operations: <10ms

---

## Git Workflow

```bash
# Before starting implementation
git checkout mvp
git pull

# After each component type completion
git add packages/backend/src/components/[type]/
git add packages/backend/src/services/
git commit -m "feat: Add [Type] components (9 variants)"

# Run tests before committing
npm test -- --testPathPattern=advanced-components
```

---

## File Structure After Completion

```
packages/backend/src/
├── components/
│   ├── heroes/
│   │   ├── advanced-heroes.ts ✅
│   │   └── advanced-heroes.spec.ts ✅
│   ├── services/
│   │   ├── advanced-services.ts ⏳
│   │   └── advanced-services.spec.ts ⏳
│   ├── about/
│   │   ├── advanced-about.ts ⏳
│   │   └── advanced-about.spec.ts ⏳
│   ├── testimonials/
│   │   ├── advanced-testimonials.ts ⏳
│   │   └── advanced-testimonials.spec.ts ⏳
│   ├── cta/
│   │   ├── advanced-cta.ts ⏳
│   │   └── advanced-cta.spec.ts ⏳
│   └── portfolio/
│       ├── advanced-portfolio.ts ⏳
│       └── advanced-portfolio.spec.ts ⏳
└── services/
    └── advanced-components.service.ts ✅
```

---

## Estimated Time

- Service Components: 30-45 minutes
- About Components: 40-50 minutes
- Testimonial Components: 30-40 minutes
- CTA Components: 40-50 minutes
- Portfolio Components: 30-40 minutes
- **Total:** ~3-4 hours

---

## Success Criteria

- [ ] All 55 component variants implemented
- [ ] 100+ unit tests written and passing
- [ ] Zero TypeScript compilation errors
- [ ] All tests passing (100% pass rate)
- [ ] All components responsive (mobile, tablet, desktop)
- [ ] Performance benchmarks met
- [ ] Code committed to git

---

## Notes

- Each component HTML should use placeholders: {title}, {subtitle}, {ctaText}, {imageUrl}, {badge}, etc.
- CSS should include @media queries for responsive design
- JS should use GSAP where applicable
- Tests should validate structure, content, and responsiveness
- Caching should work across all component types

Ready to continue? Start with Service Components! 🚀
