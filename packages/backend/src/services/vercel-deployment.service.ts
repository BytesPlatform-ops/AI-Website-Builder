import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';

import { logger } from '@utils/logger.utils';
import { AppError } from '@utils/error.utils';
import config from '@/config';

interface VercelDeploymentResponse {
  url: string;
  readyState: string;
}

export class VercelDeploymentService {
  private apiToken: string;
  private baseUrl = 'https://api.vercel.com/v13';

  constructor() {
    this.apiToken = config.deployment.vercelToken || '';
  }

  async deploySite(siteFolder: string, siteId: string): Promise<{ url: string }>{
    if (!this.apiToken) {
      throw new AppError(400, 'VERCEL_TOKEN is not configured');
    }

    const files = await this.getFilesRecursive(siteFolder);
    const vercelFiles = await Promise.all(
      files.map(async (file) => {
        const data = await fs.readFile(file.path);
        return {
          file: file.relative,
          data: data.toString('base64'),
          encoding: 'base64',
        };
      }),
    );

    const response = await fetch(`${this.baseUrl}/deployments`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: `site-${siteId.substring(0, 8)}`,
        files: vercelFiles,
        projectSettings: {
          framework: null,
        },
        target: 'production',
        public: true,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      throw new AppError(500, `Vercel deploy failed: ${body}`);
    }

    const result = (await response.json()) as VercelDeploymentResponse;

    logger.info('Vercel deployment created', {
      url: result.url,
      readyState: result.readyState,
    });

    return { url: `https://${result.url}` };
  }

  private async getFilesRecursive(dir: string): Promise<Array<{ path: string; relative: string }>> {
    const files: Array<{ path: string; relative: string }> = [];

    async function walk(current: string, base: string) {
      const items = await fs.readdir(current);

      for (const item of items) {
        const fullPath = path.join(current, item);
        const stat = await fs.stat(fullPath);

        if (stat.isDirectory()) {
          await walk(fullPath, base);
        } else {
          files.push({
            path: fullPath,
            relative: path.relative(base, fullPath),
          });
        }
      }
    }

    await walk(dir, dir);
    return files;
  }
}

export const vercelDeploymentService = new VercelDeploymentService();
