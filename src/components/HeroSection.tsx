import React from 'react';
import { ModeType, LanguageType, SampleRepo } from '../types';
import { translations } from '../utils/translations';
import { SAMPLE_REPOS } from '../utils/reverseEngine';
import { Sparkles, ShieldCheck, History, Image, GitCompare, Globe, Bot, Workflow, Code, Users } from 'lucide-react';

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

export const HeroSection: React.FC<HeroSectionProps> = React.memo(({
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
    <section className="pt-4 sm:pt-6 pb-2 text-center max-w-4xl mx-auto px-2 sm:px-4">
      {/* Clean-Room Guarantee Pill Badge */}
      <div 
        className="inline-flex items-center space-x-2 rtl:space-x-reverse px-3 py-1 bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-full mb-3.5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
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
      <h1 className="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-950 dark:text-white mb-1.5 font-sans">
        {mode === 'codebase' 
          ? t.heroTitle 
          : mode === 'website' 
          ? (lang === 'ar' ? 'حوّل أي موقع إلى برومبت' : 'Reverse website to prompt')
          : mode === 'canvas'
          ? (lang === 'ar' ? 'مصمم مسارات الوكلاء (DAG)' : 'Agent Workflow Canvas (DAG)')
          : mode === 'skills'
          ? (lang === 'ar' ? 'منشئ ومكتبة مهارات الذكاء الاصطناعي' : 'AI Model & Agent Skills Builder')
          : mode === 'screenshot'
          ? (lang === 'ar' ? 'تحويل لقطة الشاشة إلى معمارية' : 'Screenshot-to-Architecture')
          : mode === 'compare'
          ? (lang === 'ar' ? 'مقارنة المعماريات وهندسة الهجين' : 'Architecture Comparison')
          : mode === 'community'
          ? (lang === 'ar' ? 'قوالب المجتمع المعمارية' : 'Community Blueprints')
          : (lang === 'ar' ? 'معرض الأنماط المعمارية' : 'Architecture Gallery')}
      </h1>

      {/* Hero Subtitle */}
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-3.5 font-medium max-w-2xl mx-auto leading-relaxed">
        {mode === 'codebase' 
          ? t.heroSub 
          : mode === 'website' 
          ? (lang === 'ar' ? 'استخرج بنية وتصميم أي موقع إلكتروني إلى برومبت آمن بدون انتهاك حقوق.' : 'Extract clean-room UI design tokens and component hierarchy into AI rules.')
          : mode === 'canvas'
          ? (lang === 'ar' ? 'تصميم خطوط معالجة الوكلاء المتعددين وسلاسل الأدوات بصرياً مع محاكي فوري وتصدير لكافة الأطر.' : 'Compose autonomous multi-agent pipelines and tool calling graphs visually with live execution.')
          : mode === 'skills'
          ? (lang === 'ar' ? 'تحويل أي رابط، ملف كود، أو نص إلى مهارة مقننة مع 20 مهارة جاهزة ومحاكي فوري.' : 'Convert any web URL, code file, or text into standardized AI model skills (SKILL.md / Tool Calling).')
          : mode === 'screenshot'
          ? (lang === 'ar' ? 'ارفع صورة أو الصق لقطة شاشة من الحافظة لتحليل الألوان والأزرار والمكونات محلياً.' : 'Upload or paste any UI screenshot for client-side design token extraction.')
          : mode === 'compare'
          ? (lang === 'ar' ? 'قارن مستودعين أو تطبيقين جنباً إلى جنب واستخرج برومبت هجين يجمع أفضل ميزاتهما.' : 'Compare two architectures side-by-side and synthesize a unified hybrid AI prompt.')
          : mode === 'community'
          ? (lang === 'ar' ? 'اكتشف وشارك أفضل قوالب البرومبت الهندسية الجاهزة لمختلف أطر العمل ومحركات الذكاء الاصطناعي.' : 'Discover, copy, and publish verified prompt blueprints with full SEO and zero-server cataloging.')
          : (lang === 'ar' ? 'استكشف المعماريات البرمجية المفتوحة بضغطة زر واحدة لتوليد برومبتات فورية.' : 'Explore curated open-source architectural patterns for instant prompt generation.')}
      </p>

      {/* 🌟 Refined, Sleek Services Bar with Crisp Framed Icon Buttons */}
      <div className="w-full max-w-2xl mx-auto bg-slate-50/95 dark:bg-slate-900/95 p-1 sm:p-1.5 border-2 border-slate-900 dark:border-slate-700 rounded-2xl mb-5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
        
        {/* 1. Codebase Tab */}
        <button
          id="service-btn-codebase"
          onClick={() => setMode('codebase')}
          className={`px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 rtl:space-x-reverse ${
            mode === 'codebase'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
          }`}
          title="Codebase Reverse Engineering"
        >
          <div className="w-4 h-4 rounded-md bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
            <Code className="w-2.5 h-2.5 text-blue-600 dark:text-blue-400" />
          </div>
          <span>{t.codebaseTab}</span>
        </button>

        {/* 2. Website URL Tab */}
        <button
          id="service-btn-website"
          onClick={() => setMode('website')}
          className={`px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 rtl:space-x-reverse ${
            mode === 'website'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
          }`}
          title="Website Reverse Engineering"
        >
          <div className="w-4 h-4 rounded-md bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 flex items-center justify-center shrink-0">
            <Globe className="w-2.5 h-2.5 text-cyan-600 dark:text-cyan-400" />
          </div>
          <span>{t.websiteTab}</span>
        </button>

        {/* 3. 🌟 Visual Agent Workflow Canvas Tab */}
        <button
          id="service-btn-canvas"
          onClick={() => setMode('canvas')}
          className={`px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 rtl:space-x-reverse ${
            mode === 'canvas'
              ? 'bg-indigo-600 text-white border-indigo-700 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
              : 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-950 dark:text-indigo-200 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60'
          }`}
          title="Agent DAG Workflow"
        >
          <div className="w-4 h-4 rounded-md bg-indigo-100 dark:bg-indigo-900 border border-indigo-300 dark:border-indigo-700 flex items-center justify-center shrink-0">
            <Workflow className="w-2.5 h-2.5 text-indigo-600 dark:text-indigo-300" />
          </div>
          <span>{t.canvasTab}</span>
          <span className="text-[9px] bg-indigo-500 text-white px-1 py-0.2 rounded font-mono font-bold">
            DAG
          </span>
        </button>

        {/* 4. AI Skills Library Tab */}
        <button
          id="service-btn-skills"
          onClick={() => setMode('skills')}
          className={`px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 rtl:space-x-reverse ${
            mode === 'skills'
              ? 'bg-indigo-600 text-white border-indigo-700 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
          }`}
          title="AI Skills Studio"
        >
          <div className="w-4 h-4 rounded-md bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
            <Bot className="w-2.5 h-2.5 text-blue-600 dark:text-blue-400" />
          </div>
          <span>{t.skillsTab}</span>
          <span className="text-[9px] bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-1 py-0.2 rounded font-mono font-bold">
            20
          </span>
        </button>

        {/* 5. Screenshot UI Tab */}
        <button
          id="service-btn-screenshot"
          onClick={() => setMode('screenshot')}
          className={`px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 rtl:space-x-reverse ${
            mode === 'screenshot'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
          }`}
          title="Screenshot UI Extractor"
        >
          <div className="w-4 h-4 rounded-md bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center shrink-0">
            <Image className="w-2.5 h-2.5 text-amber-600 dark:text-amber-400" />
          </div>
          <span>{t.screenshotTab}</span>
        </button>

        {/* 6. Compare Stacks Tab */}
        <button
          id="service-btn-compare"
          onClick={() => setMode('compare')}
          className={`px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 rtl:space-x-reverse ${
            mode === 'compare'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
          }`}
          title="Compare Architectures"
        >
          <div className="w-4 h-4 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shrink-0">
            <GitCompare className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <span>{t.compareTab}</span>
        </button>

        {/* 7. Community Blueprints Tab */}
        <button
          id="service-btn-community"
          onClick={() => setMode('community')}
          className={`px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 rtl:space-x-reverse ${
            mode === 'community'
              ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
          }`}
          title="Community Blueprints"
        >
          <div className="w-4 h-4 rounded-md bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 flex items-center justify-center shrink-0">
            <Users className="w-2.5 h-2.5 text-purple-600 dark:text-purple-400" />
          </div>
          <span>{t.communityTab}</span>
        </button>
      </div>

      {/* Main Input Box Container (Visible for codebase and website modes) */}
      {(mode === 'codebase' || mode === 'website') && (
        <div className="bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-2xl border-2 border-slate-900 dark:border-slate-700 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] text-left mb-5">
          <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={mode === 'codebase' ? t.inputPlaceholderCodebase : t.inputPlaceholderWebsite}
                className="w-full bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs sm:text-sm p-3 rounded-xl border-2 border-slate-900 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-indigo-500 font-mono tracking-tight"
                dir="ltr"
              />
            </div>

            <button
              onClick={onSubmit}
              disabled={loading || !inputUrl.trim()}
              className={`px-5 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm border-2 border-slate-900 dark:border-slate-700 transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse shrink-0 ${
                loading || !inputUrl.trim()
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 border-slate-300 dark:border-slate-800 cursor-not-allowed'
                  : 'bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(99,102,241,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none'
              }`}
            >
              {loading ? (
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <div className="w-3.5 h-3.5 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                  <span>{t.generating}</span>
                </div>
              ) : (
                <span>{t.getPromptBtn}</span>
              )}
            </button>
          </div>

          {/* Quick Example Repo Chips */}
          <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse flex-wrap gap-y-1">
              <span className="text-slate-500 dark:text-slate-400 font-bold text-[11px]">{t.tryExampleRepos}</span>
              {SAMPLE_REPOS.slice(0, 4).map((repo) => (
                <button
                  key={repo.id}
                  onClick={() => onSelectSampleRepo(repo)}
                  className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-lg border border-slate-300 dark:border-slate-700 transition text-[11px]"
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
});

HeroSection.displayName = 'HeroSection';

