import { PromptBoilerplate } from '../types';
import { COMMUNITY_BOILERPLATES } from '../data/communityBoilerplates';

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  title?: string;
}

/**
 * Escapes XML special characters for safety in XML sitemaps
 */
function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '&':
        return '&amp;';
      case '\'':
        return '&apos;';
      case '"':
        return '&quot;';
      default:
        return c;
    }
  });
}

/**
 * Normalizes and formats the base URL
 */
export function getCleanBaseUrl(customBase?: string): string {
  if (customBase && customBase.trim()) {
    return customBase.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return 'https://gitreverse.app';
}

/**
 * Builds the complete list of crawlable URLs for the Community Hub and all blueprints
 */
export function getCommunitySitemapEntries(
  baseUrl?: string,
  extraBoilerplates: PromptBoilerplate[] = []
): SitemapUrlEntry[] {
  const origin = getCleanBaseUrl(baseUrl);
  const now = new Date().toISOString().split('T')[0];

  // Merge default blueprints with any passed custom items
  const allBoilerplates = [...extraBoilerplates, ...COMMUNITY_BOILERPLATES];
  
  // Deduplicate by ID
  const uniqueBoilerplates = Array.from(
    new Map(allBoilerplates.map((item) => [item.id, item])).values()
  );

  const entries: SitemapUrlEntry[] = [
    // 1. Main Home Page
    {
      loc: `${origin}/`,
      lastmod: now,
      changefreq: 'daily',
      priority: 1.0,
      title: 'GitReverse - Open-Source Clean-Room Reverse Architecture Generator',
    },
    // 2. Community Hub Explorer
    {
      loc: `${origin}/#/community`,
      lastmod: now,
      changefreq: 'daily',
      priority: 0.9,
      title: 'Community Prompt Boilerplate Hub',
    },
  ];

  // 3. Programmatic Target AI Filter routes
  const targetAIs = ['cursor', 'claude-3-5', 'v0', 'copilot', 'windsurf'];
  targetAIs.forEach((ai) => {
    entries.push({
      loc: `${origin}/#/community/target-${ai}`,
      lastmod: now,
      changefreq: 'weekly',
      priority: 0.8,
      title: `Prompt Boilerplates for ${ai.toUpperCase()} | Clean-Room Spec`,
    });
  });

  // 4. Programmatic Stack Framework Filter routes
  const uniqueFrameworks = Array.from(
    new Set(uniqueBoilerplates.map((b) => b.sourceStack.framework.split(' ')[0].toLowerCase()))
  );
  uniqueFrameworks.forEach((fw) => {
    const slug = fw.replace(/[^a-z0-9]/g, '-');
    entries.push({
      loc: `${origin}/#/community/stack-${slug}`,
      lastmod: now,
      changefreq: 'weekly',
      priority: 0.8,
      title: `${fw.toUpperCase()} Architecture Prompt Boilerplates`,
    });
  });

  // 5. Individual Blueprint Detail Pages (High-Value SEO targets)
  uniqueBoilerplates.forEach((bp) => {
    const dateFormatted = bp.createdAt && !isNaN(Date.parse(bp.createdAt)) 
      ? bp.createdAt 
      : now;

    entries.push({
      loc: `${origin}/#/community/blueprint-${bp.id}`,
      lastmod: dateFormatted,
      changefreq: 'weekly',
      priority: 0.85,
      title: bp.seoMetadata?.metaTitle || bp.title,
    });
  });

  return entries;
}

/**
 * Generates valid XML for sitemap.xml with full UTF-8 formatting and Google compliance
 */
export function generateSitemapXml(
  baseUrl?: string,
  extraBoilerplates: PromptBoilerplate[] = []
): string {
  const entries = getCommunitySitemapEntries(baseUrl, extraBoilerplates);

  const urlsXml = entries
    .map((entry) => {
      return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority.toFixed(2)}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
<!-- Generated dynamically by GitReverse Community Sitemap Engine -->
${urlsXml}
</urlset>`;
}

/**
 * Triggers a client-side file download of the generated sitemap.xml
 */
export function downloadSitemapXml(
  baseUrl?: string,
  extraBoilerplates: PromptBoilerplate[] = []
): void {
  const xmlContent = generateSitemapXml(baseUrl, extraBoilerplates);
  const blob = new Blob([xmlContent], { type: 'application/xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'sitemap.xml';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

/**
 * Generates dynamic robots.txt content referencing the generated sitemap
 */
export function generateRobotsTxt(baseUrl?: string): string {
  const origin = getCleanBaseUrl(baseUrl);
  return `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /

# Sitemaps
Sitemap: ${origin}/sitemap.xml
`;
}
