/**
 * Generate Demo Sites for All 3 Template Types
 * Run with: npx tsx src/tests/generate-demo-sites.ts
 */

import path from 'path';
import fs from 'fs/promises';
import { assembleTemplate, TemplateType } from '../components/assembler';

const demoSites = [
  {
    templateType: 'portfolio' as TemplateType,
    businessName: 'Pixel & Frame Studio',
    tagline: 'Award-winning Digital Design Agency',
    about: `We are a collective of designers, developers, and creative thinkers who transform bold ideas into unforgettable digital experiences. Based in New York City, we've spent the last decade crafting brands and building products that push creative boundaries. Our philosophy is simple: design should evoke emotion, tell stories, and drive results. From Fortune 500 companies to emerging startups, we bring the same passion and precision to every project.`,
    services: [
      { title: 'Brand Identity', description: 'Complete visual identity systems including logos, typography, color palettes, and brand guidelines that capture your essence.' },
      { title: 'Web Design', description: 'Stunning, responsive websites with smooth animations and intuitive user experiences that convert visitors into customers.' },
      { title: 'Motion Graphics', description: 'Eye-catching animations and video content that bring your brand to life across social media and digital platforms.' },
      { title: 'UI/UX Design', description: 'User-centered interface design backed by research, prototyping, and testing to create products people love.' },
    ],
    contactInfo: {
      email: 'hello@pixelframe.studio',
      phone: '(212) 555-0147',
      address: '456 Creative Loft, SoHo, New York, NY 10012',
      hours: 'Mon-Fri: 10am - 7pm',
    },
    testimonials: [
      { quote: 'Pixel & Frame transformed our entire brand presence. The attention to detail and creative vision exceeded everything we imagined.', author: 'Sarah Chen', role: 'CMO', company: 'Velocity Tech' },
      { quote: 'Working with this team was a game-changer. Our conversion rate increased 340% after the redesign.', author: 'Marcus Williams', role: 'Founder', company: 'GreenLeaf Co' },
      { quote: 'The most talented design team we\'ve ever worked with. Period.', author: 'Elena Rodriguez', role: 'Creative Director', company: 'Vogue Media' },
    ],
    aboutStats: [
      { value: '12+', label: 'Years of Excellence' },
      { value: '200+', label: 'Projects Delivered' },
      { value: '45', label: 'Design Awards' },
      { value: '98%', label: 'Client Satisfaction' },
    ],
    socialLinks: {
      instagram: 'https://instagram.com/pixelframe',
      twitter: 'https://twitter.com/pixelframe',
      linkedin: 'https://linkedin.com/company/pixelframe',
    },
  },
  {
    templateType: 'business' as TemplateType,
    businessName: 'Harrison & Cole Law Partners',
    tagline: 'Trusted Legal Excellence Since 1987',
    about: `For over 35 years, Harrison & Cole has been the premier choice for individuals and businesses seeking exceptional legal representation. Our team of experienced attorneys combines deep legal expertise with a client-first approach, ensuring personalized attention for every case. We specialize in corporate law, real estate transactions, estate planning, and litigation. With offices in Boston and Cambridge, we serve clients throughout Massachusetts and beyond. When the stakes are high, trust the firm that has built its reputation on integrity, results, and lasting relationships.`,
    services: [
      { title: 'Corporate Law', description: 'Comprehensive business legal services including mergers & acquisitions, contracts, compliance, and corporate governance.' },
      { title: 'Real Estate', description: 'Full-service real estate representation for commercial and residential transactions, development, and property disputes.' },
      { title: 'Estate Planning', description: 'Protect your legacy with wills, trusts, probate administration, and comprehensive wealth transfer strategies.' },
      { title: 'Litigation', description: 'Aggressive courtroom advocacy and dispute resolution for complex civil and commercial matters.' },
    ],
    contactInfo: {
      email: 'contact@harrisoncole.law',
      phone: '(617) 555-0234',
      address: '100 Federal Street, Suite 2400, Boston, MA 02110',
      hours: 'Mon-Fri: 8:30am - 6pm',
    },
    testimonials: [
      { quote: 'Harrison & Cole handled our company acquisition flawlessly. Their attention to detail saved us from potential issues worth millions.', author: 'Robert Patterson', role: 'CEO', company: 'Beacon Industries' },
      { quote: 'When we needed legal guidance during a critical transition, they were there every step of the way. True professionals.', author: 'Margaret Sullivan', role: 'Board Chair', company: 'Sullivan Family Trust' },
      { quote: 'I\'ve worked with many law firms over my career. None compare to the level of service and expertise at Harrison & Cole.', author: 'David Chen', role: 'Managing Director', company: 'Atlantic Ventures' },
    ],
    aboutStats: [
      { value: '35+', label: 'Years of Practice' },
      { value: '5,000+', label: 'Cases Won' },
      { value: '24', label: 'Expert Attorneys' },
      { value: '$2B+', label: 'Client Recoveries' },
    ],
    socialLinks: {
      linkedin: 'https://linkedin.com/company/harrisoncole',
      twitter: 'https://twitter.com/harrisoncolelaw',
    },
  },
  {
    templateType: 'startup' as TemplateType,
    businessName: 'NexusFlow',
    tagline: 'AI-Powered Workflow Automation for Modern Teams',
    about: `NexusFlow is revolutionizing how teams work by combining cutting-edge artificial intelligence with intuitive design. Our platform learns from your workflows, automates repetitive tasks, and surfaces insights that help you make better decisions faster. Founded in 2022 by former engineers from Google and Stripe, we've already helped over 10,000 teams reclaim millions of hours. Whether you're a growing startup or an enterprise, NexusFlow adapts to your unique processes and scales with your ambitions. Join the future of work.`,
    services: [
      { title: 'Smart Automation', description: 'AI-powered workflows that learn and adapt to your team\'s patterns, automating 80% of routine tasks.' },
      { title: 'Team Analytics', description: 'Real-time dashboards and predictive insights to optimize productivity and identify bottlenecks.' },
      { title: 'Seamless Integrations', description: 'Connect with 500+ tools including Slack, Notion, Salesforce, and Jira with one-click setup.' },
      { title: 'Enterprise Security', description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and granular access controls.' },
    ],
    contactInfo: {
      email: 'hello@nexusflow.io',
      phone: '(415) 555-0189',
      address: '548 Market Street, San Francisco, CA 94104',
      hours: '24/7 Support Available',
    },
    testimonials: [
      { quote: 'NexusFlow cut our operational overhead by 60%. It\'s like having an extra team member who never sleeps.', author: 'Alex Rivera', role: 'Head of Operations', company: 'ScaleUp Inc' },
      { quote: 'The AI recommendations are scarily accurate. It\'s changed how our entire engineering team operates.', author: 'Priya Sharma', role: 'CTO', company: 'DataMesh' },
      { quote: 'Finally, a workflow tool that actually delivers on its promises. Our ROI was positive within 3 weeks.', author: 'James Morrison', role: 'VP Product', company: 'CloudSync' },
    ],
    aboutStats: [
      { value: '10K+', label: 'Active Teams' },
      { value: '5M+', label: 'Hours Saved Monthly' },
      { value: '99.9%', label: 'Uptime SLA' },
      { value: '4.9★', label: 'G2 Rating' },
    ],
    socialLinks: {
      twitter: 'https://twitter.com/nexusflow',
      linkedin: 'https://linkedin.com/company/nexusflow',
      instagram: 'https://instagram.com/nexusflow',
    },
    colors: {
      primary: '#7c3aed',
      secondary: '#06b6d4',
      accent: '#f43f5e',
    },
  },
];

async function generateDemoSites() {
  console.log('🚀 Generating Demo Websites\n');
  
  const outputDir = path.join(__dirname, '../../generated-sites/demos');
  await fs.mkdir(outputDir, { recursive: true });

  for (const site of demoSites) {
    console.log(`\n📝 Generating ${site.templateType.toUpperCase()}: ${site.businessName}`);
    
    const result = assembleTemplate({
      templateType: site.templateType,
      businessName: site.businessName,
      tagline: site.tagline,
      about: site.about,
      services: site.services,
      contactInfo: site.contactInfo,
      testimonials: site.testimonials,
      aboutStats: site.aboutStats,
      socialLinks: site.socialLinks,
      colors: site.colors,
    });

    const siteDir = path.join(outputDir, site.templateType);
    await fs.mkdir(siteDir, { recursive: true });
    await fs.mkdir(path.join(siteDir, 'assets', 'images'), { recursive: true });

    await fs.writeFile(path.join(siteDir, 'index.html'), result.html);
    await fs.writeFile(path.join(siteDir, 'styles.css'), result.css);
    await fs.writeFile(path.join(siteDir, 'script.js'), result.js);

    console.log(`   ✅ ${site.businessName}`);
    console.log(`   📄 HTML: ${(result.html.length / 1024).toFixed(1)}KB`);
    console.log(`   🎨 CSS: ${(result.css.length / 1024).toFixed(1)}KB`);
    console.log(`   ⚡ JS: ${(result.js.length / 1024).toFixed(1)}KB`);
  }

  // Create an index page to navigate between demos
  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Enhanced Template Demos</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 40px 20px;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    h1 {
      color: white;
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 10px;
    }
    .subtitle {
      color: rgba(255,255,255,0.8);
      text-align: center;
      margin-bottom: 40px;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 30px;
    }
    .card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      transition: transform 0.3s ease;
    }
    .card:hover {
      transform: translateY(-10px);
    }
    .card-header {
      padding: 30px;
      color: white;
    }
    .card-header.portfolio { background: linear-gradient(135deg, #0a0a0a, #1a1a2e); }
    .card-header.business { background: linear-gradient(135deg, #1e40af, #3b82f6); }
    .card-header.startup { background: linear-gradient(135deg, #7c3aed, #06b6d4); }
    .card-type {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      opacity: 0.8;
      margin-bottom: 8px;
    }
    .card-title {
      font-size: 1.5rem;
      margin-bottom: 5px;
    }
    .card-tagline {
      font-size: 0.9rem;
      opacity: 0.9;
    }
    .card-body {
      padding: 25px 30px;
    }
    .features {
      list-style: none;
      margin-bottom: 20px;
    }
    .features li {
      padding: 8px 0;
      color: #555;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .features li::before {
      content: '✓';
      color: #10b981;
      font-weight: bold;
    }
    .card-link {
      display: block;
      text-align: center;
      background: #1a1a2e;
      color: white;
      padding: 15px;
      text-decoration: none;
      font-weight: 600;
      transition: background 0.3s;
    }
    .card-link:hover {
      background: #2d2d4a;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎨 Enhanced Template Demos</h1>
    <p class="subtitle">Click any card to view the full website with GSAP animations</p>
    
    <div class="cards">
      <div class="card">
        <div class="card-header portfolio">
          <div class="card-type">Portfolio Template</div>
          <div class="card-title">Pixel & Frame Studio</div>
          <div class="card-tagline">Digital Design Agency</div>
        </div>
        <div class="card-body">
          <ul class="features">
            <li>Dark mode theme</li>
            <li>Counter preloader (0-100%)</li>
            <li>Dramatic text reveal animations</li>
            <li>High-intensity GSAP effects</li>
            <li>Creative typography</li>
          </ul>
        </div>
        <a href="portfolio/index.html" class="card-link">View Portfolio Demo →</a>
      </div>
      
      <div class="card">
        <div class="card-header business">
          <div class="card-type">Business Template</div>
          <div class="card-title">Harrison & Cole Law</div>
          <div class="card-tagline">Law Firm</div>
        </div>
        <div class="card-body">
          <ul class="features">
            <li>Light professional theme</li>
            <li>Subtle fade preloader</li>
            <li>Elegant split-image hero</li>
            <li>Professional animations</li>
            <li>Classic serif typography</li>
          </ul>
        </div>
        <a href="business/index.html" class="card-link">View Business Demo →</a>
      </div>
      
      <div class="card">
        <div class="card-header startup">
          <div class="card-type">Startup Template</div>
          <div class="card-title">NexusFlow</div>
          <div class="card-tagline">SaaS Platform</div>
        </div>
        <div class="card-body">
          <ul class="features">
            <li>Modern light theme</li>
            <li>Progress bar preloader</li>
            <li>GSAP reveal hero</li>
            <li>Moderate animations</li>
            <li>Modern sans-serif fonts</li>
          </ul>
        </div>
        <a href="startup/index.html" class="card-link">View Startup Demo →</a>
      </div>
    </div>
  </div>
</body>
</html>`;

  await fs.writeFile(path.join(outputDir, 'index.html'), indexHtml);

  console.log('\n✨ All demos generated!');
  console.log(`📁 Output: ${outputDir}`);
  console.log('\n🌐 To view, run:');
  console.log(`   cd "${outputDir}" && npx serve`);
}

generateDemoSites().catch(console.error);
