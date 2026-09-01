import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PromptOutputView } from './components/PromptOutputView';
import { ArchitectureGallery } from './components/ArchitectureGallery';
import { ScreenshotUploader } from './components/ScreenshotUploader';
import { ArchitectureComparison } from './components/ArchitectureComparison';
import { CommunityHub } from './components/CommunityHub';
import { SkillBuilderView } from './components/SkillBuilderView';
import { AgentWorkflowCanvas } from './components/AgentWorkflowCanvas';
import { HostingerBanner } from './components/HostingerBanner';
import { OfflineIndicator } from './components/OfflineIndicator';
import { LegalModal } from './components/LegalModal';
import { QuickSettingsModal } from './components/QuickSettingsModal';
import { InstallAppModal } from './components/InstallAppModal';
import { RunLocalModal } from './components/RunLocalModal';
import { Footer } from './components/Footer';
import { 
  ModeType, 
  LanguageType, 
  ThemeType,
  LegalModalType, 
  ExtractedRepoData, 
  ExtractedWebsiteData,
  TargetStackPreset,
  SampleRepo,
  SavedHistoryItem
} from './types';
import { 
  extractRepoData, 
  extractWebsiteData, 
  decodeShareableUrl 
} from './utils/reverseEngine';
import { updateDynamicSeoMetaTags } from './utils/dynamicMetaTags';
import { AlertCircle } from 'lucide-react';

const LANGUAGE_STORAGE_KEY = 'promtai_language';
const THEME_STORAGE_KEY = 'promtai_theme';

export default function App() {
  // 1. Language State with Auto Device Detection & LocalStorage Persistence
  const [lang, setLang] = useState<LanguageType>(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (savedLang === 'ar' || savedLang === 'en') {
          return savedLang as LanguageType;
        }
        // Auto-detect user device language
        const userNavLang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
        if (userNavLang.startsWith('ar')) {
          return 'ar';
        }
      } catch {
        // ignore fallback
      }
    }
    return 'en';
  });

  // 2. Dark/Light/System Theme State with Persistence & System Matcher
  const [theme, setTheme] = useState<ThemeType>(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme === 'dark' || savedTheme === 'light' || savedTheme === 'system') {
          return savedTheme as ThemeType;
        }
      } catch {
        // ignore fallback
      }
    }
    return 'system';
  });

  const [mode, setMode] = useState<ModeType>('codebase');
  const [inputUrl, setInputUrl] = useState('');
  const [targetStack, setTargetStack] = useState<TargetStackPreset>('original');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [repoData, setRepoData] = useState<ExtractedRepoData | null>(null);
  const [websiteData, setWebsiteData] = useState<ExtractedWebsiteData | null>(null);

  const [legalModalType, setLegalModalType] = useState<LegalModalType>(null);
  const [communitySelectedId, setCommunitySelectedId] = useState<string | null>(null);

  // 3. PWA Deferred Prompt Handler (Android, Chrome, Edge, Tablet, Desktop)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  // Theme Synchronizer: updates <html> dark class & responds to system changes
  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      if (theme === 'dark') {
        root.classList.add('dark');
      } else if (theme === 'light') {
        root.classList.remove('dark');
      } else {
        // System preference
        if (mediaQuery.matches) {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
      }
    };

    applyTheme();

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }

    const handleChange = () => {
      if (theme === 'system') {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  // Set page title & direction when language changes, and persist to localStorage
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Dynamic SEO Meta Tags & SERP Structured Data Updater (Reacts to repoData, websiteData, & lang)
  useEffect(() => {
    updateDynamicSeoMetaTags(repoData, websiteData, lang);
  }, [repoData, websiteData, lang]);

  // Check URL Hash & Query on initial mount for zero-server shared state
  useEffect(() => {
    try {
      const hash = (window.location.hash || '').toLowerCase();
      if (hash.includes('canvas') || hash.includes('workflow')) {
        setMode('canvas');
        return;
      }
      if (hash.includes('skills')) {
        setMode('skills');
        return;
      }
      if (hash.includes('screenshot')) {
        setMode('screenshot');
        return;
      }
      if (hash.includes('compare')) {
        setMode('compare');
        return;
      }
      if (hash.includes('gallery')) {
        setMode('gallery');
        return;
      }
      if (hash.includes('community')) {
        setMode('community');
        const match = hash.match(/blueprint-([a-zA-Z0-9_-]+)/);
        if (match && match[1]) {
          setCommunitySelectedId(match[1]);
        }
        return;
      }

      // Legal & Tool Modals via hash routing
      const modalKeys: LegalModalType[] = [
        'features', 'run-local', 'install-app', 'extension', 'sandbox',
        'guide', 'sitemap', 'cleanroom', 'faq', 'about', 'privacy', 'terms', 'license'
      ];
      for (const key of modalKeys) {
        if (key && hash.includes(key)) {
          setLegalModalType(key);
          break;
        }
      }

      const parsedShare = decodeShareableUrl(window.location.href);
      if (parsedShare && parsedShare.url) {
        setInputUrl(parsedShare.url);
        if (parsedShare.stack) setTargetStack(parsedShare.stack);
        if (parsedShare.url.includes('github.com')) {
          setMode('codebase');
        } else {
          setMode('website');
        }
        handleSubmit(parsedShare.url, parsedShare.stack || 'original');
        return;
      }

      // Check query param ?repo= or ?url=
      const params = new URLSearchParams(window.location.search);
      const queryRepo = params.get('repo');
      const queryUrl = params.get('url');

      if (queryRepo) {
        let repoFullUrl = queryRepo;
        if (!repoFullUrl.startsWith('http')) {
          repoFullUrl = `https://github.com/${queryRepo.replace(/^\/+/, '')}`;
        }
        setInputUrl(repoFullUrl);
        setMode('codebase');
        handleSubmit(repoFullUrl, 'original');
      } else if (queryUrl) {
        setInputUrl(queryUrl);
        if (queryUrl.includes('github.com')) {
          setMode('codebase');
        } else {
          setMode('website');
        }
        handleSubmit(queryUrl, 'original');
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = React.useCallback(async (urlToSubmit = inputUrl, stackOverride = targetStack) => {
    const url = urlToSubmit.trim();
    if (!url) return;
    setLoading(true);
    setErrorMsg(null);
    setRepoData(null);
    setWebsiteData(null);

    try {
      if (mode === 'website' || ((url.startsWith('http://') || url.startsWith('https://')) && !url.includes('github.com'))) {
        const data = await extractWebsiteData(url, stackOverride);
        setWebsiteData(data);
      } else {
        const data = await extractRepoData(url, stackOverride);
        setRepoData(data);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error processing request. Please verify the URL.');
    } finally {
      setLoading(false);
    }
  }, [inputUrl, targetStack, mode]);

  const handleSelectSampleRepo = React.useCallback((repo: SampleRepo) => {
    setInputUrl(repo.url);
    if (repo.url.includes('github.com')) {
      setMode('codebase');
    } else {
      setMode('website');
    }
    handleSubmit(repo.url, targetStack);
  }, [handleSubmit, targetStack]);

  const handleSelectHistoryItem = React.useCallback((item: SavedHistoryItem) => {
    setInputUrl(item.url);
    setMode(item.mode);
    handleSubmit(item.url, targetStack);
  }, [handleSubmit, targetStack]);

  const handleSelectTargetStack = React.useCallback((stack: TargetStackPreset) => {
    setTargetStack(stack);
    if (inputUrl.trim()) {
      handleSubmit(inputUrl, stack);
    }
  }, [handleSubmit, inputUrl]);

  const handleScreenshotExtracted = React.useCallback((data: ExtractedWebsiteData) => {
    setWebsiteData(data);
    setRepoData(null);
    setInputUrl(data.url);
  }, []);

  return (
    <div className={`min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors ${lang === 'ar' ? 'font-tajawal' : ''}`}>
      {/* Clean Consolidated Navbar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        onOpenModal={(modal) => setLegalModalType(modal)}
        deferredPrompt={deferredPrompt}
        mode={mode}
        setMode={setMode}
      />

      {/* Offline Status & Update Notice Banner */}
      <OfflineIndicator lang={lang} />

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <HeroSection
          lang={lang}
          mode={mode}
          setMode={setMode}
          inputUrl={inputUrl}
          setInputUrl={setInputUrl}
          onSubmit={() => handleSubmit()}
          loading={loading}
          onOpenHistory={() => setLegalModalType('history')}
          onSelectSampleRepo={handleSelectSampleRepo}
          onOpenCleanRoomModal={() => setLegalModalType('cleanroom')}
        />

        {/* Error Alert */}
        {errorMsg && (
          <div className="max-w-2xl mx-auto mt-4 p-4 bg-red-50 dark:bg-red-950/40 border-2 border-red-900 dark:border-red-600 rounded-xl text-red-900 dark:text-red-200 text-xs sm:text-sm font-bold flex items-center space-x-2 rtl:space-x-reverse shadow-[3px_3px_0px_0px_rgba(153,27,27,1)]">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600 dark:text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* 1. Visual Agent Workflow Canvas (DAG) */}
        {mode === 'canvas' && (
          <div className="max-w-5xl mx-auto mt-4">
            <AgentWorkflowCanvas lang={lang} />
          </div>
        )}

        {/* 2. Screenshot-to-Architecture View */}
        {mode === 'screenshot' && (
          <div className="max-w-4xl mx-auto mt-4">
            <ScreenshotUploader
              onScreenshotExtracted={handleScreenshotExtracted}
              lang={lang}
            />
          </div>
        )}

        {/* 3. Architecture Comparison View */}
        {mode === 'compare' && (
          <div className="max-w-4xl mx-auto mt-4">
            <ArchitectureComparison lang={lang} />
          </div>
        )}

        {/* 4. Community Boilerplate Matrix Hub */}
        {mode === 'community' && (
          <CommunityHub
            lang={lang}
            initialSelectedId={communitySelectedId}
          />
        )}

        {/* 5. AI Skills Builder & 20 Open-Source Skills Library */}
        {mode === 'skills' && (
          <SkillBuilderView
            lang={lang}
          />
        )}

        {/* 6. Gallery View */}
        {mode === 'gallery' && (
          <ArchitectureGallery
            lang={lang}
            onSelectRepo={handleSelectSampleRepo}
          />
        )}

        {/* 5. Prompt Results View */}
        {(repoData || websiteData) && (
          <PromptOutputView
            lang={lang}
            repoData={repoData}
            websiteData={websiteData}
            onSelectTargetStack={handleSelectTargetStack}
            onOpenCleanRoomModal={() => setLegalModalType('cleanroom')}
            onOpenSandboxModal={() => setLegalModalType('sandbox')}
          />
        )}

        {/* Hostinger & Bolt Affiliate Section */}
        <HostingerBanner lang={lang} />
      </main>

      {/* Unified Quick Settings Hub Modal */}
      {legalModalType === 'quick-settings' && (
        <QuickSettingsModal
          isOpen={true}
          onClose={() => setLegalModalType(null)}
          lang={lang}
          setLang={setLang}
          theme={theme}
          setTheme={setTheme}
          onOpenAction={(action) => {
            if (action === 'install') setLegalModalType('install-app');
            else if (action === 'local') setLegalModalType('run-local');
            else if (action === 'sandbox') setLegalModalType('sandbox');
            else if (action === 'extension') setLegalModalType('extension');
            else if (action === 'history') setLegalModalType('history');
            else if (action === 'cleanroom') setLegalModalType('cleanroom');
          }}
        />
      )}

      {/* Dedicated PWA Multi-Device Install Modal */}
      {legalModalType === 'install-app' && (
        <InstallAppModal
          isOpen={true}
          onClose={() => setLegalModalType(null)}
          lang={lang}
          deferredPrompt={deferredPrompt}
        />
      )}

      {/* Dedicated Run Locally / Standalone App Modal */}
      {legalModalType === 'run-local' && (
        <RunLocalModal
          isOpen={true}
          onClose={() => setLegalModalType(null)}
          lang={lang}
        />
      )}

      {/* Core Legal & Info Modals */}
      <LegalModal
        type={
          legalModalType === 'quick-settings' ||
          legalModalType === 'install-app' ||
          legalModalType === 'run-local'
            ? null
            : legalModalType
        }
        onClose={() => setLegalModalType(null)}
        lang={lang}
        onSelectHistoryItem={handleSelectHistoryItem}
        onNavigate={(modalType) => setLegalModalType(modalType)}
      />

      {/* Footer */}
      <Footer
        lang={lang}
        onOpenLegal={(type) => setLegalModalType(type)}
        onOpenHostinger={() => setLegalModalType('hostinger')}
      />
    </div>
  );
}
