# AI Content Service - Quick Start

## What It Does

Enhances website marketing copy using OpenAI to make taglines, about sections, and services sound professional and catchy while preserving facts.

## Installation

Already installed! Just set your API key:

```bash
# In .env
OPENAI_API_KEY=sk-...
```

## Usage

### Automatic (in Site Generation)

```bash
# Site generation automatically enhances content if API key is set
curl -X POST http://localhost:5000/api/site/generate \
  -H "Content-Type: application/json" \
  -d '{
    "businessName": "Acme",
    "tagline": "We make things",
    "about": "Started in 2020. We build stuff.",
    "services": ["dev", "design"],
    "contactInfo": {"email": "hi@acme.com"}
  }'
```

Response will have enhanced tagline, about, and services.

### Direct Usage

```typescript
import { aiContentService } from '@services/ai.service';

const enhanced = await aiContentService.enhanceContent({
  tagline: 'We make things',
  about: 'Started in 2020.',
  services: ['dev', 'design']
});

console.log(enhanced.tagline); // "Better products, faster delivery"
console.log(enhanced.about);   // "Innovative solutions since 2020..."
console.log(enhanced.services); // ["Software Development", "UI/UX Design"]
```

## Files

| File | Purpose |
|------|---------|
| `src/services/ai.service.ts` | Core service class |
| `src/__tests__/ai.service.test.ts` | Jest tests (mocked) |
| `docs/AI_CONTENT_SERVICE.md` | Full documentation |

## Testing

```bash
# Run tests
pnpm test src/__tests__/ai.service.test.ts

# Type check
pnpm run type-check

# Run all tests
pnpm test
```

## Configuration

```env
# Required
OPENAI_API_KEY=sk-...

# Optional (defaults to gpt-4o-mini)
OPENAI_MODEL=gpt-4o-mini
```

## Behavior

- ✅ Enhances tagline, about, services
- ✅ Preserves important facts
- ✅ Gracefully skips if API key missing
- ✅ Falls back to original if enhancement fails
- ✅ Handles rate limits with proper errors
- ✅ Logs all enhancements for debugging

## Cost

- ~$0.00013 per enhancement
- ~$1.56 per year for 1000 sites

## Error Handling

| Error | Behavior |
|-------|----------|
| No API key | Returns original content, logs warning |
| Rate limited (429) | Returns 429 error, user can retry |
| API error | Returns original content if graceful, else 502 error |

## Next Steps

1. Set `OPENAI_API_KEY` in `.env`
2. Test with `pnpm dev` and curl examples above
3. Optional: Switch to different model in `src/services/ai.service.ts`
4. Optional: Implement async processing with job queue
5. Optional: Add caching layer to avoid duplicate calls

## Integration Points

- **Site Generation:** Automatically called during `POST /api/site/generate`
- **Direct Use:** Import `aiContentService` in any service
- **Error Handling:** Uses standard `AppError` classes
- **Logging:** Uses centralized logger with structured output

## See Also

- [Full API Documentation](./AI_CONTENT_SERVICE.md)
- [Color Extraction Service](./color-service.ts)
- [Site Generation API](./SITE_GENERATION_API.md)
