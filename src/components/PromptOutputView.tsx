import React, { useState, useMemo, useCallback } from 'react';
import { motion } from 'motion/react';
import { 
  Copy, 
  Check, 
  Download, 
  Sparkles, 
  Terminal, 
  FileCode, 
  CheckCircle, 
  Code, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Sliders, 
  Palette, 
  Accessibility, 
  CheckCheck,
  FileArchive,
  Share2,
  Play,
  Bot,
  Activity,
  Zap,
  Scale,
  Search,
  Building,
  FileJson
} from 'lucide-react';
import { 
  ExtractedRepoData, 
  ExtractedWebsiteData, 
  LanguageType, 
  RuleTabType, 
  TargetStackPreset,
  PromptVerbosityLevel 
} from '../types';
import { translations } from '../utils/translations';
import { 
  encodeShareableUrl, 
  adjustPromptVerbosity, 
  estimatePromptTokens 
} from '../utils/reverseEngine';
import { ArchitectureFlowchart } from './ArchitectureFlowchart';
import { TypeScriptSchemaView } from './TypeScriptSchemaView';
import { HealthAuditCard } from './HealthAuditCard';
import { AgentPlanView } from './AgentPlanView';
import { PromptRefiner } from './PromptRefiner';
import { MicroContextChunkView } from './MicroContextChunkView';

interface PromptOutputViewProps {
  lang: LanguageType;
  repoData: ExtractedRepoData | null;
  websiteData: ExtractedWebsiteData | null;
  onSelectTargetStack: (stack: TargetStackPreset) => void;
  onOpenCleanRoomModal: () => void;
  onOpenSandboxModal: () => void;
}

export const PromptOutputView: React.FC<PromptOutputViewProps> = React.memo(({
  lang,
  repoData,
  websiteData,
  onSelectTargetStack,
  onOpenCleanRoomModal,
  onOpenSandboxModal,
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<RuleTabType>('cursor');
  const [verbosity, setVerbosity] = useState<PromptVerbosityLevel>('balanced');
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [jsonDownloadSuccess, setJsonDownloadSuccess] = useState(false);
  const [shareLinkCopied, setShareLinkCopied] = useState(false);
  const [customPromptOverride, setCustomPromptOverride] = useState<string | null>(null);
  const isChunkingMode = activeTab === 'chunks';

  const handleToggleChunkingMode = useCallback(() => {
    setActiveTab(prev => prev === 'chunks' ? 'cursor' : 'chunks');
  }, []);

  const currentStack = useMemo(() => {
    return repoData?.targetStack || websiteData?.targetStack || 'original';
  }, [repoData?.targetStack, websiteData?.targetStack]);

  const inspection = useMemo(() => {
    return repoData?.inspection || websiteData?.inspection;
  }, [repoData?.inspection, websiteData?.inspection]);

  const title = useMemo(() => {
    return repoData ? `${repoData.owner}/${repoData.repo}` : websiteData?.domain || 'App';
  }, [repoData, websiteData]);

  const rawUrl = useMemo(() => {
    return repoData ? `https://github.com/${repoData.owner}/${repoData.repo}` : websiteData?.url || '';
  }, [repoData, websiteData]);

  const detectedStackList = useMemo(() => {
    return repoData?.detectedStack || websiteData?.detectedFrameworks || [];
  }, [repoData?.detectedStack, websiteData?.detectedFrameworks]);

  const treeFiles = useMemo(() => {
    return repoData?.treeFiles || ['src/App.tsx', 'src/types.ts', 'src/components/Navbar.tsx'];
  }, [repoData?.treeFiles]);

  // Determine current active prompt text based on tab with memoization
  const rawTabPrompt = useMemo((): string => {
    if (repoData) {
      switch (activeTab) {
        case 'cursor':
          return repoData.systemPromptForCursor;
        case 'claude':
          return repoData.systemPromptForClaude;
        case 'copilot':
          return repoData.systemPromptForCopilot;
        case 'agents':
          return repoData.systemPromptForAgents;
        case 'gpt':
          return repoData.systemPromptForChatGPT;
        case 'markdown':
          return repoData.formattedMarkdown;
        default:
          return repoData.masterPrompt;
      }
    } else if (websiteData) {
      switch (activeTab) {
        case 'cursor':
          return websiteData.systemPromptForCursor;
        case 'claude':
          return websiteData.systemPromptForClaude;
        case 'copilot':
          return websiteData.systemPromptForCopilot;
        case 'agents':
          return websiteData.systemPromptForAgents;
        case 'gpt':
          return websiteData.systemPromptForChatGPT;
        case 'markdown':
          return websiteData.formattedMarkdown;
        default:
          return websiteData.masterPrompt;
      }
    }
    return '';
  }, [repoData, websiteData, activeTab]);

  const currentPrompt = useMemo((): string => {
    if (customPromptOverride && activeTab === 'refine') {
      return customPromptOverride;
    }

    return adjustPromptVerbosity(rawTabPrompt, verbosity, activeTab, {
      title,
      stack: detectedStackList,
      files: treeFiles,
    });
  }, [customPromptOverride, activeTab, rawTabPrompt, verbosity, title, detectedStackList, treeFiles]);

  const promptTokenCount = useMemo(() => {
    return estimatePromptTokens(currentPrompt);
  }, [currentPrompt]);

  const verbosityLevelsConfig = useMemo(() => [
    {
      id: 'concise' as PromptVerbosityLevel,
      val: 1,
      label: t.verbosityConcise,
      desc: t.verbosityConciseDesc,
      icon: Zap,
      tokenBadge: '~250-350 tok',
    },
    {
      id: 'balanced' as PromptVerbosityLevel,
      val: 2,
      label: t.verbosityBalanced,
      desc: t.verbosityBalancedDesc,
      icon: Scale,
      tokenBadge: '~700-900 tok',
    },
    {
      id: 'detailed' as PromptVerbosityLevel,
      val: 3,
      label: t.verbosityDetailed,
      desc: t.verbosityDetailedDesc,
      icon: Search,
      tokenBadge: '~1,300-1,600 tok',
    },
    {
      id: 'exhaustive' as PromptVerbosityLevel,
      val: 4,
      label: t.verbosityExhaustive,
      desc: t.verbosityExhaustiveDesc,
      icon: Building,
      tokenBadge: '~2,400-2,900 tok',
    },
  ], [t.verbosityConcise, t.verbosityConciseDesc, t.verbosityBalanced, t.verbosityBalancedDesc, t.verbosityDetailed, t.verbosityDetailedDesc, t.verbosityExhaustive, t.verbosityExhaustiveDesc]);

  const getVerbosityNumber = (lvl: PromptVerbosityLevel): number => {
    switch (lvl) {
      case 'concise': return 1;
      case 'balanced': return 2;
      case 'detailed': return 3;
      case 'exhaustive': return 4;
      default: return 2;
    }
  };

  const getVerbosityFromNumber = (num: number): PromptVerbosityLevel => {
    switch (num) {
      case 1: return 'concise';
      case 2: return 'balanced';
      case 3: return 'detailed';
      case 4: return 'exhaustive';
      default: return 'balanced';
    }
  };

  const handleSliderChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseInt(e.target.value, 10);
    setVerbosity(getVerbosityFromNumber(num));
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(currentPrompt);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = currentPrompt;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [currentPrompt]);

  const handleShareUrl = useCallback(() => {
    const shareableLink = encodeShareableUrl(title, rawUrl, currentStack);
    navigator.clipboard.writeText(shareableLink);
    setShareLinkCopied(true);
    setTimeout(() => setShareLinkCopied(false), 2500);
  }, [title, rawUrl, currentStack]);

  const handleDownloadSingleFile = useCallback(() => {
    let filename = 'system_prompt.md';
    if (activeTab === 'cursor') filename = '.cursorrules';
    else if (activeTab === 'claude') filename = 'CLAUDE.md';
    else if (activeTab === 'copilot') filename = 'copilot-instructions.md';
    else if (activeTab === 'agents') filename = 'AGENTS.md';
    else if (activeTab === 'gpt') filename = 'chatgpt_instructions.txt';
    else filename = `${repoData?.repo || websiteData?.domain || 'clean_room'}_spec.md`;

    const element = document.createElement('a');
    const file = new Blob([currentPrompt], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }, [activeTab, currentPrompt, repoData?.repo, websiteData?.domain]);

  const handleDownloadFullRulePack = () => {
    const data = repoData || websiteData;
    if (!data) return;

    const meta = { title, stack: detectedStackList, files: treeFiles };
    const cursor = adjustPromptVerbosity(data.systemPromptForCursor, verbosity, 'cursor', meta);
    const claude = adjustPromptVerbosity(data.systemPromptForClaude, verbosity, 'claude', meta);
    const copilot = adjustPromptVerbosity(data.systemPromptForCopilot, verbosity, 'copilot', meta);
    const agents = adjustPromptVerbosity(data.systemPromptForAgents, verbosity, 'agents', meta);
    const chatgpt = adjustPromptVerbosity(data.systemPromptForChatGPT, verbosity, 'gpt', meta);

    const bundleContent = `================================================================================
# 🛡️ CLEAN-ROOM AI ARCHITECTURE RULE PACK (${verbosity.toUpperCase()} COMPLEXITY)
# Generated by promtai (https://promtai.com)
# 100% Original Code Guarantee & Non-Infringement Protocol
================================================================================

========================================
FILE: .cursorrules (Place in project root)
========================================
${cursor}

========================================
FILE: CLAUDE.md (Place in project root)
========================================
${claude}

========================================
FILE: .github/copilot-instructions.md
========================================
${copilot}

========================================
FILE: AGENTS.md (For autonomous AI agents)
========================================
${agents}

========================================
FILE: ChatGPT_v0_Prompt.txt
========================================
${chatgpt}
`;

    const filename = `${repoData?.repo || websiteData?.domain || 'ai'}_rules_${verbosity}_bundle.txt`;
    const element = document.createElement('a');
    const file = new Blob([bundleContent], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  const handleDownloadStructuredJSON = () => {
    const data = repoData || websiteData;
    if (!data) return;

    const structuredPayload = {
      schemaVersion: 'promtai-clean-room-v1.0',
      exportedAt: new Date().toISOString(),
      exporter: 'promtai (https://promtai.com)',
      compliance: {
        protocol: 'Clean-Room Reverse Engineering & Non-Infringement Standard',
        execution: '100% Client-Side In-Browser Computation (Zero Server Storage)',
        license: 'MIT'
      },
      metadata: {
        title,
        url: rawUrl,
        type: repoData ? 'git_repository' : 'website_dom',
        targetStack: currentStack,
        detectedStack: detectedStackList,
        treeFiles,
        description: repoData ? repoData.description : (websiteData ? `Design tokens and UI structure extracted from ${websiteData.domain}` : ''),
        inspection,
      },
      systemPrompts: {
        cursorRules: repoData?.systemPromptForCursor || websiteData?.systemPromptForCursor || '',
        claudeRules: repoData?.systemPromptForClaude || websiteData?.systemPromptForClaude || '',
        copilotInstructions: repoData?.systemPromptForCopilot || websiteData?.systemPromptForCopilot || '',
        agentsInstructions: repoData?.systemPromptForAgents || websiteData?.systemPromptForAgents || '',
        chatgptPrompt: repoData?.systemPromptForChatGPT || websiteData?.systemPromptForChatGPT || '',
        masterPrompt: repoData?.masterPrompt || websiteData?.masterPrompt || '',
        formattedMarkdown: repoData?.formattedMarkdown || websiteData?.formattedMarkdown || '',
      }
    };

    const jsonString = JSON.stringify(structuredPayload, null, 2);
    const filename = `${repoData?.repo || websiteData?.domain || 'architecture'}_data.json`;
    const element = document.createElement('a');
    const file = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setJsonDownloadSuccess(true);
    setTimeout(() => setJsonDownloadSuccess(false), 2500);
  };

  const activeVerbosityObj = verbosityLevelsConfig.find((v) => v.id === verbosity) || verbosityLevelsConfig[1];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-4xl mx-auto mt-8 space-y-6"
    >
      {/* Share Toast Banner */}
      {shareLinkCopied && (
        <div className="p-3 bg-emerald-50 border-2 border-emerald-500 rounded-xl text-xs font-bold text-emerald-900 flex items-center justify-between shadow-[3px_3px_0px_0px_rgba(5,150,105,1)]">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{t.shareLinkCopied}</span>
          </div>
          <span className="text-[11px] font-mono font-normal opacity-80">Zero-Server URL Hash</span>
        </div>
      )}

      {/* Container Box with 2px thick border */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-900 dark:border-slate-700 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)] p-5 sm:p-6 space-y-6">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-slate-900 dark:border-slate-800">
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
              <span className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700">
                <Terminal className="w-4 h-4 text-slate-900 dark:text-slate-100" />
              </span>
              <h3 className="text-lg font-extrabold text-slate-950 dark:text-white font-sans">
                {title}
              </h3>
              <button
                onClick={onOpenCleanRoomModal}
                className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold rounded-md flex items-center space-x-1 rtl:space-x-reverse transition"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{t.cleanRoomBadge}</span>
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium max-w-xl">
              {repoData ? repoData.description : websiteData?.url}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 rtl:space-x-reverse flex-wrap gap-y-2">
            <button
              onClick={handleShareUrl}
              className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] transition flex items-center space-x-1.5 rtl:space-x-reverse active:translate-x-[1px] active:translate-y-[1px]"
              title="Share URL"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{t.shareArchitecture}</span>
            </button>

            <button
              onClick={onOpenSandboxModal}
              className="px-3 py-2 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-950 dark:text-emerald-200 font-bold text-xs rounded-xl border-2 border-slate-900 dark:border-emerald-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] transition flex items-center space-x-1.5 rtl:space-x-reverse"
              title="Open Live Sandbox"
            >
              <Play className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>{t.openInSandbox}</span>
            </button>

            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold text-xs sm:text-sm rounded-xl border-2 border-slate-900 dark:border-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.8)] transition flex items-center space-x-1.5 rtl:space-x-reverse active:translate-x-[1px] active:translate-y-[1px]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{t.copyPrompt}</span>
                </>
              )}
            </button>

            {/* Bolt.new Instant 1-Click Builder with 20% Discount Affiliate Link */}
            <a
              id="prompt-output-bolt-btn"
              href="https://bolt.cello.so/DYqpCIdIPWI"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 bg-amber-300 hover:bg-amber-200 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition flex items-center space-x-1.5 rtl:space-x-reverse active:translate-x-[1px] active:translate-y-[1px]"
              title={t.boltDiscountText}
            >
              <Zap className="w-3.5 h-3.5 text-slate-950 fill-slate-950" />
              <span>{t.buildNowOnBolt}</span>
              <span className="text-[9px] font-mono bg-slate-950 text-amber-300 px-1 py-0.2 rounded font-black">
                -20%
              </span>
            </a>

            <button
              onClick={handleDownloadFullRulePack}
              className="px-3.5 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] transition flex items-center space-x-1.5 rtl:space-x-reverse"
              title="Download Full Rule Pack"
            >
              {downloadSuccess ? (
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <FileArchive className="w-4 h-4 text-slate-700 dark:text-slate-300" />
              )}
              <span>{t.downloadRules}</span>
            </button>

            {/* Structured JSON Export Button for Offline Use */}
            <button
              id="prompt-output-json-btn"
              onClick={handleDownloadStructuredJSON}
              className="px-3.5 py-2 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-950 dark:text-indigo-200 font-bold text-xs sm:text-sm rounded-xl border-2 border-indigo-900 dark:border-indigo-700 shadow-[2px_2px_0px_0px_rgba(49,46,129,1)] dark:shadow-[2px_2px_0px_0px_rgba(99,102,241,0.8)] transition flex items-center space-x-1.5 rtl:space-x-reverse active:translate-x-[1px] active:translate-y-[1px]"
              title={t.downloadJsonTitle}
            >
              {jsonDownloadSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{lang === 'ar' ? 'تم التصدير' : 'Exported'}</span>
                </>
              ) : (
                <>
                  <FileJson className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>{t.downloadJson}</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadSingleFile}
              className="p-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] transition"
              title={t.downloadSingle}
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tech Stack Modernizer Selector Bar */}
        <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Sliders className="w-4 h-4 text-slate-700 dark:text-slate-300 shrink-0" />
            <span className="text-xs font-bold text-slate-900 dark:text-white">{t.modernizerLabel}</span>
          </div>

          <div className="flex items-center space-x-1.5 rtl:space-x-reverse overflow-x-auto scrollbar-none pb-1 sm:pb-0">
            {[
              { id: 'original', label: t.originalStack },
              { id: 'react19-tailwind', label: t.react19Tailwind },
              { id: 'nextjs-approuter', label: t.nextjsAppRouter },
              { id: 'vite-spa', label: t.viteSpa },
              { id: 'fullstack-node', label: t.fullstackNode },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => onSelectTargetStack(st.id as TargetStackPreset)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition whitespace-nowrap border ${
                  currentStack === st.id
                    ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-slate-800'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* 🎛️ PROMPT VERBOSITY & COMPLEXITY CONFIGURATION SLIDER */}
        <div className="bg-gradient-to-r from-slate-50 via-indigo-50/40 to-slate-50 dark:from-slate-850 dark:via-indigo-950/20 dark:to-slate-850 p-4 rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <span className="p-1 bg-indigo-600 text-white rounded-md shadow-sm">
                <Sliders className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-extrabold text-slate-950 dark:text-white">
                {t.verbosityLabel}
              </span>
              <span className="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-950/80 text-indigo-900 dark:text-indigo-200 text-[10px] font-extrabold rounded-full border border-indigo-200 dark:border-indigo-800">
                {activeVerbosityObj.label}
              </span>
            </div>

            <div className="flex items-center space-x-3 rtl:space-x-reverse text-xs font-medium text-slate-600 dark:text-slate-400">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                {t.tokenEstimateLabel}: <strong className="text-slate-900 dark:text-white font-bold">{promptTokenCount.toLocaleString()}</strong> tokens
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
            {t.verbositySub}
          </p>

          {/* Interactive Range Slider */}
          <div className="pt-1 pb-2">
            <div className="relative flex items-center">
              <input
                type="range"
                min="1"
                max="4"
                step="1"
                value={getVerbosityNumber(verbosity)}
                onChange={handleSliderChange}
                aria-label="Prompt Verbosity Slider"
                className="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-slate-300 dark:border-slate-600"
              />
            </div>

            {/* 4 Step Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
              {verbosityLevelsConfig.map((lvl) => {
                const IconComp = lvl.icon;
                const isSelected = verbosity === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setVerbosity(lvl.id)}
                    className={`p-2 rounded-lg text-left rtl:text-right border-2 transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-900 dark:border-indigo-400 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] scale-[1.02]'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                        <IconComp className={`w-3.5 h-3.5 ${isSelected ? 'text-indigo-200' : 'text-indigo-600 dark:text-indigo-400'}`} />
                        <span className="text-xs font-bold">{lvl.label}</span>
                      </div>
                      <span className={`text-[9px] font-mono px-1 py-0.5 rounded ${isSelected ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                        {lvl.tokenBadge}
                      </span>
                    </div>
                    <span className={`text-[10px] line-clamp-2 leading-tight ${isSelected ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                      {lvl.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 🧩 MONOREPO MICRO-CONTEXT CHUNKING MODE TOGGLE */}
        <div 
          id="chunking-mode-toggle-card"
          className={`p-4 rounded-xl border-2 transition-all ${
            isChunkingMode
              ? 'bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 dark:from-emerald-950/40 dark:via-teal-950/40 dark:to-indigo-950/40 border-emerald-500 shadow-[3px_3px_0px_0px_rgba(16,185,129,1)]'
              : 'bg-slate-50 dark:bg-slate-850 border-slate-300 dark:border-slate-700 hover:border-slate-800'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center space-x-3 rtl:space-x-reverse">
              <div className={`p-2 rounded-lg border shrink-0 ${
                isChunkingMode 
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm' 
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}>
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse flex-wrap">
                  <span className="text-xs font-extrabold text-slate-950 dark:text-white">
                    {t.chunkingModeToggle}
                  </span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                    isChunkingMode
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                  }`}>
                    {t.chunkingModeBadge}
                  </span>
                  {isChunkingMode && (
                    <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                      ● 5 Sequential Chunks Active
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium mt-0.5 max-w-xl">
                  {t.chunkingModeSub}
                </p>
              </div>
            </div>

            {/* Switch Toggle Button */}
            <div className="flex items-center space-x-3 rtl:space-x-reverse self-end sm:self-center">
              <button
                id="toggle-chunking-mode-btn"
                type="button"
                role="switch"
                aria-checked={isChunkingMode}
                onClick={handleToggleChunkingMode}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-slate-900 transition-colors duration-200 ease-in-out focus:outline-none ${
                  isChunkingMode ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span className="sr-only">{t.chunkingModeToggle}</span>
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out mt-0.5 ${
                    isChunkingMode 
                      ? 'translate-x-5 rtl:-translate-x-5' 
                      : 'translate-x-0.5 rtl:-translate-x-0.5'
                  }`}
                />
              </button>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 min-w-[50px]">
                {isChunkingMode ? 'ON' : 'OFF'}
              </span>
            </div>
          </div>
        </div>

        {/* Format Selector Tabs */}
        <div className="flex items-center space-x-2 rtl:space-x-reverse overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'cursor', label: t.cursorFormat, icon: FileCode },
            { id: 'claude', label: t.claudeFormat, icon: Sparkles },
            { id: 'copilot', label: t.copilotFormat, icon: Terminal },
            { id: 'agents', label: t.agentsFormat, icon: Cpu },
            { id: 'chunks', label: t.chunksFormat, icon: Layers },
            { id: 'agentplan', label: t.agentplanFormat, icon: Bot },
            { id: 'diagram', label: t.diagramFormat, icon: Layers },
            { id: 'types', label: t.typesFormat, icon: Code },
            { id: 'health', label: t.healthFormat, icon: Activity },
            { id: 'refine', label: t.refineFormat, icon: Sliders },
            { id: 'gpt', label: t.gptFormat, icon: Code },
            { id: 'inspector', label: t.inspectorFormat, icon: Layers },
            { id: 'cleanroom', label: t.cleanRoomFormat, icon: ShieldCheck },
            { id: 'markdown', label: t.fullMarkdownFormat, icon: FileCode },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as RuleTabType)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap border-2 flex items-center space-x-1.5 rtl:space-x-reverse ${
                  activeTab === tab.id
                    ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Views */}

        {/* 0. Micro-Context Chunking for Monorepos & Large Codebases */}
        {activeTab === 'chunks' && (
          <MicroContextChunkView
            lang={lang}
            domainTitle={title}
            stack={detectedStackList}
            treeFiles={treeFiles}
            initialChunks={inspection?.microChunks}
            monorepoInfo={inspection?.monorepoInfo}
          />
        )}

        {/* 1. Multi-Step Agent Plan */}
        {activeTab === 'agentplan' && inspection?.agentPlan && (
          <AgentPlanView plan={inspection.agentPlan} lang={lang} />
        )}

        {/* 2. Architecture Flowchart */}
        {activeTab === 'diagram' && inspection?.diagramData && (
          <ArchitectureFlowchart data={inspection.diagramData} lang={lang} />
        )}

        {/* 3. Types & Zod Schemas */}
        {activeTab === 'types' && inspection?.schemaExport && (
          <TypeScriptSchemaView schema={inspection.schemaExport} lang={lang} />
        )}

        {/* 4. Health & Security Audit */}
        {activeTab === 'health' && inspection?.healthAudit && (
          <HealthAuditCard audit={inspection.healthAudit} lang={lang} />
        )}

        {/* 5. Refine & BYOK */}
        {activeTab === 'refine' && (
          <PromptRefiner
            basePrompt={currentPrompt}
            lang={lang}
            onPromptUpdated={(newPrompt) => setCustomPromptOverride(newPrompt)}
          />
        )}

        {/* 6. Inspector Tab Content */}
        {activeTab === 'inspector' && inspection && (
          <div className="space-y-5">
            {/* Design Tokens Matrix */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-slate-900 flex items-center space-x-1.5 rtl:space-x-reverse">
                  <Palette className="w-4 h-4 text-blue-600" />
                  <span>{t.designTokensTitle}</span>
                </h4>
                <span className="text-[11px] font-bold text-slate-500">
                  {inspection.designTokens.length} Tokens Extracted
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {inspection.designTokens.map((token, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{token.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{token.value}</div>
                    </div>
                    {token.contrastRatio && (
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 font-extrabold text-[10px] rounded border border-emerald-200">
                        {token.contrastRatio} ({token.wcagStatus})
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Accessibility & WCAG Report */}
            <div className="p-4 bg-white rounded-xl border-2 border-slate-900 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-slate-900 flex items-center space-x-1.5 rtl:space-x-reverse">
                  <Accessibility className="w-4 h-4 text-emerald-600" />
                  <span>{t.accessibilityTitle}</span>
                </h4>
                <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-900 font-extrabold text-xs rounded-full">
                  Score: {inspection.accessibilityScore}/100
                </span>
              </div>

              <div className="space-y-1.5">
                {inspection.wcagNotes.map((note, idx) => (
                  <div key={idx} className="flex items-start space-x-2 rtl:space-x-reverse text-xs text-slate-700 font-medium">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Component Hierarchy */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <h4 className="text-xs font-extrabold text-slate-900 flex items-center space-x-1.5 rtl:space-x-reverse">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>{t.componentTreeTitle}</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-700">
                {inspection.componentTree.map((comp, idx) => (
                  <div key={idx} className="p-2 bg-white rounded border border-slate-200">
                    {comp}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 7. Clean-Room & License Check Tab */}
        {activeTab === 'cleanroom' && inspection && (
          <div className="space-y-4 p-5 bg-emerald-50/50 rounded-xl border-2 border-emerald-800/30">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <h4 className="text-sm font-extrabold text-emerald-950">{t.cleanRoomStatus}</h4>
            </div>

            <div className="p-3 bg-white rounded-lg border border-emerald-200 space-y-2 text-xs text-slate-800 font-medium">
              <div className="flex items-center space-x-2 rtl:space-x-reverse font-bold text-emerald-900">
                <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.cleanRoomVerifiedText}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {t.cleanRoomSubtitle}. {inspection.licenseSummary.recommendation}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-lg border border-slate-200">
                <div className="font-bold text-slate-900">{t.license}:</div>
                <div className="text-emerald-700 font-bold mt-0.5">{inspection.licenseSummary.name}</div>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200">
                <div className="font-bold text-slate-900">Zero Server Cost:</div>
                <div className="text-slate-600 font-medium mt-0.5">100% Client-side processing (0$ Compute)</div>
              </div>
            </div>
          </div>
        )}

        {/* 8. Main Code Prompt Box (Visible for code rule tabs) */}
        {['cursor', 'claude', 'copilot', 'agents', 'gpt', 'markdown'].includes(activeTab) && (
          <div className="relative">
            <pre className="bg-slate-950 text-slate-100 font-mono text-xs sm:text-sm p-4 sm:p-5 rounded-xl border-2 border-slate-900 overflow-x-auto max-h-[480px] leading-relaxed select-all">
              <code>{currentPrompt}</code>
            </pre>
          </div>
        )}
      </div>
    </motion.div>
  );
});

PromptOutputView.displayName = 'PromptOutputView';
