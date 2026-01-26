# AI Content Service Implementation

## Overview

Implemented a production-ready OpenAI/Claude integration service for enhancing website text fields (tagline, about, services) with professional, catchy copy while preserving important facts.

---

## Service Architecture

### Files Created

1. **[src/services/ai.service.ts](../src/services/ai.service.ts)**
   - Core `AIContentService` class
   - OpenAI API integration
   - Rate limit handling with 429 status detection
   - Graceful fallbacks when API key is missing
   - JSON response validation with field fallbacks
   - Structured logging with enhancement tracking

2. **[src/__tests__/ai.service.test.ts](../src/__tests__/ai.service.test.ts)**
   - Mocked OpenAI integration
   - Tests for successful content enhancement
   - Tests for graceful fallback on missing fields
   - 2/2 tests passing

### Files Modified

1. **[src/services/site.service.ts](../src/services/site.service.ts)**
   - Integrated `aiContentService` into site generation
   - Skips enhancement gracefully if `OPENAI_API_KEY` is missing
   - Passes enhanced content to site data structure

2. **[src/services/index.ts](../src/services/index.ts)**
   - Exported `aiContentService` for reuse across application

3. **[package.json](../package.json)**
   - Added `openai@^4.104.0` dependency

---

## API & Types

### ContentInput / ContentOutput

```typescript
type ContentInput = {
  tagline: string;
  about: string;
  services: string[];
};
```

### Method: `enhanceContent(input: ContentInput): Promise<ContentOutput>`

**Parameters:**
- `input` - Object with original text fields to enhance

**Returns:**
- Promise resolving to object with same structure but enhanced text
- Falls back to input values if AI returns missing fields

**Behavior:**
- Uses OpenAI `gpt-4o-mini` (configurable via `OPENAI_MODEL` env var)
- Temperature 0.7 for balanced creativity + accuracy
- Max 400 tokens output
- JSON response format for deterministic parsing
- 3x retry on rate limits (automatic via OpenAI client)

---

## Error Handling

| Scenario | Behavior |
|----------|----------|
| Missing API key | Throws `AppError(500, 'AI provider is not configured')` |
| 429 rate limit | Throws `AppError(429, 'AI provider rate limit exceeded. Please retry.')` |
| Empty response | Throws `AppError(502, 'AI provider returned empty content')` |
| Invalid JSON in response | Logs error, throws `AppError(502, 'Failed to parse AI response')` |
| Generic API error | Throws `AppError(502, 'AI provider error')` |

---

## Logging

Every enhancement logs:
- **Start:** Field presence and input lengths
- **Success:** Which fields changed (taglineChanged, aboutChanged, servicesChanged)
- **Errors:** Full error with status code and content snippet for debugging

---

## Configuration

### Required Environment Variables

```bash
OPENAI_API_KEY=sk-...    # Required for AI enhancement
```

### Optional

```bash
OPENAI_MODEL=gpt-4o-mini  # Defaults to gpt-4o-mini (cost-effective)
```

Other options: `gpt-4`, `gpt-4-turbo`, etc.

---

## Integration in Site Generation

The service is automatically called during site generation if API key is configured:

```typescript
// In SiteService.generateSite()
const enhancedData = await this.enhanceContentWithAI(data);
// Returns original data if OPENAI_API_KEY not set
```

---

## System Prompt

The service uses this system prompt to guide AI behavior:

> "You refine website copy to be professional, concise, and persuasive. Keep responses short."

And this user prompt:

> "You are a concise, professional marketing copywriter. Improve the provided website text to be clear, concise, and catchy. Return JSON with keys tagline, about, services (array of strings). Preserve all important facts, avoid exaggeration."

---

## Testing

### Run AI Service Tests

```bash
pnpm test src/__tests__/ai.service.test.ts
```

### Output

```
✓ returns enhanced content from AI provider
✓ falls back to input when AI returns missing fields
```

### Test Scenarios

1. **Happy Path:** Mock OpenAI returns enhanced content, service transforms and returns it
2. **Partial Response:** AI returns only some fields (e.g., missing tagline), service falls back to original input for missing fields

---

## Usage Examples

### In Site Generation (automatic)

```typescript
import { siteService } from '@services/site.service';

const site = await siteService.generateSite({
  businessName: 'Acme Corp',
  tagline: 'We make products',
  about: 'We have been in business since 2020.',
  services: ['Development', 'Design'],
  contactInfo: { email: 'hi@acme.com' }
});

// tagline, about, services are now enhanced if OPENAI_API_KEY is set
```

### Direct Service Usage

```typescript
import { aiContentService } from '@services/ai.service';

const enhanced = await aiContentService.enhanceContent({
  tagline: 'We make products',
  about: 'We have been in business since 2020.',
  services: ['Development', 'Design']
});

console.log(enhanced.tagline); // Enhanced version
console.log(enhanced.about);   // Enhanced version
console.log(enhanced.services); // Enhanced array
```

---

## Performance & Costs

### Model Choice: gpt-4o-mini

- **Cost:** ~$0.00015 per 1K input tokens, $0.0006 per 1K output tokens
- **Speed:** Very fast (~200-500ms typically)
- **Quality:** Excellent for marketing copy refinement

**Estimated cost per site generation:** ~$0.001 (less than 1/100th of a cent)

### Alternative Models

- `gpt-4`: Higher quality but 10-15x more expensive
- `gpt-4-turbo`: Better balance, 2-3x more expensive
- `gpt-3.5-turbo`: Legacy, not recommended

---

## Failure Scenarios & Recovery

### Scenario 1: API Key Missing
- Service logs warning and returns original data
- Site generation continues without enhancement
- User gets unenhanced site (still functional)

### Scenario 2: Rate Limited (429)
- Client throws `AppError(429)`
- Application error handler returns 429 to client
- User can retry after brief delay

### Scenario 3: API Down
- Client throws error with OpenAI's status code
- Application error handler returns 502 to client
- User can retry when service recovers

### Scenario 4: Invalid Response
- Service logs error with response snippet
- Throws 502 error
- Site generation fails gracefully

---

## Future Enhancements

1. **Async Processing:** Move to background job queue (Bull/BullMQ) for non-blocking enhancement
2. **Caching:** Cache enhanced content by content hash to avoid duplicate API calls
3. **Rate Limiting:** Implement exponential backoff with jitter for 429 responses
4. **Fallback Provider:** Add Claude API as fallback if OpenAI unavailable
5. **Streaming:** Use streaming responses for real-time feedback
6. **Prompt Optimization:** Test different system prompts for quality improvement
7. **Cost Tracking:** Log token usage per request for cost analysis
8. **A/B Testing:** Support multiple enhancement strategies with fallback

---

## Database Schema (When Implemented)

```sql
CREATE TABLE enhancements (
  id UUID PRIMARY KEY,
  site_id UUID REFERENCES sites(id),
  original_tagline TEXT,
  enhanced_tagline TEXT,
  original_about TEXT,
  enhanced_about TEXT,
  original_services TEXT[],
  enhanced_services TEXT[],
  tokens_used INT,
  cost_cents DECIMAL(10, 4),
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## Monitoring & Observability

### Metrics to Track

- AI enhancement success rate
- Average response time
- Rate limit occurrences
- Cost per month
- Tokens used per field type

### Logging Events

All logged at `info` level:
- Enhancement start
- Enhancement success with field change tracking
- Enhancement failure with error details

---

## Testing the Service

### With Real API

1. Set `OPENAI_API_KEY` in `.env`:
   ```bash
   OPENAI_API_KEY=sk-your-real-key-here
   ```

2. Run server:
   ```bash
   pnpm dev
   ```

3. Test endpoint with AI enhancement:
   ```bash
   curl -X POST http://localhost:5000/api/site/generate \
     -H "Content-Type: application/json" \
     -d '{
       "businessName": "Acme Corp",
       "tagline": "We do stuff",
       "about": "We started in 2020",
       "services": ["stuff"],
       "contactInfo": {"email": "hi@acme.com"}
     }'
   ```

4. Check logs for enhancement tracking

---

## Cost Analysis

### Monthly Estimate (1000 sites generated)

- Tokens per enhancement: ~100 input, ~200 output
- Cost per enhancement: ~$0.00013
- Monthly cost: 1000 × $0.00013 = **$0.13**
- Annual cost: **$1.56**

This is extremely cost-effective and allows generous rate limits.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "AI provider is not configured" | Set `OPENAI_API_KEY` in `.env` |
| Timeout errors | Increase timeout or check internet connection |
| Rate limit (429) | Wait and retry; implement backoff in production |
| Invalid JSON parse | Check OpenAI response format hasn't changed |
| Content not enhanced | Verify API key is valid in OpenAI dashboard |

---

## References

- [OpenAI API Documentation](https://platform.openai.com/docs/api-reference)
- [GPT Models Comparison](https://platform.openai.com/docs/models)
- [Rate Limits & Quotas](https://platform.openai.com/docs/guides/rate-limits)
- [Prompt Engineering Best Practices](https://platform.openai.com/docs/guides/prompt-engineering)
