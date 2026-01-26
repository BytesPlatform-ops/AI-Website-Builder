import OpenAI from 'openai';

import { AppError } from '@utils/error.utils';
import { logger } from '@utils/logger.utils';

type ContentInput = {
  tagline: string;
  about: string;
  services: string[];
};

type ContentOutput = ContentInput;

class AIContentService {
  private client: OpenAI | null = null;

  private getClient(): OpenAI {
    if (!process.env.OPENAI_API_KEY) {
      throw new AppError(500, 'AI provider is not configured');
    }

    if (!this.client) {
      this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
    return this.client;
  }

  /**
   * Enhance website text fields using OpenAI.
   */
  async enhanceContent(input: ContentInput): Promise<ContentOutput> {
    logger.debug('AI content enhancement started', {
      hasTagline: !!input.tagline,
      servicesCount: input.services?.length || 0,
    });

    const client = this.getClient();

    const prompt = `You are a concise, professional marketing copywriter. Improve the provided website text to be clear, concise, and catchy. Return JSON with keys tagline, about, services (array of strings). Preserve all important facts, avoid exaggeration.

Input JSON:
${JSON.stringify(input, null, 2)}
`;

    try {
      const completion = await client.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        temperature: 0.7,
        max_tokens: 400,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: 'You refine website copy to be professional, concise, and persuasive. Keep responses short.' },
          { role: 'user', content: prompt },
        ],
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new AppError(502, 'AI provider returned empty content');
      }

      let parsed: Partial<ContentOutput>;
      try {
        parsed = JSON.parse(content);
      } catch (error) {
        logger.error('AI response JSON parse failed', error, { contentSnippet: content.slice(0, 200) });
        throw new AppError(502, 'Failed to parse AI response');
      }

      const output: ContentOutput = {
        tagline: parsed.tagline || input.tagline,
        about: parsed.about || input.about,
        services: Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services.map((s) => String(s))
          : input.services,
      };

      logger.info('AI content enhancement completed', {
        taglineChanged: output.tagline !== input.tagline,
        aboutChanged: output.about !== input.about,
        servicesChanged: output.services !== input.services,
      });

      return output;
    } catch (error: any) {
      const status = error?.status || error?.statusCode;
      if (status === 429) {
        logger.warn('AI provider rate limited request', { status });
        throw new AppError(429, 'AI provider rate limit exceeded. Please retry.');
      }
      logger.error('AI content enhancement failed', error, { status });
      if (error instanceof AppError) throw error;
      throw new AppError(502, 'AI provider error');
    }
  }
}

export const aiContentService = new AIContentService();
export type { ContentInput, ContentOutput };
