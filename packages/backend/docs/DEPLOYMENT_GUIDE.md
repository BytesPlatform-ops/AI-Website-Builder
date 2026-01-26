# Deployment Guide - Generated Sites

## Overview

This guide covers how to deploy generated websites to public hosting platforms. The SiteGeneratorService creates static websites that can be hosted on various platforms.

---

## Hosting Options

### 1. Netlify (Recommended for SaaS)

**Pros:**
- Easy GitHub/Git integration
- Free tier with generous limits
- API for programmatic deployment
- Built-in CDN
- Form submission handling
- Branch deployments

**Cons:**
- Limited free sites per month
- Bandwidth limits on free tier

**Setup:**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Authenticate
netlify login

# Deploy generated site manually
netlify deploy --dir=/generated-sites/{siteId}-{timestamp} --prod
```

**Programmatic deployment with Node.js:**

```typescript
// src/services/netlify-deployment.service.ts
import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs/promises';
import path from 'path';

export class NetlifyDeploymentService {
  private apiToken: string;
  private baseUrl = 'https://api.netlify.com/api/v1';

  constructor() {
    this.apiToken = process.env.NETLIFY_API_TOKEN || '';
  }

  async deploySite(
    siteFolder: string,
    siteId: string,
  ): Promise<{ url: string; siteId: string }> {
    // 1. Create or get site
    const site = await this.createOrGetSite(siteId);

    // 2. Deploy files
    const deployUrl = await this.uploadFiles(site.id, siteFolder);

    // 3. Return public URL
    return {
      url: `https://${site.default_domain}`,
      siteId: site.id,
    };
  }

  private async createOrGetSite(siteId: string) {
    try {
      // Try to get existing site
      const response = await axios.get(
        `${this.baseUrl}/sites?filter=all`,
        {
          headers: {
            Authorization: `Bearer ${this.apiToken}`,
          },
        },
      );

      const existingSite = response.data.find(
        (s: any) => s.build_settings?.repo_path === siteId,
      );
      if (existingSite) return existingSite;
    } catch (error) {
      // Continue to create new site
    }

    // Create new site
    const response = await axios.post(
      `${this.baseUrl}/sites`,
      {
        name: `site-${siteId.substring(0, 8)}`,
      },
      {
        headers: {
          Authorization: `Bearer ${this.apiToken}`,
        },
      },
    );

    return response.data;
  }

  private async uploadFiles(
    siteId: string,
    siteFolder: string,
  ): Promise<string> {
    // Get files from folder
    const files = await this.getFilesRecursive(siteFolder);

    // Deploy
    const form = new FormData();
    for (const file of files) {
      const fileStream = fs.createReadStream(file.path);
      form.append('files', fileStream, file.relative);
    }

    const response = await axios.post(
      `${this.baseUrl}/sites/${siteId}/deploys`,
      form,
      {
        headers: {
          ...form.getHeaders(),
          Authorization: `Bearer ${this.apiToken}`,
        },
      },
    );

    return response.data.deploy_url;
  }

  private async getFilesRecursive(dir: string) {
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
```

**Integration in SiteService:**

```typescript
import { netlifyDeploymentService } from '@services/netlify-deployment.service';

async generateSite(data: SiteGenerationInput) {
  // ... generate site ...
  
  // Deploy to Netlify
  const deployed = await netlifyDeploymentService.deploySite(
    generatedSite.folderPath,
    data.siteId,
  );

  // Save deployment URL
  await this.saveSiteToDatabase({
    ...siteRecord,
    url: deployed.url,
    hostedOn: 'netlify',
  });
}
```

---

### 2. Vercel (Alternative)

**Pros:**
- Excellent Next.js integration
- Fast deployments
- Git integration
- Great DX

**Cons:**
- Requires Vercel account
- Pricing may be higher

**Setup:**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod ./generated-sites/{siteId}-{timestamp}
```

---

### 3. GitHub Pages (Free Alternative)

**Pros:**
- Free hosting
- Integrated with GitHub
- Good for portfolios

**Cons:**
- Requires GitHub account
- Limited bandwidth
- No server-side features

**Setup:**

```typescript
export class GitHubPagesDeploymentService {
  async deploySite(siteFolder: string, repo: string) {
    // 1. Create orphan branch 'gh-pages'
    // 2. Copy site files to branch
    // 3. Commit and push
    // 4. Configure repository settings
    // 5. Return site URL: https://username.github.io/repo
  }
}
```

---

### 4. AWS S3 + CloudFront

**Pros:**
- Scalable
- Cheap for high volume
- Global CDN

**Cons:**
- Setup complexity
- More expensive than Netlify for low volume

**Setup:**

```typescript
import AWS from 'aws-sdk';

export class S3DeploymentService {
  private s3: AWS.S3;
  private cloudfront: AWS.CloudFront;

  constructor() {
    this.s3 = new AWS.S3();
    this.cloudfront = new AWS.CloudFront();
  }

  async deploySite(siteFolder: string, siteId: string) {
    // 1. Create S3 bucket
    const bucket = await this.createBucket(siteId);

    // 2. Upload files
    await this.uploadToS3(siteFolder, bucket);

    // 3. Configure CloudFront distribution
    const distribution = await this.createCloudFrontDistribution(bucket);

    // 4. Return public URL
    return `https://${distribution.domain}`;
  }

  private async uploadToS3(siteFolder: string, bucket: string) {
    const files = await this.getFiles(siteFolder);

    for (const file of files) {
      await this.s3
        .putObject({
          Bucket: bucket,
          Key: file.relative,
          Body: await fs.readFile(file.path),
          ContentType: this.getMimeType(file.path),
        })
        .promise();
    }
  }

  private getMimeType(filePath: string): string {
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes: Record<string, string> = {
      '.html': 'text/html',
      '.css': 'text/css',
      '.js': 'application/javascript',
      '.json': 'application/json',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.gif': 'image/gif',
      '.svg': 'image/svg+xml',
      '.webp': 'image/webp',
    };
    return mimeTypes[ext] || 'application/octet-stream';
  }
}
```

---

## Custom Domain Support

### DNS Configuration

```
NETLIFY:
┌─ site-id.netlify.app (default)
├─ Custom domain configuration:
│  ├─ CNAME: site-id.netlify.app
│  └─ Add domain in Netlify dashboard
└─ SSL auto-provisioned

EXAMPLE:
  Domain: acmecorp.com
  Nameserver: netlify.app
  CNAME: acmecorp.com -> site-id.netlify.app
```

### Implementation

```typescript
export class DomainService {
  async assignDomain(siteId: string, customDomain: string) {
    // 1. Validate domain ownership
    // 2. Update DNS records
    // 3. Provision SSL certificate
    // 4. Update site configuration

    const result = await this.netlifyDeploymentService.updateDomain(
      siteId,
      customDomain,
    );

    return {
      customDomain,
      publicUrl: `https://${customDomain}`,
      sslProvided: true,
    };
  }
}
```

---

## Site Management API

### List Deployed Sites

```typescript
// GET /api/user/sites
interface UserSite {
  siteId: string;
  businessName: string;
  templateId: string;
  publicUrl: string;
  createdAt: Date;
  updatedAt: Date;
  customDomain?: string;
  status: 'generating' | 'deployed' | 'failed';
}

export async function getUserSites(userId: string): Promise<UserSite[]> {
  return db.sites.find({ userId });
}
```

### Redeploy Site

```typescript
// POST /api/sites/{siteId}/redeploy
export async function redeploySite(siteId: string) {
  const site = await db.sites.findOne({ siteId });
  
  if (!site) throw new NotFoundError('Site not found');

  const deployed = await netlifyDeploymentService.deploySite(
    site.folderPath,
    site.siteId,
  );

  await db.sites.updateOne(
    { siteId },
    { url: deployed.url, updatedAt: new Date() },
  );

  return { status: 'redeployed', url: deployed.url };
}
```

### Delete Site

```typescript
// DELETE /api/sites/{siteId}
export async function deleteSite(siteId: string) {
  const site = await db.sites.findOne({ siteId });
  
  if (!site) throw new NotFoundError('Site not found');

  // 1. Delete from hosting platform
  await netlifyDeploymentService.deleteSite(site.siteId);

  // 2. Delete local files
  await fs.rm(site.folderPath, { recursive: true, force: true });

  // 3. Delete database record
  await db.sites.deleteOne({ siteId });

  return { status: 'deleted' };
}
```

---

## Monitoring & Analytics

### Deployment Monitoring

```typescript
export class DeploymentMonitor {
  async monitorDeployment(siteId: string): Promise<DeploymentStatus> {
    const status = await netlifyDeploymentService.getDeploymentStatus(siteId);

    return {
      siteId,
      status: status.state, // 'building' | 'built' | 'error'
      url: status.deploy_url,
      createdAt: status.created_at,
      updatedAt: status.updated_at,
      errorMessage: status.error_message,
    };
  }

  async waitForDeployment(siteId: string, timeoutMs = 300000) {
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeoutMs) {
      const status = await this.monitorDeployment(siteId);
      
      if (status.status === 'built') return status;
      if (status.status === 'error') throw new Error(status.errorMessage);
      
      await new Promise(r => setTimeout(r, 1000));
    }

    throw new Error('Deployment timeout');
  }
}
```

### Usage Analytics

```typescript
// Track deployments
async function trackDeployment(
  siteId: string,
  platform: 'netlify' | 'vercel' | 's3',
  duration: number,
) {
  await analyticsDb.deployments.insertOne({
    siteId,
    platform,
    durationMs: duration,
    timestamp: new Date(),
  });
}

// Query deployment stats
async function getDeploymentStats(daysBack: number = 30) {
  const since = new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000);

  return {
    totalDeployments: await analyticsDb.deployments.countDocuments({
      timestamp: { $gte: since },
    }),
    byPlatform: await analyticsDb.deployments
      .aggregate([
        { $match: { timestamp: { $gte: since } } },
        { $group: { _id: '$platform', count: { $sum: 1 } } },
      ])
      .toArray(),
    avgDuration: await analyticsDb.deployments
      .aggregate([
        { $match: { timestamp: { $gte: since } } },
        { $group: { _id: null, avg: { $avg: '$durationMs' } } },
      ])
      .toArray(),
  };
}
```

---

## Cost Estimation

### For 1000 sites/month

| Platform | Free Tier | Paid | Total Cost |
|----------|-----------|------|-----------|
| **Netlify** | 300 deploys | $19/month | ~$20 |
| **Vercel** | Limited | Pay-per-use | ~$30 |
| **AWS S3** | Free* | Storage + transfer | ~$15 |
| **GitHub Pages** | Unlimited | Free | $0 |

*First year free, then storage costs apply

---

## Best Practices

### 1. Deployment Strategy

```
Site Generation → Temporary Storage → Deploy → Cleanup
    ↓                  ↓                ↓         ↓
Generate files   Keep for 24h    Move to CDN  Delete local
   100ms         redundancy      10s-30s      after deploy
```

### 2. Error Handling

```typescript
async function safeDeploy(siteFolder: string, siteId: string) {
  try {
    // Create backup
    const backup = await createBackup(siteFolder);

    // Deploy
    const result = await deploy(siteFolder, siteId);

    // Verify deployment
    const response = await fetch(result.url);
    if (!response.ok) throw new Error('Deployment verification failed');

    // Cleanup backup
    await deleteBackup(backup);

    return result;
  } catch (error) {
    logger.error('Deployment failed', error, { siteId });
    throw error;
  }
}
```

### 3. Caching Strategy

```typescript
// Cache headers for static files
const cacheHeaders = {
  'index.html': 'public, max-age=60', // 1 minute (changes frequently)
  'css/styles.css': 'public, max-age=31536000', // 1 year
  'js/scripts.js': 'public, max-age=31536000', // 1 year
  'assets/images/': 'public, max-age=31536000', // 1 year
};
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **Netlify deployment fails** | Check API token, verify folder exists, check file permissions |
| **Custom domain not resolving** | Verify DNS CNAME record, wait for propagation (24-48h) |
| **Site not showing updates** | Clear browser cache, check CDN cache invalidation |
| **Slow deployments** | Optimize file count, compress assets, use better connection |
| **Cost exceeding budget** | Migrate to cheaper platform, optimize bandwidth usage |

---

## Related Documentation

- [Site Generator Service](./SITE_GENERATOR_SERVICE.md)
- [Integration Guide](./INTEGRATION_GUIDE.md)
- [API Routes](./API_ROUTES.md)

