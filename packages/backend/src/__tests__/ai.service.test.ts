import { aiContentService } from '../services/ai.service';

jest.mock('openai', () => {
  return jest.fn().mockImplementation(() => ({
    chat: {
      completions: {
        create: jest.fn().mockResolvedValue({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  tagline: 'Better, faster, stronger',
                  about: 'We build outstanding digital products.',
                  services: ['Web Development', 'Brand Design'],
                }),
              },
            },
          ],
        }),
      },
    },
  }));
});

describe('aiContentService.enhanceContent', () => {
  const originalEnv = process.env.OPENAI_API_KEY;

  beforeAll(() => {
    process.env.OPENAI_API_KEY = 'test-key';
  });

  afterAll(() => {
    process.env.OPENAI_API_KEY = originalEnv;
  });

  it('returns enhanced content from AI provider', async () => {
    const input = {
      tagline: 'old tagline',
      about: 'old about',
      services: ['service 1'],
    };

    const result = await aiContentService.enhanceContent(input);

    expect(result).toEqual({
      tagline: 'Better, faster, stronger',
      about: 'We build outstanding digital products.',
      services: ['Web Development', 'Brand Design'],
    });
  });

  it('falls back to input when AI returns missing fields', async () => {
    const mockedCreate = (aiContentService as any).client?.chat?.completions?.create as jest.Mock;
    mockedCreate?.mockResolvedValueOnce({
      choices: [{ message: { content: '{}' } }],
    });

    const input = {
      tagline: 'orig tagline',
      about: 'orig about',
      services: ['orig'],
    };

    const result = await aiContentService.enhanceContent(input);

    expect(result.tagline).toBe('orig tagline');
    expect(result.about).toBe('orig about');
    expect(result.services).toEqual(['orig']);
  });
});
