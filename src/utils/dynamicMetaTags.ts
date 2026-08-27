import { ExtractedRepoData, ExtractedWebsiteData, LanguageType } from '../types';

/**
 * Helper to update or create a <meta> tag in the document head
 */
function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  if (typeof document === 'undefined') return;

  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Helper to update or create a <link rel="..."> tag in the document head
 */
function setLinkRel(rel: string, href: string) {
  if (typeof document === 'undefined') return;

  let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Updates or injects dynamic JSON-LD structured data for Google & Bing Search Engines
 */
function setJsonLdStructuredData(jsonLdObject: object | null) {
  if (typeof document === 'undefined') return;

  const scriptId = 'promtai-dynamic-seo-ldjson';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;

  if (!jsonLdObject) {
    if (script) script.remove();
    return;
  }

  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(jsonLdObject, null, 2);
}

/**
 * Default SEO parameters
 */
const DEFAULT_SEO = {
  en: {
    title: 'promtai - Reverse Engineer Any Codebase or Website Into an AI Prompt',
    description: 'Convert any GitHub repository or website URL into a complete, structured system prompt for Cursor, Claude, ChatGPT, or Windsurf. 100% free, client-side, unlimited.',
    keywords: 'promtai, GitHub to Prompt, Codebase to Prompt, Reverse Engineer Code, AI Prompt Generator, Website to Prompt, Cursor Prompt, Claude System Prompt, Bolt.new IDE',
  },
  ar: {
    title: 'promtai - هندسة عكسية لأي كود أو موقع وتحويله لبرومبت ذكاء اصطناعي',
    description: 'حوّل أي مستودع GitHub أو رابط موقع إلى برومبت نظام معماري متكامل لـ Cursor و Claude و Copilot و ChatGPT مجاناً وبدون خوادم.',
    keywords: 'promtai, تحويل كود إلى برومبت, هندسة عكسية للكود, برومبت كيرسور, برومبت كلود, GitHub to Prompt, Cursor Rules, Clean-Room Architecture',
  }
};

/**
 * Dynamically updates document title and meta tags based on the current extracted repository or website
 * to maximize Organic SERP Rankings for specific reverse-engineering & system prompt queries.
 */
export function updateDynamicSeoMetaTags(
  repoData: ExtractedRepoData | null,
  websiteData: ExtractedWebsiteData | null,
  lang: LanguageType = 'en'
) {
  if (typeof document === 'undefined') return;

  const isAr = lang === 'ar';

  // 1. REPO EXTRACTION ACTIVE
  if (repoData) {
    const fullName = `${repoData.owner}/${repoData.repo}`;
    const repoName = repoData.repo;
    const stackStr = repoData.detectedStack.slice(0, 4).join(', ');

    const dynamicTitle = isAr
      ? `${fullName} - الهندسة العكسية وبرومبت المعمارية لـ Cursor و Claude | promtai`
      : `${fullName} - Reverse Engineer AI System Prompt & .cursorrules | promtai`;

    const dynamicDescription = isAr
      ? `استخرج المعمارية النظيفة وبرومبت النظام لـ ${fullName} (${stackStr}). جاهز لـ Cursor و Claude 3.5 Sonnet و Copilot و Windsurf ومخططات Zod مجاناً.`
      : `Generate production-grade clean-room system prompt, .cursorrules, CLAUDE.md, and TypeScript Zod schemas for ${fullName} (${stackStr}). 100% client-side.`;

    const dynamicKeywords = [
      fullName,
      `${repoName} reverse engineer`,
      `${repoName} cursor prompt`,
      `${repoName} claude prompt`,
      `${repoName} cursorrules`,
      `${repoName} system prompt`,
      `${repoName} architecture`,
      `${repoName} prompt generator`,
      `${repoData.owner} ${repoName} prompt`,
      'github to prompt',
      'codebase to prompt',
      'promtai'
    ].join(', ');

    const canonicalUrl = `https://promtai.com/?repo=${encodeURIComponent(fullName)}`;

    // Apply to DOM
    document.title = dynamicTitle;
    setMetaTag('name', 'description', dynamicDescription);
    setMetaTag('name', 'keywords', dynamicKeywords);
    
    // OpenGraph
    setMetaTag('property', 'og:title', dynamicTitle);
    setMetaTag('property', 'og:description', dynamicDescription);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', 'article');

    // Twitter Cards
    setMetaTag('name', 'twitter:title', dynamicTitle);
    setMetaTag('name', 'twitter:description', dynamicDescription);

    // Canonical link
    setLinkRel('canonical', canonicalUrl);

    // Rich JSON-LD Structured Data for Google SERP
    const repoStructuredData = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': `${fullName} Clean-Room Architectural Prompt Specification`,
      'description': dynamicDescription,
      'url': canonicalUrl,
      'author': {
        '@type': 'Organization',
        'name': 'promtai Architecture Core',
        'url': 'https://promtai.com'
      },
      'about': {
        '@type': 'SoftwareSourceCode',
        'name': fullName,
        'codeRepository': `https://github.com/${fullName}`,
        'programmingLanguage': repoData.detectedStack[0] || 'TypeScript'
      },
      'keywords': dynamicKeywords
    };

    setJsonLdStructuredData(repoStructuredData);
    return;
  }

  // 2. WEBSITE EXTRACTION ACTIVE
  if (websiteData) {
    const domain = websiteData.domain;
    const stackStr = websiteData.detectedFrameworks.slice(0, 3).join(', ') || 'Modern Web App';

    const dynamicTitle = isAr
      ? `${domain} - هندسة عكسية لتصميم الموقع وبرومبت الذكاء الاصطناعي | promtai`
      : `${domain} - Reverse Engineer UI Architecture & System Prompt | promtai`;

    const dynamicDescription = isAr
      ? `استخرج توكنز التصميم ومكونات الواجهة ومعمارية ${domain} كبرومبت جاهز لـ Cursor و Claude و v0 مجاناً.`
      : `Extract design tokens, UI component tree, and clean-room system prompt from ${domain} (${stackStr}) for Cursor, Claude 3.5, and v0.`;

    const dynamicKeywords = [
      domain,
      `${domain} reverse engineer`,
      `${domain} clone prompt`,
      `${domain} ui prompt`,
      `${domain} cursorrules`,
      'website to prompt',
      'url to prompt',
      'promtai'
    ].join(', ');

    const canonicalUrl = `https://promtai.com/?url=${encodeURIComponent(websiteData.url)}`;

    // Apply to DOM
    document.title = dynamicTitle;
    setMetaTag('name', 'description', dynamicDescription);
    setMetaTag('name', 'keywords', dynamicKeywords);
    
    // OpenGraph
    setMetaTag('property', 'og:title', dynamicTitle);
    setMetaTag('property', 'og:description', dynamicDescription);
    setMetaTag('property', 'og:url', canonicalUrl);

    // Twitter
    setMetaTag('name', 'twitter:title', dynamicTitle);
    setMetaTag('name', 'twitter:description', dynamicDescription);

    // Canonical link
    setLinkRel('canonical', canonicalUrl);

    // JSON-LD
    const websiteStructuredData = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': `${domain} UI Architecture & Prompt Specification`,
      'description': dynamicDescription,
      'url': canonicalUrl,
      'author': {
        '@type': 'Organization',
        'name': 'promtai Architecture Core',
        'url': 'https://promtai.com'
      }
    };

    setJsonLdStructuredData(websiteStructuredData);
    return;
  }

  // 3. DEFAULT STATE (Reset)
  const defaultMeta = isAr ? DEFAULT_SEO.ar : DEFAULT_SEO.en;
  document.title = defaultMeta.title;
  setMetaTag('name', 'description', defaultMeta.description);
  setMetaTag('name', 'keywords', defaultMeta.keywords);
  setMetaTag('property', 'og:title', defaultMeta.title);
  setMetaTag('property', 'og:description', defaultMeta.description);
  setMetaTag('property', 'og:url', 'https://promtai.com/');
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('name', 'twitter:title', defaultMeta.title);
  setMetaTag('name', 'twitter:description', defaultMeta.description);
  setLinkRel('canonical', 'https://promtai.com/');
  setJsonLdStructuredData(null);
}
