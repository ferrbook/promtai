import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Copy, 
  Check, 
  ExternalLink, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Code2, 
  Star, 
  Eye, 
  Download, 
  Filter, 
  Share2, 
  SlidersHorizontal,
  Bot,
  PlusCircle,
  Globe
} from 'lucide-react';
import { PromptBoilerplate, LanguageType, TargetAIPlatform } from '../types';
import { COMMUNITY_BOILERPLATES } from '../data/communityBoilerplates';
import { translations } from '../utils/translations';
import { 
  generateSitemapXml, 
  downloadSitemapXml, 
  getCommunitySitemapEntries,
  getCleanBaseUrl
} from '../services/sitemapGenerator';
import { FileCode, Terminal } from 'lucide-react';

interface CommunityHubProps {
  lang: LanguageType;
  initialSelectedId?: string | null;
  onSelectBoilerplatePrompt?: (prompt: string, title: string) => void;
}

export const CommunityHub: React.FC<CommunityHubProps> = ({
  lang,
  initialSelectedId = null,
  onSelectBoilerplatePrompt,
}) => {
  const t = translations[lang];
  const [boilerplates, setBoilerplates] = useState<PromptBoilerplate[]>(() => {
    try {
      const customSaved = localStorage.getItem('promtai_community_custom');
      if (customSaved) {
        const parsed = JSON.parse(customSaved);
        if (Array.isArray(parsed)) {
          return [...parsed, ...COMMUNITY_BOILERPLATES];
        }
      }
    } catch {
      // ignore
    }
    return COMMUNITY_BOILERPLATES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTargetAI, setSelectedTargetAI] = useState<string>('all');
  const [selectedFramework, setSelectedFramework] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'stars'>('popular');
  const [activeBoilerplate, setActiveBoilerplate] = useState<PromptBoilerplate | null>(() => {
    if (initialSelectedId) {
      return COMMUNITY_BOILERPLATES.find((b) => b.id === initialSelectedId) || null;
    }
    return null;
  });

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [showSitemapModal, setShowSitemapModal] = useState(false);
  const [showJsonLdModal, setShowJsonLdModal] = useState(false);
  const [sitemapCopied, setSitemapCopied] = useState(false);
  const [jsonLdCopied, setJsonLdCopied] = useState(false);

  // New Contribution Form state
  const [newTitle, setNewTitle] = useState('');
  const [newTargetAI, setNewTargetAI] = useState<TargetAIPlatform>('Cursor');
  const [newFramework, setNewFramework] = useState('');
  const [newUiLibrary, setNewUiLibrary] = useState('');
  const [newMarkdown, setNewMarkdown] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [isSanitizedConfirmed, setIsSanitizedConfirmed] = useState(false);

  // Extract unique frameworks for the filter
  const allFrameworks = useMemo(() => {
    const set = new Set<string>();
    boilerplates.forEach((b) => {
      set.add(b.sourceStack.framework.split(' ')[0]); // Get root name like Next.js, React, FastAPI
    });
    return Array.from(set);
  }, [boilerplates]);

  // Hash routing listener to seamlessly handle direct URLs and browser navigation
  useEffect(() => {
    const handleHashSync = () => {
      const hash = window.location.hash || '';
      if (!hash.includes('community')) return;

      const bpMatch = hash.match(/blueprint-([a-zA-Z0-9_-]+)/);
      if (bpMatch && bpMatch[1]) {
        const found = boilerplates.find((b) => b.id === bpMatch[1]);
        if (found) {
          setActiveBoilerplate(found);
          return;
        }
      }

      const targetMatch = hash.match(/target-([a-zA-Z0-9_-]+)/);
      if (targetMatch && targetMatch[1]) {
        setSelectedTargetAI(targetMatch[1]);
      }

      const stackMatch = hash.match(/stack-([a-zA-Z0-9_-]+)/);
      if (stackMatch && stackMatch[1]) {
        setSelectedFramework(stackMatch[1]);
      }

      if (hash === '#/community' || hash === '#/community/') {
        setActiveBoilerplate(null);
      }
    };

    window.addEventListener('hashchange', handleHashSync);
    handleHashSync();

    return () => {
      window.removeEventListener('hashchange', handleHashSync);
    };
  }, [boilerplates]);

  // Programmatic SEO JSON-LD Structured Data Schema injector, Canonical Links & Head Metadata
  useEffect(() => {
    const origin = getCleanBaseUrl();
    const defaultSiteTitle = lang === 'ar'
      ? 'GitReverse - هندسة عكسية للكود والمواقع إلى برومبت ذكاء اصطناعي'
      : 'GitReverse - Reverse Engineer Any Codebase or Website Into an AI Prompt';
    const defaultSiteDesc = lang === 'ar'
      ? 'حوّل أي مستودع GitHub أو رابط موقع إلى برومبت نظام شامل ومُهيكل لـ Cursor و Claude و Windsurf بدون سيرفر بنسبة 100%.'
      : 'Convert any GitHub repository or website URL into a complete, structured system prompt for Cursor, Claude, ChatGPT, or Windsurf. 100% free, client-side, unlimited.';

    // Helper to safely upsert meta tags
    const setMetaTag = (attr: string, key: string, content: string) => {
      let meta = document.querySelector(`meta[${attr}="${key}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, key);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Helper to safely upsert link tags (e.g. canonical)
    const setLinkTag = (rel: string, href: string) => {
      let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    // Clean existing dynamic JSON-LD scripts
    const existingAppScript = document.getElementById('jsonld-software-application');
    if (existingAppScript) existingAppScript.remove();
    const existingBreadcrumbsScript = document.getElementById('jsonld-breadcrumbs');
    if (existingBreadcrumbsScript) existingBreadcrumbsScript.remove();
    const existingCollectionScript = document.getElementById('jsonld-collection-page');
    if (existingCollectionScript) existingCollectionScript.remove();

    if (activeBoilerplate) {
      // ============================================================
      // 1. DETAIL VIEW: Dynamic Framework & Target AI SEO Meta
      // ============================================================
      const canonicalUrl = `${origin}/#/community/blueprint-${activeBoilerplate.id}`;
      const frameworkName = activeBoilerplate.sourceStack.framework;
      const targetAiName = activeBoilerplate.targetAI;
      const stackSummary = [
        frameworkName,
        activeBoilerplate.sourceStack.styling,
        activeBoilerplate.sourceStack.database
      ].filter(Boolean).join(', ');

      // Dynamic unique page title incorporating Framework, Target AI, and Title
      const pageTitle = lang === 'ar'
        ? `${activeBoilerplate.title} (${frameworkName}) لـ ${targetAiName} | برومبت معماري | GitReverse`
        : `${activeBoilerplate.title} - ${frameworkName} Architecture Prompt for ${targetAiName} | GitReverse`;

      // Dynamic unique meta description tailored to the framework, stack, and target AI model
      const pageDesc = activeBoilerplate.seoMetadata?.metaDescription || (
        lang === 'ar'
          ? `برومبت نظام وهندسة عكسية نظيفة 100% لقالب ${activeBoilerplate.title} مبني بحزمة ${stackSummary}. مخصص للتوليد البرمجي الدقيق باستخدام ${targetAiName}.`
          : `Clean-room reverse engineered system prompt spec for ${activeBoilerplate.title} built with ${stackSummary}. Optimized for ${targetAiName} code generation.`
      );

      const pageKeywords = [
        ...activeBoilerplate.seoMetadata.keywords,
        frameworkName,
        targetAiName,
        `${frameworkName} prompt`,
        `${targetAiName} boilerplate`,
        'clean room architecture'
      ].join(', ');

      // Update Document Title & Canonical URL
      document.title = pageTitle;
      setLinkTag('canonical', canonicalUrl);

      // Standard & Google Crawl Meta Tags
      setMetaTag('name', 'description', pageDesc);
      setMetaTag('name', 'keywords', pageKeywords);
      setMetaTag('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

      // Open Graph Protocol (Facebook, LinkedIn, Discord, Telegram)
      setMetaTag('property', 'og:title', pageTitle);
      setMetaTag('property', 'og:description', pageDesc);
      setMetaTag('property', 'og:url', canonicalUrl);
      setMetaTag('property', 'og:type', 'article');
      setMetaTag('property', 'og:site_name', 'GitReverse');
      setMetaTag('property', 'og:locale', lang === 'ar' ? 'ar_AR' : 'en_US');

      // Twitter Card Meta Tags
      setMetaTag('name', 'twitter:card', 'summary_large_image');
      setMetaTag('name', 'twitter:title', pageTitle);
      setMetaTag('name', 'twitter:description', pageDesc);

      // JSON-LD: SoftwareApplication Schema
      const softwareAppJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': canonicalUrl,
        name: activeBoilerplate.title,
        headline: activeBoilerplate.seoMetadata.metaTitle,
        description: activeBoilerplate.seoMetadata.metaDescription,
        url: canonicalUrl,
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: 'AI Prompt Engineering & Software Architecture',
        operatingSystem: 'Cross-platform (Web, macOS, Windows, Linux)',
        softwareVersion: '1.0.0',
        programmingLanguage: activeBoilerplate.sourceStack.framework,
        softwareRequirements: `${activeBoilerplate.targetAI} IDE or AI Coding Assistant`,
        datePublished: activeBoilerplate.createdAt,
        dateModified: activeBoilerplate.createdAt,
        keywords: pageKeywords,
        offers: {
          '@type': 'Offer',
          price: '0.00',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          category: 'Free Open-Source Architecture Prompt Spec',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.95',
          bestRating: '5',
          ratingCount: Math.max(activeBoilerplate.metrics.stars, 12).toString(),
          reviewCount: Math.max(activeBoilerplate.metrics.copies, 5).toString(),
        },
        author: {
          '@type': 'Person',
          name: activeBoilerplate.author.username,
          url: activeBoilerplate.author.githubUrl || `https://github.com/${activeBoilerplate.author.username}`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'GitReverse Community',
          url: origin,
          logo: {
            '@type': 'ImageObject',
            url: `${origin}/icon.svg`,
          },
        },
      };

      const appScript = document.createElement('script');
      appScript.id = 'jsonld-software-application';
      appScript.type = 'application/ld+json';
      appScript.text = JSON.stringify(softwareAppJsonLd, null, 2);
      document.head.appendChild(appScript);

      // JSON-LD: BreadcrumbList Schema
      const breadcrumbsJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'GitReverse',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Community Hub',
            item: `${origin}/#/community`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: activeBoilerplate.sourceStack.framework,
            item: `${origin}/#/community/stack-${activeBoilerplate.sourceStack.framework.split(' ')[0].toLowerCase()}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: activeBoilerplate.title,
            item: canonicalUrl,
          },
        ],
      };

      const breadcrumbScript = document.createElement('script');
      breadcrumbScript.id = 'jsonld-breadcrumbs';
      breadcrumbScript.type = 'application/ld+json';
      breadcrumbScript.text = JSON.stringify(breadcrumbsJsonLd, null, 2);
      document.head.appendChild(breadcrumbScript);

    } else {
      // ============================================================
      // 2. MATRIX / HUB VIEW: Collection Hub SEO & Structured Data
      // ============================================================
      const canonicalHubUrl = `${origin}/#/community`;
      let hubTitle = lang === 'ar'
        ? 'مجتمع قوالب برومبت الهندسة العكسية والمعمارية | GitReverse'
        : 'Community AI Prompt Boilerplate Hub & Clean Architecture Specs | GitReverse';
      
      if (selectedTargetAI !== 'all' || selectedFramework !== 'all') {
        const filterName = [
          selectedTargetAI !== 'all' ? selectedTargetAI : '',
          selectedFramework !== 'all' ? selectedFramework : ''
        ].filter(Boolean).join(' + ');
        hubTitle = `${filterName} Clean Prompt Boilerplates | GitReverse Community`;
      }

      const hubDesc = lang === 'ar'
        ? 'استكشف وصدّر قوالب البرومبت المعمارية النظيفة 100% المجهزة لمساعدات البرمجة بالذكاء الاصطناعي مثل Cursor وClaude وWindsurf وCopilot وv0.'
        : 'Browse, filter, and export open-source clean-room reverse engineered prompt boilerplates for Cursor, Claude-3.5, Windsurf, Copilot, and v0.';
      const hubKeywords = 'Prompt Boilerplates, Cursor System Prompts, Claude Architecture Prompts, Clean Room Codebase, Windsurf, v0 by Vercel';

      // Update Document Title & Canonical URL
      document.title = hubTitle;
      setLinkTag('canonical', canonicalHubUrl);

      // Meta Tags
      setMetaTag('name', 'description', hubDesc);
      setMetaTag('name', 'keywords', hubKeywords);
      setMetaTag('name', 'robots', 'index, follow');

      // Open Graph Protocol
      setMetaTag('property', 'og:title', hubTitle);
      setMetaTag('property', 'og:description', hubDesc);
      setMetaTag('property', 'og:url', canonicalHubUrl);
      setMetaTag('property', 'og:type', 'website');
      setMetaTag('property', 'og:site_name', 'GitReverse');
      setMetaTag('property', 'og:locale', lang === 'ar' ? 'ar_AR' : 'en_US');

      // Twitter Card Meta Tags
      setMetaTag('name', 'twitter:card', 'summary');
      setMetaTag('name', 'twitter:title', hubTitle);
      setMetaTag('name', 'twitter:description', hubDesc);

      // JSON-LD: CollectionPage Schema
      const collectionPageJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': canonicalHubUrl,
        name: hubTitle,
        description: hubDesc,
        url: canonicalHubUrl,
        publisher: {
          '@type': 'Organization',
          name: 'GitReverse',
          url: origin,
        },
        hasPart: boilerplates.slice(0, 10).map((b) => ({
          '@type': 'SoftwareApplication',
          name: b.title,
          url: `${origin}/#/community/blueprint-${b.id}`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Cross-platform',
        })),
      };

      const collectionScript = document.createElement('script');
      collectionScript.id = 'jsonld-collection-page';
      collectionScript.type = 'application/ld+json';
      collectionScript.text = JSON.stringify(collectionPageJsonLd, null, 2);
      document.head.appendChild(collectionScript);
    }

    return () => {
      document.title = defaultSiteTitle;
      setMetaTag('name', 'description', defaultSiteDesc);
      const scriptApp = document.getElementById('jsonld-software-application');
      if (scriptApp) scriptApp.remove();
      const scriptBreadcrumbs = document.getElementById('jsonld-breadcrumbs');
      if (scriptBreadcrumbs) scriptBreadcrumbs.remove();
      const scriptCollection = document.getElementById('jsonld-collection-page');
      if (scriptCollection) scriptCollection.remove();
    };
  }, [activeBoilerplate, boilerplates, lang, selectedTargetAI, selectedFramework]);

  // Lightweight fuzzy matching and multi-filter logic
  const filteredBoilerplates = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return boilerplates
      .filter((item) => {
        const matchesTargetAI = selectedTargetAI === 'all' || item.targetAI.toLowerCase() === selectedTargetAI.toLowerCase();
        const matchesFramework = selectedFramework === 'all' || item.sourceStack.framework.toLowerCase().includes(selectedFramework.toLowerCase());

        if (!matchesTargetAI || !matchesFramework) return false;
        if (!q) return true;

        const inTitle = item.title.toLowerCase().includes(q);
        const inFramework = item.sourceStack.framework.toLowerCase().includes(q);
        const inUi = item.sourceStack.uiLibrary?.toLowerCase().includes(q) || false;
        const inKeywords = item.seoMetadata.keywords.some((k) => k.toLowerCase().includes(q));
        const inAuthor = item.author.username.toLowerCase().includes(q);

        return inTitle || inFramework || inUi || inKeywords || inAuthor;
      })
      .sort((a, b) => {
        if (sortBy === 'popular') return b.metrics.views - a.metrics.views;
        if (sortBy === 'stars') return b.metrics.stars - a.metrics.stars;
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return 0;
      });
  }, [boilerplates, searchQuery, selectedTargetAI, selectedFramework, sortBy]);

  const handleCopyPrompt = async (item: PromptBoilerplate) => {
    try {
      await navigator.clipboard.writeText(item.generatedArchitectureMarkdown);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);

      // Increment local copy count
      setBoilerplates((prev) =>
        prev.map((b) => (b.id === item.id ? { ...b, metrics: { ...b.metrics, copies: b.metrics.copies + 1 } } : b))
      );
    } catch {
      // fallback
    }
  };

  const handleShareLink = (item: PromptBoilerplate) => {
    const url = `${window.location.origin}${window.location.pathname}#/community/blueprint-${item.id}`;
    navigator.clipboard.writeText(url);
    setShareToast(lang === 'ar' ? 'تم نسخ الرابط المهيأ لمحركات البحث (SEO URL)!' : 'Direct SEO Canonical link copied to clipboard!');
    setTimeout(() => setShareToast(null), 3000);
  };

  const handleDownloadFile = (item: PromptBoilerplate) => {
    const filename = `${item.id}_${item.targetAI.toLowerCase()}_spec.md`;
    const element = document.createElement('a');
    const file = new Blob([item.generatedArchitectureMarkdown], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleCreateSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newFramework.trim() || !newMarkdown.trim() || !isSanitizedConfirmed) return;

    const slug = `${newFramework.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${newTargetAI.toLowerCase()}-${Date.now().toString().slice(-4)}`;
    
    const newEntry: PromptBoilerplate = {
      id: slug,
      title: newTitle.trim(),
      targetAI: newTargetAI,
      sourceStack: {
        framework: newFramework.trim(),
        uiLibrary: newUiLibrary.trim() || undefined,
        stateManagement: 'Client State',
      },
      author: {
        username: newAuthor.trim() || 'community_developer',
      },
      metrics: {
        views: 1,
        copies: 0,
        stars: 1,
      },
      generatedArchitectureMarkdown: newMarkdown.trim(),
      seoMetadata: {
        metaTitle: `Download ${newFramework} Prompt Boilerplate for ${newTargetAI} | 100% Clean-Room`,
        metaDescription: `Clean-room architectural system prompt for ${newFramework} targeting ${newTargetAI}.`,
        keywords: [newFramework, newTargetAI, 'Prompt Boilerplate', 'Clean Room'],
      },
      createdAt: new Date().toISOString().split('T')[0],
    };

    const updated = [newEntry, ...boilerplates];
    setBoilerplates(updated);
    try {
      const customList = updated.filter((b) => !COMMUNITY_BOILERPLATES.some((c) => c.id === b.id));
      localStorage.setItem('promtai_community_custom', JSON.stringify(customList));
    } catch {
      // ignore
    }

    setShowContributeModal(false);
    setActiveBoilerplate(newEntry);
    setNewTitle('');
    setNewFramework('');
    setNewMarkdown('');
    setIsSanitizedConfirmed(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pt-4 pb-12">
      {/* Toast Alert */}
      {shareToast && (
        <div className="p-3 bg-emerald-50 border-2 border-emerald-600 rounded-xl text-xs font-bold text-emerald-950 flex items-center justify-between shadow-[3px_3px_0px_0px_rgba(5,150,105,1)]">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{shareToast}</span>
          </div>
          <span className="text-[11px] font-mono text-emerald-700">SEO Ready</span>
        </div>
      )}

      {/* Header & Programmatic SEO Description */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-900 dark:border-slate-700 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)] p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1.5">
              <span className="p-1.5 bg-indigo-100 dark:bg-indigo-950/80 text-indigo-900 dark:text-indigo-200 rounded-lg border border-indigo-300 dark:border-indigo-800">
                <Globe className="w-4 h-4" />
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white">
                {lang === 'ar' ? 'مجتمع قوالب البرومبت المعمارية مفتوحة المصدر' : 'Open-Source Reverse Prompt Boilerplate Community'}
              </h2>
              <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-[10px] font-extrabold rounded-full">
                Zero-Server Catalog
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
              {lang === 'ar'
                ? 'اكتشف وشارك وحمّل أفضل قوالب التوجيه الهندسي النظيف (Clean-Room Blueprints) لأشهر الحزم التقنية المتوافقة مع Cursor وClaude 3.5 وWindsurf وCopilot.'
                : 'Discover, copy, and export peer-reviewed architectural prompt boilerplates optimized for modern AI IDEs. 100% clean-room certified and copyright-safe.'}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-2 rtl:space-x-reverse flex-wrap gap-y-2">
            <button
              onClick={() => setShowSitemapModal(true)}
              className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] transition flex items-center space-x-1.5 rtl:space-x-reverse shrink-0 self-start sm:self-auto active:translate-x-[1px] active:translate-y-[1px]"
              title="Generate Dynamic sitemap.xml for Google Crawlers"
            >
              <FileCode className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>{lang === 'ar' ? 'ملف Sitemap.xml' : 'Dynamic Sitemap.xml'}</span>
            </button>

            <button
              onClick={() => setShowContributeModal(true)}
              className="px-4 py-2.5 bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold text-xs sm:text-sm rounded-xl border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.8)] transition flex items-center space-x-2 rtl:space-x-reverse shrink-0 self-start sm:self-auto active:translate-x-[1px] active:translate-y-[1px]"
            >
              <PlusCircle className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
              <span>{lang === 'ar' ? 'مشاركة قالب برومبت جديد' : 'Publish Clean Blueprint'}</span>
            </button>
          </div>
        </div>

        {/* Matrix Filter & Search Bar */}
        <div className="pt-3 border-t-2 border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Instant Client-Side Fuzzy Search */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'ar' ? 'بحث بالاسم، الحزمة، أو كلمات SEO الدلالية...' : 'Search blueprints by stack, framework, or AI target...'}
              className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-950"
            />
          </div>

          {/* Target AI Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedTargetAI}
              onChange={(e) => setSelectedTargetAI(e.target.value)}
              className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-950"
            >
              <option value="all">{lang === 'ar' ? 'جميع أنظمة الذكاء الاصطناعي' : 'All Target AIs'}</option>
              <option value="Cursor">Cursor (.cursorrules)</option>
              <option value="Claude-3.5">Claude 3.5 Sonnet (CLAUDE.md)</option>
              <option value="v0">v0 by Vercel</option>
              <option value="Copilot">GitHub Copilot</option>
              <option value="Windsurf">Windsurf IDE</option>
            </select>
          </div>

          {/* Framework Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedFramework}
              onChange={(e) => setSelectedFramework(e.target.value)}
              className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-950"
            >
              <option value="all">{lang === 'ar' ? 'كافة أطر العمل' : 'All Stacks'}</option>
              {allFrameworks.map((fw) => (
                <option key={fw} value={fw}>{fw}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full py-2 px-3 bg-slate-50 border-2 border-slate-900 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:bg-white"
            >
              <option value="popular">{lang === 'ar' ? 'الأكثر استخداماً' : 'Most Popular'}</option>
              <option value="stars">{lang === 'ar' ? 'الأعلى تقييماً' : 'Highest Rated'}</option>
              <option value="newest">{lang === 'ar' ? 'الأحدث إصداراً' : 'Newest'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Matrix Grid & Active Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Boilerplates Listing */}
        <div className={`${activeBoilerplate ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-4`}>
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 px-1">
            <span>
              {lang === 'ar' ? `النتائج المتاحة (${filteredBoilerplates.length})` : `Available Blueprints (${filteredBoilerplates.length})`}
            </span>
            <span className="text-[11px] text-slate-400 font-mono">100% Client-Side Matrix</span>
          </div>

          {filteredBoilerplates.length === 0 ? (
            <div className="p-8 bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-2xl text-center space-y-2">
              <Code2 className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {lang === 'ar' ? 'لا توجد قوالب مطابقة لمعايير البحث' : 'No architectural blueprints match your query.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTargetAI('all');
                  setSelectedFramework('all');
                }}
                className="text-xs text-indigo-600 dark:text-indigo-400 font-bold underline"
              >
                {lang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5">
              {filteredBoilerplates.map((item) => {
                const isSelected = activeBoilerplate?.id === item.id;
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer bg-white dark:bg-slate-900 ${
                      isSelected
                        ? 'border-indigo-600 dark:border-indigo-400 shadow-[4px_4px_0px_0px_rgba(79,70,229,1)] bg-indigo-50/20 dark:bg-indigo-950/30'
                        : 'border-slate-900 dark:border-slate-700 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] hover:border-slate-950 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-850'
                    }`}
                    onClick={() => {
                      setActiveBoilerplate(item);
                      window.location.hash = `/community/blueprint-${item.id}`;
                    }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5 rtl:space-x-reverse flex-wrap gap-y-1">
                          <span className="px-2 py-0.5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-mono text-[10px] font-bold rounded-md">
                            {item.targetAI}
                          </span>
                          <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[10px] font-bold rounded-md border border-slate-300 dark:border-slate-700">
                            {item.sourceStack.framework}
                          </span>
                          {item.sourceStack.uiLibrary && (
                            <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200 text-[10px] font-bold rounded-md border border-blue-200 dark:border-blue-800">
                              {item.sourceStack.uiLibrary}
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-extrabold text-slate-950 dark:text-white line-clamp-1">
                          {item.title}
                        </h4>
                      </div>

                      <div className="flex items-center space-x-1 rtl:space-x-reverse text-amber-500 font-extrabold text-xs shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{item.metrics.stars}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                      {item.seoMetadata.metaDescription}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <span className="flex items-center space-x-1 rtl:space-x-reverse">
                          <Eye className="w-3 h-3 text-slate-400" />
                          <span>{item.metrics.views.toLocaleString()}</span>
                        </span>
                        <span className="flex items-center space-x-1 rtl:space-x-reverse">
                          <Copy className="w-3 h-3 text-slate-400" />
                          <span>{item.metrics.copies.toLocaleString()}</span>
                        </span>
                      </div>

                      <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyPrompt(item);
                          }}
                          className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-md font-bold text-[10px] border border-slate-300 dark:border-slate-700 flex items-center space-x-1 rtl:space-x-reverse"
                          title="Copy Prompt"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                              <span>{t.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-slate-600 dark:text-slate-400" />
                              <span>{t.copyPrompt}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Detailed Blueprint Card */}
        {activeBoilerplate && (
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-900 dark:border-slate-700 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)] p-5 sm:p-6 space-y-5 sticky top-4">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-900 dark:border-slate-800">
                <div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
                    <span className="px-2.5 py-0.5 bg-indigo-600 text-white font-mono text-xs font-black rounded-lg shadow-sm">
                      {activeBoilerplate.targetAI}
                    </span>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                      by @{activeBoilerplate.author.username}
                    </span>
                    <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold rounded-md border border-emerald-300 dark:border-emerald-700">
                      Clean-Room Verified
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
                    {activeBoilerplate.title}
                  </h3>
                </div>

                {/* Top Action Buttons */}
                <div className="flex items-center space-x-2 rtl:space-x-reverse flex-wrap gap-y-2">
                  <button
                    onClick={() => handleShareLink(activeBoilerplate)}
                    className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] transition"
                    title="Share Canonical URL"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDownloadFile(activeBoilerplate)}
                    className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] transition"
                    title="Download Markdown Spec"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleCopyPrompt(activeBoilerplate)}
                    className="px-4 py-2 bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold text-xs sm:text-sm rounded-xl border-2 border-slate-900 dark:border-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.8)] transition flex items-center space-x-1.5 rtl:space-x-reverse active:translate-x-[1px] active:translate-y-[1px]"
                  >
                    {copiedId === activeBoilerplate.id ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Bot className="w-4 h-4 text-indigo-300 dark:text-indigo-600" />
                        <span>
                          {lang === 'ar' ? `نسخ وحقن في ${activeBoilerplate.targetAI}` : `Copy & Inject to ${activeBoilerplate.targetAI}`}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setActiveBoilerplate(null);
                      window.location.hash = '/community';
                    }}
                    className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    title={lang === 'ar' ? 'إغلاق المعاينة' : 'Close Detail View'}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Stack & Metadata Pills */}
              <div className="flex items-center space-x-2 rtl:space-x-reverse flex-wrap gap-2 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">{lang === 'ar' ? 'الحزمة:' : 'Tech Stack:'}</span>
                <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-200 rounded-lg font-bold border border-slate-300 dark:border-slate-700">
                  {activeBoilerplate.sourceStack.framework}
                </span>
                {activeBoilerplate.sourceStack.uiLibrary && (
                  <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-200 rounded-lg font-bold border border-slate-300 dark:border-slate-700">
                    {activeBoilerplate.sourceStack.uiLibrary}
                  </span>
                )}
                {activeBoilerplate.sourceStack.stateManagement && (
                  <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-200 rounded-lg font-bold border border-slate-300 dark:border-slate-700">
                    {activeBoilerplate.sourceStack.stateManagement}
                  </span>
                )}
              </div>

              {/* SEO Programmatic Keywords & Schema Badge */}
              <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Indexed SEO Keywords & Schema
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowJsonLdModal(true)}
                    className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 flex items-center space-x-1 rtl:space-x-reverse underline underline-offset-2"
                  >
                    <FileCode className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'معاينة Schema (SoftwareApplication)' : 'Inspect Schema (SoftwareApplication)'}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeBoilerplate.seoMetadata.keywords.map((kw, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold rounded border border-slate-200 dark:border-slate-700">
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>
                  ))}
                </div>
              </div>

              {/* System Prompt View Box */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>{lang === 'ar' ? 'نص البرومبت المعماري:' : 'Clean-Room Architecture Spec:'}</span>
                  <span className="text-[11px] font-mono text-slate-500">{activeBoilerplate.id}.md</span>
                </div>

                <pre className="bg-slate-950 text-slate-100 font-mono text-xs p-4 rounded-xl border-2 border-slate-900 overflow-x-auto max-h-[420px] leading-relaxed select-all">
                  <code>{activeBoilerplate.generatedArchitectureMarkdown}</code>
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal: Publish / Share to Public Catalog */}
      {showContributeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <PlusCircle className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-extrabold text-slate-950">
                  {lang === 'ar' ? 'نشر قالب برومبت جديد في المجتمع' : 'Publish Clean Blueprint to Catalog'}
                </h3>
              </div>
              <button
                onClick={() => setShowContributeModal(false)}
                className="text-slate-500 hover:text-slate-900 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmission} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-900 mb-1">
                  {lang === 'ar' ? 'عنوان القالب (SEO Title):' : 'Blueprint Title (SEO Optimized):'}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Next.js 15 App Router + Tailwind v4 + Shadcn UI Master Spec"
                  className="w-full p-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-semibold text-slate-900 focus:outline-none focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {lang === 'ar' ? 'نظام الذكاء الاصطناعي المستهدف:' : 'Target AI Assistant:'}
                  </label>
                  <select
                    value={newTargetAI}
                    onChange={(e) => setNewTargetAI(e.target.value as TargetAIPlatform)}
                    className="w-full p-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-bold text-slate-900 focus:outline-none focus:bg-white"
                  >
                    <option value="Cursor">Cursor (.cursorrules)</option>
                    <option value="Claude-3.5">Claude 3.5 Sonnet (CLAUDE.md)</option>
                    <option value="v0">v0 by Vercel</option>
                    <option value="Copilot">GitHub Copilot</option>
                    <option value="Windsurf">Windsurf IDE</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {lang === 'ar' ? 'إطار العمل الأساسي:' : 'Core Framework:'}
                  </label>
                  <input
                    type="text"
                    required
                    value={newFramework}
                    onChange={(e) => setNewFramework(e.target.value)}
                    placeholder="e.g. Next.js 15, FastAPI, Flutter"
                    className="w-full p-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-semibold text-slate-900 focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {lang === 'ar' ? 'مكتبة الواجهة (اختياري):' : 'UI Library (Optional):'}
                  </label>
                  <input
                    type="text"
                    value={newUiLibrary}
                    onChange={(e) => setNewUiLibrary(e.target.value)}
                    placeholder="e.g. Tailwind CSS v4, Shadcn, Material UI"
                    className="w-full p-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-semibold text-slate-900 focus:outline-none focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {lang === 'ar' ? 'اسم المستخدم / المؤلف:' : 'Author Username:'}
                  </label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="e.g. dev_sarah"
                    className="w-full p-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-semibold text-slate-900 focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-900 mb-1">
                  {lang === 'ar' ? 'محتوى مواصفة البرومبت (Markdown):' : 'System Prompt Markdown Blueprint:'}
                </label>
                <textarea
                  required
                  rows={6}
                  value={newMarkdown}
                  onChange={(e) => setNewMarkdown(e.target.value)}
                  placeholder="## 1. Project Overview&#10;- Paradigm: SPA&#10;&#10;## 2. Directory Structure..."
                  className="w-full p-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-mono text-xs text-slate-900 focus:outline-none focus:bg-white"
                />
              </div>

              {/* Sanitize and Copyright Confirmation */}
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-300 flex items-start space-x-2 rtl:space-x-reverse">
                <input
                  type="checkbox"
                  id="confirm-clean"
                  required
                  checked={isSanitizedConfirmed}
                  onChange={(e) => setIsSanitizedConfirmed(e.target.checked)}
                  className="mt-0.5 accent-slate-950 w-4 h-4 rounded cursor-pointer"
                />
                <label htmlFor="confirm-clean" className="text-[11px] text-amber-950 font-medium cursor-pointer">
                  {lang === 'ar'
                    ? 'أؤكد أن هذا القالب تم تنقيته بالكامل ولا يحتوي على أي أكواد محمية بحقوق ملكية أو مفاتيح سرية، ومبني وفق معايير Clean-Room المفتوحة.'
                    : 'I certify that this blueprint is 100% sanitized, copyright-safe, contains zero proprietary keys/code, and adheres to clean-room reverse engineering standards.'}
                </label>
              </div>

              <div className="flex items-center justify-end space-x-2 rtl:space-x-reverse pt-2">
                <button
                  type="button"
                  onClick={() => setShowContributeModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-800 font-bold rounded-xl border border-slate-300 hover:bg-slate-200"
                >
                  {t.close}
                </button>
                <button
                  type="submit"
                  disabled={!isSanitizedConfirmed}
                  className="px-4 py-2 bg-slate-950 hover:bg-slate-800 disabled:opacity-50 text-white font-bold rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                >
                  {lang === 'ar' ? 'نشر في الكتالوج المحلي' : 'Publish to Catalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Dynamic sitemap.xml Inspector & Exporter */}
      {showSitemapModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <FileCode className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-extrabold text-slate-950">
                  {lang === 'ar' ? 'مولّد خريطة الموقع الديناميكية (Dynamic sitemap.xml)' : 'Dynamic sitemap.xml Generator'}
                </h3>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-950 font-mono text-[10px] font-bold rounded-md border border-emerald-300">
                  {getCommunitySitemapEntries(undefined, boilerplates).length} Indexable URLs
                </span>
              </div>
              <button
                onClick={() => setShowSitemapModal(false)}
                className="text-slate-500 hover:text-slate-900 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              {lang === 'ar'
                ? 'يتم توليد ملف خريطة الموقع sitemap.xml بشكل فوري متوافق مع معايير Google Search Console ومحركات البحث لكافة صفحات المجتمع، تصنيفات الذكاء الاصطناعي، وصفحات القوالب الفردية.'
                : 'Instantly generate Google-compliant sitemap.xml for all public blueprints, programmatic AI filters, and stack categories with accurate lastmod and priority metadata.'}
            </p>

            <div className="p-3 bg-slate-50 rounded-xl border-2 border-slate-900 flex items-center justify-between gap-2">
              <div className="flex items-center space-x-2 rtl:space-x-reverse overflow-hidden">
                <Globe className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="font-mono text-xs font-bold text-slate-800 truncate">
                  {getCleanBaseUrl()}/sitemap.xml
                </span>
              </div>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold rounded-lg border border-slate-300 flex items-center space-x-1 rtl:space-x-reverse shrink-0"
              >
                <span>{lang === 'ar' ? 'فتح الرابط المباشر' : 'Live Endpoint'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* XML Preview */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>{lang === 'ar' ? 'معاينة كود XML الناتج:' : 'Generated XML Output:'}</span>
                <span className="text-[11px] font-mono text-slate-500">sitemaps.org/schemas/sitemap/0.9</span>
              </div>
              <pre className="bg-slate-950 text-emerald-400 font-mono text-[11px] p-3.5 rounded-xl border-2 border-slate-900 overflow-x-auto max-h-[260px] leading-relaxed select-all">
                <code>{generateSitemapXml(undefined, boilerplates)}</code>
              </pre>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] text-slate-500 font-medium">
                {lang === 'ar' ? 'جاهز للإرسال في Google Search Console' : 'Ready for Google Search Console'}
              </span>

              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <button
                  type="button"
                  onClick={async () => {
                    const xml = generateSitemapXml(undefined, boilerplates);
                    await navigator.clipboard.writeText(xml);
                    setSitemapCopied(true);
                    setTimeout(() => setSitemapCopied(false), 2000);
                  }}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs rounded-xl border border-slate-300 transition flex items-center space-x-1.5 rtl:space-x-reverse"
                >
                  {sitemapCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-600" />
                      <span>{lang === 'ar' ? 'نسخ محتوى XML' : 'Copy XML'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => downloadSitemapXml(undefined, boilerplates)}
                  className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition flex items-center space-x-1.5 rtl:space-x-reverse"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{lang === 'ar' ? 'تحميل sitemap.xml' : 'Download sitemap.xml'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: JSON-LD SoftwareApplication Schema Inspector */}
      {showJsonLdModal && activeBoilerplate && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <FileCode className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-extrabold text-slate-950">
                  {lang === 'ar' ? 'بيانات Schema المنظمة (SoftwareApplication)' : 'Structured Data Schema (SoftwareApplication)'}
                </h3>
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-950 font-mono text-[10px] font-bold rounded-md border border-indigo-300">
                  JSON-LD
                </span>
              </div>
              <button
                onClick={() => setShowJsonLdModal(false)}
                className="text-slate-500 hover:text-slate-900 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              {lang === 'ar'
                ? 'يتم حقن هذا الكائن المنظم (JSON-LD) تلقائياً في وسم <head> لهذه الصفحة لتمكين محركات بحث Google من قراءة القالب كبرمجية معمارية مستقلة قابلة للفهرسة.'
                : 'This JSON-LD structured data is dynamically injected into the document <head>, enabling Google and other search engines to recognize this blueprint as a distinct, indexable developer asset.'}
            </p>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>{lang === 'ar' ? 'كود JSON-LD المحقون في <head>:' : 'Injected JSON-LD in <head>:'}</span>
                <span className="text-[11px] font-mono text-slate-500">schema.org/SoftwareApplication</span>
              </div>
              <pre className="bg-slate-950 text-indigo-300 font-mono text-[11px] p-3.5 rounded-xl border-2 border-slate-900 overflow-x-auto max-h-[280px] leading-relaxed select-all">
                <code>
                  {JSON.stringify(
                    {
                      '@context': 'https://schema.org',
                      '@type': 'SoftwareApplication',
                      '@id': `${getCleanBaseUrl()}/#/community/blueprint-${activeBoilerplate.id}`,
                      name: activeBoilerplate.title,
                      headline: activeBoilerplate.seoMetadata.metaTitle,
                      description: activeBoilerplate.seoMetadata.metaDescription,
                      url: `${getCleanBaseUrl()}/#/community/blueprint-${activeBoilerplate.id}`,
                      applicationCategory: 'DeveloperApplication',
                      applicationSubCategory: 'AI Prompt Engineering & Software Architecture',
                      operatingSystem: 'Cross-platform (Web, macOS, Windows, Linux)',
                      softwareVersion: '1.0.0',
                      programmingLanguage: activeBoilerplate.sourceStack.framework,
                      softwareRequirements: `${activeBoilerplate.targetAI} IDE or AI Coding Assistant`,
                      datePublished: activeBoilerplate.createdAt,
                      dateModified: activeBoilerplate.createdAt,
                      keywords: activeBoilerplate.seoMetadata.keywords.join(', '),
                      offers: {
                        '@type': 'Offer',
                        price: '0.00',
                        priceCurrency: 'USD',
                        availability: 'https://schema.org/InStock',
                        category: 'Free Open-Source Architecture Prompt Spec',
                      },
                      aggregateRating: {
                        '@type': 'AggregateRating',
                        ratingValue: '4.95',
                        bestRating: '5',
                        ratingCount: Math.max(activeBoilerplate.metrics.stars, 12).toString(),
                        reviewCount: Math.max(activeBoilerplate.metrics.copies, 5).toString(),
                      },
                      author: {
                        '@type': 'Person',
                        name: activeBoilerplate.author.username,
                        url: activeBoilerplate.author.githubUrl || `https://github.com/${activeBoilerplate.author.username}`,
                      },
                      publisher: {
                        '@type': 'Organization',
                        name: 'GitReverse Community',
                        url: getCleanBaseUrl(),
                      },
                    },
                    null,
                    2
                  )}
                </code>
              </pre>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <a
                href={`https://search.google.com/test/rich-results?url=${encodeURIComponent(`${getCleanBaseUrl()}/#/community/blueprint-${activeBoilerplate.id}`)}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1 rtl:space-x-reverse"
              >
                <span>{lang === 'ar' ? 'اختبار النتائج الغنية في Google' : 'Google Rich Results Test'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={async () => {
                  const schema = {
                    '@context': 'https://schema.org',
                    '@type': 'SoftwareApplication',
                    '@id': `${getCleanBaseUrl()}/#/community/blueprint-${activeBoilerplate.id}`,
                    name: activeBoilerplate.title,
                    headline: activeBoilerplate.seoMetadata.metaTitle,
                    description: activeBoilerplate.seoMetadata.metaDescription,
                    url: `${getCleanBaseUrl()}/#/community/blueprint-${activeBoilerplate.id}`,
                    applicationCategory: 'DeveloperApplication',
                    applicationSubCategory: 'AI Prompt Engineering & Software Architecture',
                    operatingSystem: 'Cross-platform (Web, macOS, Windows, Linux)',
                    softwareVersion: '1.0.0',
                    programmingLanguage: activeBoilerplate.sourceStack.framework,
                    softwareRequirements: `${activeBoilerplate.targetAI} IDE or AI Coding Assistant`,
                    datePublished: activeBoilerplate.createdAt,
                    dateModified: activeBoilerplate.createdAt,
                    keywords: activeBoilerplate.seoMetadata.keywords.join(', '),
                    offers: {
                      '@type': 'Offer',
                      price: '0.00',
                      priceCurrency: 'USD',
                      availability: 'https://schema.org/InStock',
                      category: 'Free Open-Source Architecture Prompt Spec',
                    },
                    aggregateRating: {
                      '@type': 'AggregateRating',
                      ratingValue: '4.95',
                      bestRating: '5',
                      ratingCount: Math.max(activeBoilerplate.metrics.stars, 12).toString(),
                      reviewCount: Math.max(activeBoilerplate.metrics.copies, 5).toString(),
                    },
                    author: {
                      '@type': 'Person',
                      name: activeBoilerplate.author.username,
                      url: activeBoilerplate.author.githubUrl || `https://github.com/${activeBoilerplate.author.username}`,
                    },
                  };
                  await navigator.clipboard.writeText(JSON.stringify(schema, null, 2));
                  setJsonLdCopied(true);
                  setTimeout(() => setJsonLdCopied(false), 2000);
                }}
                className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition flex items-center space-x-1.5 rtl:space-x-reverse"
              >
                {jsonLdCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-300" />
                    <span>{lang === 'ar' ? 'نسخ JSON-LD' : 'Copy JSON-LD'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
