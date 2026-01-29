import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import fetch from 'node-fetch';

import { logger } from '@utils/logger.utils';
import { AppError } from '@utils/error.utils';
import config from '@/config';

interface NetlifySite {
  id: string;
  name: string;
  default_domain: string;
  ssl_url?: string;
  url?: string;
}

interface NetlifyDeploy {
  id: string;
  site_id: string;
  state: string;
  required: string[];
  deploy_ssl_url?: string;
  deploy_url?: string;
  ssl_url?: string;
  url?: string;
}

export class NetlifyDeploymentService {
  private apiToken: string;
  private baseUrl = 'https://api.netlify.com/api/v1';

  constructor() {
    this.apiToken = config.deployment.netlifyToken || '';
  }

  async deploySite(siteFolder: string, siteId: string): Promise<{ url: string; siteId: string }> {
    if (!this.apiToken) {
      throw new AppError(400, 'NETLIFY_TOKEN is not configured');
    }

    logger.info('Starting Netlify deployment', { siteFolder, siteId });

    const siteName = `site-${siteId.substring(0, 8)}`;
    const site = await this.createOrGetSite(siteName);

    logger.debug('Netlify site ready', { netlifyId: site.id, name: site.name });

    // Deploy using file digest approach
    const deploy = await this.deployWithDigest(site.id, siteFolder);

    const url = deploy.ssl_url || deploy.deploy_ssl_url || deploy.url || `https://${site.default_domain}`;

    logger.info('Netlify deployment complete', { url, deployId: deploy.id });

    return {
      url,
      siteId: site.id,
    };
  }

  private async createOrGetSite(siteName: string): Promise<NetlifySite> {
    // First try to find existing site
    try {
      const response = await fetch(`${this.baseUrl}/sites?filter=all`, {
        headers: {
          Authorization: `Bearer ${this.apiToken}`,
        },
      });

      if (response.ok) {
        const sites = (await response.json()) as NetlifySite[];
        const existing = sites.find((site) => site.name === siteName);
        if (existing) {
          logger.debug('Found existing Netlify site', { id: existing.id, name: existing.name });
          return existing;
        }
      }
    } catch (error) {
      logger.warn('Failed to list Netlify sites', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }

    // Create new site
    const createResponse = await fetch(`${this.baseUrl}/sites`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: siteName,
      }),
    });

    if (!createResponse.ok) {
      const body = await createResponse.text();
      throw new AppError(500, `Failed to create Netlify site: ${body}`);
    }

    const newSite = (await createResponse.json()) as NetlifySite;
    logger.info('Created new Netlify site', { id: newSite.id, name: newSite.name });
    return newSite;
  }

  private async deployWithDigest(siteId: string, siteFolder: string): Promise<NetlifyDeploy> {
    // Step 1: Get all files and calculate their SHA1 digests
    const files = await this.getFilesWithDigest(siteFolder);

    logger.debug('Calculated file digests', { fileCount: Object.keys(files).length });

    // Step 2: Create deploy with file digests
    const deployResponse = await fetch(`${this.baseUrl}/sites/${siteId}/deploys`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        files,
      }),
    });

    if (!deployResponse.ok) {
      const body = await deployResponse.text();
      throw new AppError(500, `Failed to create Netlify deploy: ${body}`);
    }

    const deploy = (await deployResponse.json()) as NetlifyDeploy;
    logger.debug('Deploy created', { deployId: deploy.id, requiredFiles: deploy.required?.length || 0 });

    // Step 3: Upload any required files that Netlify doesn't have cached
    if (deploy.required && deploy.required.length > 0) {
      await this.uploadRequiredFiles(deploy.id, siteFolder, deploy.required, files);
    }

    // Step 4: Wait for deploy to be ready (poll state)
    const finalDeploy = await this.waitForDeploy(deploy.id);

    return finalDeploy;
  }

  private async getFilesWithDigest(siteFolder: string): Promise<Record<string, string>> {
    const files: Record<string, string> = {};

    async function walk(current: string, base: string) {
      const items = await fs.readdir(current);

      for (const item of items) {
        const fullPath = path.join(current, item);
        const stat = await fs.stat(fullPath);

        if (stat.isDirectory()) {
          await walk(fullPath, base);
        } else {
          const relativePath = '/' + path.relative(base, fullPath);
          const content = await fs.readFile(fullPath);
          const sha1 = crypto.createHash('sha1').update(content).digest('hex');
          files[relativePath] = sha1;
        }
      }
    }

    await walk(siteFolder, siteFolder);
    return files;
  }

  private async uploadRequiredFiles(
    deployId: string,
    siteFolder: string,
    requiredHashes: string[],
    fileDigests: Record<string, string>
  ): Promise<void> {
    // Create a map from hash to file path
    const hashToPath = new Map<string, string>();
    for (const [filePath, hash] of Object.entries(fileDigests)) {
      hashToPath.set(hash, filePath);
    }

    logger.debug('Uploading required files', { count: requiredHashes.length });

    for (const hash of requiredHashes) {
      const relativePath = hashToPath.get(hash);
      if (!relativePath) {
        logger.warn('Required file hash not found in digest', { hash });
        continue;
      }

      const fullPath = path.join(siteFolder, relativePath.replace(/^\//, ''));
      const content = await fs.readFile(fullPath);

      const uploadResponse = await fetch(
        `${this.baseUrl}/deploys/${deployId}/files${relativePath}`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${this.apiToken}`,
            'Content-Type': 'application/octet-stream',
          },
          body: content,
        }
      );

      if (!uploadResponse.ok) {
        const body = await uploadResponse.text();
        logger.warn('Failed to upload file', { path: relativePath, error: body });
      } else {
        logger.debug('Uploaded file', { path: relativePath });
      }
    }
  }

  private async waitForDeploy(deployId: string, maxWaitMs = 60000): Promise<NetlifyDeploy> {
    const startTime = Date.now();
    const pollInterval = 2000;

    while (Date.now() - startTime < maxWaitMs) {
      const response = await fetch(`${this.baseUrl}/deploys/${deployId}`, {
        headers: {
          Authorization: `Bearer ${this.apiToken}`,
        },
      });

      if (!response.ok) {
        throw new AppError(500, `Failed to get deploy status: ${response.statusText}`);
      }

      const deploy = (await response.json()) as NetlifyDeploy;

      if (deploy.state === 'ready') {
        return deploy;
      }

      if (deploy.state === 'error') {
        throw new AppError(500, 'Netlify deploy failed');
      }

      logger.debug('Deploy status', { deployId, state: deploy.state });
      await new Promise((resolve) => setTimeout(resolve, pollInterval));
    }

    throw new AppError(500, 'Deploy timed out');
  }
}

export const netlifyDeploymentService = new NetlifyDeploymentService();
