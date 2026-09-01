import React, { useState, useMemo, useCallback } from 'react';
import { 
  Copy, 
  Check, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  Cpu, 
  ShieldCheck, 
  Terminal, 
  Package, 
  Sliders, 
  CheckCircle2, 
  FileCode, 
  Zap, 
  ChevronDown, 
  ChevronUp,
  Download,
  BookOpen
} from 'lucide-react';
import { LanguageType, MicroContextChunk, MonorepoStructure } from '../types';
import { generateMonorepoMicroChunks } from '../utils/reverseEngine';

interface MicroContextChunkViewProps {
  lang: LanguageType;
  domainTitle: string;
  stack: string[];
  treeFiles: string[];
  initialChunks?: MicroContextChunk[];
  monorepoInfo?: MonorepoStructure;
}

export const MicroContextChunkView: React.FC<MicroContextChunkViewProps> = React.memo(({
  lang,
  domainTitle,
  stack,
  treeFiles,
  initialChunks,
  monorepoInfo,
}) => {
  const isAr = lang === 'ar';

  const defaultSubmodules = useMemo(() => [
    'Core Dashboard Module (/apps/web)',
    'Authentication & Session Guard (/packages/auth)',
    'Shared Data Table & Filters (/packages/ui)',
    'Database Connector & Migrations (/packages/db)',
    'Settings & User Preferences (/apps/web/settings)',
    'Billing & Subscription Workflows (/features/billing)',
  ], []);

  const [selectedSubmodule, setSelectedSubmodule] = useState<string>(defaultSubmodules[0]);
  const [customFeatureInput, setCustomFeatureInput] = useState<string>('');
  const [activeStepTab, setActiveStepTab] = useState<number>(1);
  const [copiedChunkId, setCopiedChunkId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [expandedSteps, setExpandedSteps] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
  });

  // Calculate chunks based on chosen submodule with useMemo for fast rendering & memory efficiency
  const effectiveSubmodule = useMemo(() => {
    return customFeatureInput.trim() || selectedSubmodule;
  }, [customFeatureInput, selectedSubmodule]);

  const chunks = useMemo(() => {
    return generateMonorepoMicroChunks(domainTitle, stack, treeFiles, effectiveSubmodule);
  }, [domainTitle, stack, treeFiles, effectiveSubmodule]);

  const handleCopyChunk = useCallback((chunk: MicroContextChunk) => {
    navigator.clipboard.writeText(chunk.prompt);
    setCopiedChunkId(chunk.id);
    setTimeout(() => setCopiedChunkId(null), 2000);
  }, []);

  const handleCopyAllChunks = useCallback(() => {
    const combined = chunks.map((c) => {
      return `\n\n============================================================================\n${c.phaseTitle.en.toUpperCase()}\n============================================================================\n\n${c.prompt}`;
    }).join('\n\n---\n');

    const header = `# 🏛️ PROMTAI MICRO-CONTEXT CHUNKS FOR MONOREPO: ${domainTitle}\nGenerated via Clean-Room Micro-Context Chunking Engine (https://promtai.com)\nTotal Chunks: 5 | Target Module: ${effectiveSubmodule}\n\n`;

    navigator.clipboard.writeText(header + combined);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  }, [chunks, domainTitle, effectiveSubmodule]);

  const handleDownloadMarkdown = useCallback(() => {
    const combined = chunks.map((c) => {
      return `\n\n============================================================================\n${c.phaseTitle.en.toUpperCase()}\n============================================================================\n\n${c.prompt}`;
    }).join('\n\n---\n');

    const header = `# 🏛️ PROMTAI MICRO-CONTEXT CHUNKS: ${domainTitle}\nGenerated: ${new Date().toISOString()}\nTarget Submodule: ${effectiveSubmodule}\n\n`;
    const blob = new Blob([header + combined], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${domainTitle.replace(/[^a-zA-Z0-9_-]/g, '-')}-micro-chunks.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [chunks, domainTitle, effectiveSubmodule]);

  const toggleStepExpand = useCallback((stepNum: number) => {
    setExpandedSteps(prev => ({
      ...prev,
      [stepNum]: !prev[stepNum]
    }));
  }, []);

  const totalTokens = useMemo(() => {
    return chunks.reduce((acc, c) => acc + c.estimatedTokens, 0);
  }, [chunks]);

  return (
    <div className="space-y-6">
      {/* 1. Header & Monorepo Banner */}
      <div className="p-5 sm:p-6 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-950 border-2 border-indigo-500/30 rounded-2xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span>{isAr ? 'نظام تقسيم السياق للـ Monorepos' : 'Micro-Context Chunking Engine'}</span>
              </span>
              <span className="inline-flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isAr ? 'تخفيض التلوث السياقي 68%' : '68% Context Window Reduction'}</span>
              </span>
              {monorepoInfo?.monorepoTool && (
                <span className="inline-flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  <Package className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{monorepoInfo.monorepoTool}</span>
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-2">
              {isAr ? 'هندسة المشاريع الضخمة عبر التغذية المتسلسلة' : 'Sequential Monorepo Context Chunks'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              {isAr
                ? 'المشاريع الضخمة تفقد دقتها إذا وُضعت في برومبت واحد. يقسم المحرك المعمارية إلى 5 جزئيات سياقية متسلسلة: البرومبت الأول يهيئ عقل النموذج لمعمارية الـ Core، والبرومبتات اللاحقة تحقن منطق الميزة المطلوبة فقط بدقة 100%.'
                : 'Massive codebases degrade when crammed into a single context window. This engine decomposes architecture into 5 clean, sequential chunks: primes the core mental model first, then isolates data, state, and target features.'}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <button
              onClick={handleCopyAllChunks}
              className="w-full sm:w-auto px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center space-x-1.5 rtl:space-x-reverse border border-indigo-400/40"
            >
              {copiedAll ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              <span>{copiedAll ? (isAr ? 'تم نسخ جميع الأجزاء!' : 'All Chunks Copied!') : (isAr ? 'نسخ كافة الأجزاء مرتبة' : 'Copy All Chunks')}</span>
            </button>
            <button
              onClick={handleDownloadMarkdown}
              className="w-full sm:w-auto px-3.5 py-2.5 bg-slate-800/90 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold text-xs sm:text-sm transition flex items-center justify-center space-x-1 rtl:space-x-reverse border border-slate-700"
              title={isAr ? 'تحميل كملف Markdown' : 'Download as Markdown'}
            >
              <Download className="w-4 h-4 text-slate-400" />
              <span>{isAr ? 'تحميل .md' : 'Export .md'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Target Feature / Submodule Injector (Config for Step 4) */}
      <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Sliders className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
              {isAr ? 'تخصيص الميزة المستهدفة للخطوة 4 (Target Submodule Injection):' : 'Customize Target Submodule for Step 4:'}
            </span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
            {isAr ? `إجمالي التوكنز: ~${totalTokens} Token عبر 5 خطوات` : `Total Budget: ~${totalTokens} Tokens across 5 steps`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-3">
          {defaultSubmodules.map((sub) => {
            const isSelected = selectedSubmodule === sub && !customFeatureInput.trim();
            return (
              <button
                key={sub}
                onClick={() => {
                  setSelectedSubmodule(sub);
                  setCustomFeatureInput('');
                }}
                className={`p-2.5 text-start rounded-xl text-xs font-semibold transition border flex items-center justify-between ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-600 dark:border-indigo-400 text-indigo-900 dark:text-indigo-200 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                }`}
              >
                <span className="truncate">{sub}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 ml-1.5 rtl:mr-1.5" />}
              </button>
            );
          })}
        </div>

        {/* Custom Input */}
        <div className="flex items-center space-x-2 rtl:space-x-reverse pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
            {isAr ? 'أو اكتب ميزة مخصصة:' : 'Or custom feature:'}
          </span>
          <input
            type="text"
            value={customFeatureInput}
            onChange={(e) => setCustomFeatureInput(e.target.value)}
            placeholder={isAr ? 'مثال: /packages/billing/stripe-webhook' : 'e.g. /packages/billing/stripe-webhook'}
            className="w-full text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* 3. Sequential Workflow Explainer Card */}
      <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-start space-x-3 rtl:space-x-reverse">
        <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
          <p className="font-bold mb-1">
            {isAr ? '💡 بروتوكول التغذية المتسلسلة (How to feed sequential chunks to Cursor / Claude / Windsurf):' : '💡 Sequential AI Ingestion Protocol:'}
          </p>
          <ol className="list-decimal list-inside space-y-1 text-[11.5px] opacity-90">
            <li>
              {isAr
                ? 'أرسل الخطوة 1 أولاً (تهيئة المعمارية): سيقوم الذكاء الاصطناعي بتثبيت القواعد دون كتابة كود تالف.'
                : 'Send Step 1 first: primes the AI with directory topology & invariants without bloated output.'}
            </li>
            <li>
              {isAr
                ? 'أرسل الخطوة 2 و 3: يولد الذكاء الاصطناعي عقود Zod ومحرك الحالة المستقل بدقة رياضية.'
                : 'Send Step 2 & 3: locks in strict TypeScript contracts and reactive store pipeline.'}
            </li>
            <li>
              {isAr
                ? 'أرسل الخطوة 4: يولد كود الميزة المعزولة بكفاءة 100% دون أن يفقد السياق أو يهلوس.'
                : 'Send Step 4: outputs 100% bug-free code for the isolated feature without hallucination.'}
            </li>
            <li>
              {isAr
                ? 'أرسل الخطوة 5: يجمع التطبيق بالكامل ويتحقق من نجاح البناء (tsc --noEmit).'
                : 'Send Step 5: generates the main integration App shell and validation test harness.'}
            </li>
          </ol>
        </div>
      </div>

      {/* 4. Sequential Step Cards */}
      <div className="space-y-4">
        {chunks.map((chunk) => {
          const isCopied = copiedChunkId === chunk.id;
          const isExpanded = expandedSteps[chunk.stepNumber] ?? true;

          return (
            <div
              key={chunk.id}
              className={`border-2 rounded-2xl transition overflow-hidden ${
                isCopied
                  ? 'border-emerald-500 bg-emerald-500/5 dark:bg-emerald-950/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm'
              }`}
            >
              {/* Card Header Bar */}
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-sm">
                    {chunk.stepNumber}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                        {isAr ? chunk.phaseTitle.ar : chunk.phaseTitle.en}
                      </h3>
                      <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        ~{chunk.estimatedTokens} tokens
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {isAr ? chunk.phaseSubtitle.ar : chunk.phaseSubtitle.en}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 rtl:space-x-reverse self-end sm:self-center">
                  <button
                    onClick={() => handleCopyChunk(chunk)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 rtl:space-x-reverse shadow-sm border ${
                      isCopied
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-600'
                    }`}
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? `نسخ برومبت الخطوة ${chunk.stepNumber}` : `Copy Step ${chunk.stepNumber} Prompt`)}</span>
                  </button>

                  <button
                    onClick={() => toggleStepExpand(chunk.stepNumber)}
                    className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
                    title={isExpanded ? (isAr ? 'طي' : 'Collapse') : (isAr ? 'توسيع' : 'Expand')}
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Card Body (Prompt Preview) */}
              {isExpanded && (
                <div className="p-4 sm:p-5">
                  <div className="relative">
                    <pre className="p-4 bg-slate-950 text-slate-200 font-mono text-xs rounded-xl overflow-x-auto border border-slate-800 leading-relaxed max-h-72 overflow-y-auto whitespace-pre-wrap select-all">
                      {chunk.prompt}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});

MicroContextChunkView.displayName = 'MicroContextChunkView';

