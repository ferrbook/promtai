import React from 'react';
import { ModeType, LanguageType, SampleRepo } from '../types';
import { translations } from '../utils/translations';
import { SAMPLE_REPOS } from '../utils/reverseEngine';
import { Sparkles, ShieldCheck, History, Image, GitCompare, Globe } from 'lucide-react';

interface HeroSectionProps {
  lang: LanguageType;
  mode: ModeType;
  setMode: (m: ModeType) => void;
  inputUrl: string;
  setInputUrl: (val: string) => void;
  onSubmit: () => void;
  loading: boolean;
  onOpenHistory: () => void;
  onSelectSampleRepo: (repo: SampleRepo) => void;
  onOpenCleanRoomModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  mode,
  setMode,
  inputUrl,
  setInputUrl,
  onSubmit,
  loading,
  onOpenHistory,
  onSelectSampleRepo,
  onOpenCleanRoomModal,
}) => {
  const t = translations[lang];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSubmit();
    }
  };

  return (
    <section className="pt-10 sm:pt-14 pb-4 text-center max-w-3xl mx-auto px-4">
      {/* Clean-Room Guarantee Pill Badge */}
      <div 
        className="inline-flex items-center space-x-2 rtl:space-x-reverse px-3.5 py-1.5 bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-full mb-6 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
        onClick={onOpenCleanRoomModal}
      >
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center space-x-1 rtl:space-x-reverse">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 inline" />
          <span>{t.cleanRoomBadge}</span>
          <span className="text-slate-400 font-normal">•</span>
          <span className="text-slate-600 dark:text-slate-400 font-medium">{t.freeBadge}</span>
        </span>
      </div>

      {/* Hero Headline */}
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white mb-3 font-sans">
        {mode === 'codebase' 
          ? t.heroTitle 
          : mode === 'website' 
          ? (lang === 'ar' ? 'حوّل أي موقع إلى برومبت نظيف' : 'Reverse website into a prompt')
          : mode === 'screenshot'
          ? (lang === 'ar' ? 'تحويل لقطات الشاشة إلى معمارية' : 'Screenshot-to-Architecture')
          : mode === 'compare'
          ? (lang === 'ar' ? 'مقارنة المعماريات وهندسة الهجين' : 'Architecture Diff & Hybrid Prompt')
          : mode === 'community'
          ? (lang === 'ar' ? 'مجتمع قوالب البرومبت المفتوحة' : 'Open Prompt Boilerplate Community')
          : (lang === 'ar' ? 'معرض الأنماط المعمارية' : 'Architectural Patterns Gallery')}
      </h1>

      {/* Hero Subtitle */}
      <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-400 mb-8 font-medium max-w-xl mx-auto leading-relaxed">
        {mode === 'codebase' 
          ? t.heroSub 
          : mode === 'website' 
          ? (lang === 'ar' ? 'استخرج بنية وتصميم أي موقع إلكتروني إلى برومبت آمن بدون انتهاك حقوق.' : 'Extract clean-room UI design tokens and component hierarchy into AI rules.')
          : mode === 'screenshot'
          ? (lang === 'ar' ? 'ارفع صورة أو الصق لقطة شاشة من الحافظة لتحليل الألوان والأزرار والمكونات محلياً.' : 'Upload or paste any UI screenshot for 100% client-side canvas-based design token extraction.')
          : mode === 'compare'
          ? (lang === 'ar' ? 'قارن مستودعين أو تطبيقين جنباً إلى جنب واستخرج برومبت هجين يجمع أفضل ميزاتهما.' : 'Compare two architectures side-by-side and synthesize a unified hybrid AI prompt.')
          : mode === 'community'
          ? (lang === 'ar' ? 'اكتشف وشارك أفضل قوالب البرومبت الهندسية الجاهزة لمختلف أطر العمل ومحركات الذكاء الاصطناعي.' : 'Discover, copy, and publish verified prompt blueprints with full SEO and zero-server cataloging.')
          : (lang === 'ar' ? 'استكشف المعماريات البرمجية المفتوحة بضغطة زر واحدة لتوليد برومبتات فورية.' : 'Explore curated open-source architectural patterns for instant prompt generation.')}
      </p>

      {/* Mode Switcher Pill */}
      <div className="inline-flex p-1 bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-xl mb-6 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] flex-wrap justify-center gap-1">
        <button
          onClick={() => setMode('codebase')}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
            mode === 'codebase'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-2 border-slate-900 dark:border-white shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
          }`}
        >
          {t.codebaseTab}
        </button>
        
        <button
          onClick={() => setMode('website')}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
            mode === 'website'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-2 border-slate-900 dark:border-white shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
          }`}
        >
          {t.websiteTab}
        </button>

        <button
          onClick={() => setMode('screenshot')}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center space-x-1 rtl:space-x-reverse ${
            mode === 'screenshot'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-2 border-slate-900 dark:border-white shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
          }`}
        >
          <Image className="w-3.5 h-3.5 text-blue-500" />
          <span>{t.screenshotTab}</span>
        </button>

        <button
          onClick={() => setMode('compare')}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center space-x-1 rtl:space-x-reverse ${
            mode === 'compare'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-2 border-slate-900 dark:border-white shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
          }`}
        >
          <GitCompare className="w-3.5 h-3.5 text-emerald-500" />
          <span>{t.compareTab}</span>
        </button>

        <button
          onClick={() => setMode('community')}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center space-x-1 rtl:space-x-reverse ${
            mode === 'community'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-2 border-slate-900 dark:border-white shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-indigo-500" />
          <span>{t.communityTab}</span>
        </button>
      </div>

      {/* Main Input Box Container (Visible for codebase and website modes) */}
      {(mode === 'codebase' || mode === 'website') && (
        <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border-2 border-slate-900 dark:border-slate-700 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] text-left mb-6">
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={mode === 'codebase' ? t.inputPlaceholderCodebase : t.inputPlaceholderWebsite}
                className="w-full bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs sm:text-base p-3.5 rounded-xl border-2 border-slate-900 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-indigo-500 font-mono tracking-tight"
                dir="ltr"
              />
            </div>

            <button
              onClick={onSubmit}
              disabled={loading || !inputUrl.trim()}
              className={`px-6 py-3.5 rounded-xl font-bold text-xs sm:text-base border-2 border-slate-900 dark:border-slate-700 transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse shrink-0 ${
                loading || !inputUrl.trim()
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 border-slate-300 dark:border-slate-800 cursor-not-allowed'
                  : 'bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(99,102,241,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
              }`}
            >
              {loading ? (
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <div className="w-4 h-4 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                  <span>{t.generating}</span>
                </div>
              ) : (
                <span>{t.getPromptBtn}</span>
              )}
            </button>
          </div>

          {/* Quick Example Repo Chips */}
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse flex-wrap gap-y-1">
              <span className="text-slate-500 dark:text-slate-400 font-bold">{t.tryExampleRepos}</span>
              {SAMPLE_REPOS.slice(0, 4).map((repo) => (
                <button
                  key={repo.id}
                  onClick={() => onSelectSampleRepo(repo)}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-lg border border-slate-300 dark:border-slate-700 transition text-[11px]"
                >
                  {repo.name}
                </button>
              ))}
            </div>

            <button
              onClick={onOpenHistory}
              className="flex items-center space-x-1 rtl:space-x-reverse text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-bold text-[11px] underline underline-offset-2"
            >
              <History className="w-3.5 h-3.5" />
              <span>{t.viewHistory}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
