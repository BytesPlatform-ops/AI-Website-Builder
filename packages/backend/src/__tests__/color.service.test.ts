import fs from 'fs/promises';
import os from 'os';
import path from 'path';

// Mock node-vibrant to avoid image decoding dependency in tests
jest.mock('node-vibrant/node', () => ({
  Vibrant: class {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    constructor(_path: string) {}
    async getPalette() {
      return {
        Vibrant: { hex: '#FF0000' },
        Muted: { hex: '#00FF00' },
        LightVibrant: { hex: '#0000FF' },
      };
    }
  },
}));

import { colorService } from '../services/color.service';

describe('colorService.extractPalette', () => {
  const tempDir = path.join(os.tmpdir(), 'color-service-tests');
  let tempFilePath = '';

  beforeAll(async () => {
    await fs.mkdir(tempDir, { recursive: true });
  });

  afterEach(async () => {
    if (tempFilePath) {
      await fs.rm(tempFilePath, { force: true });
      tempFilePath = '';
    }
  });

  it('extracts primary, secondary, and accent colors from a simple image', async () => {
    tempFilePath = path.join(tempDir, 'mock.png');
    await fs.writeFile(tempFilePath, 'mock-content');

    const palette = await colorService.extractPalette(tempFilePath);

    expect(palette.primary).toBe('#FF0000');
    expect(palette.secondary).toBe('#00FF00');
    expect(palette.accent).toBe('#0000FF');
  });

  it('throws for missing files', async () => {
    const missingPath = path.join(tempDir, 'does-not-exist.png');
    await expect(colorService.extractPalette(missingPath)).rejects.toThrow('Logo file not found');
  });

  it('throws for unsupported file types', async () => {
    tempFilePath = path.join(tempDir, 'invalid.txt');
    await fs.writeFile(tempFilePath, 'not-an-image');

    await expect(colorService.extractPalette(tempFilePath)).rejects.toThrow('Invalid file type');
  });
});
