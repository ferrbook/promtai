import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Globe, 
  Upload, 
  FileText, 
  Code, 
  Copy, 
  Check, 
  Download, 
  Play, 
  Search, 
  Filter, 
  Key, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Terminal, 
  Bot, 
  RefreshCw, 
  AlertCircle, 
  ExternalLink,
  Sliders,
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { LanguageType, AISkillSpec, AISkillCategory } from '../types';
import { translations } from '../utils/translations';
import { OPEN_SOURCE_SKILLS } from '../data/openSourceSkills';
import { 
  generateSkillFromUrl, 
  generateSkillFromFile, 
  generateSkillFromText, 
  formatSkillToMarkdown, 
  formatSkillToOpenAITool, 
  formatSkillToClaudeTool, 
  formatSkillToGeminiFunction,
  simulateSkillExecution 
} from '../utils/skillGenerator';
import { AgentWorkflowCanvas } from './AgentWorkflowCanvas';

interface SkillBuilderViewProps {
  lang: LanguageType;
}

export const SkillBuilderView: React.FC<SkillBuilderViewProps> = React.memo(({ lang }) => {
  const isAr = lang === 'ar';
  const t = translations[lang];

  // 0. High-level Mode: 'studio' (Skill Builder & Catalog) vs 'canvas' (Visual Agent DAG Workflow)
  const [builderMode, setBuilderMode] = useState<'studio' | 'canvas'>('studio');

  // 1. Input Modality State: 'url' | 'file' | 'text'
  const [inputTab, setInputTab] = useState<'url' | 'file' | 'text'>('url');
  const [urlInput, setUrlInput] = useState('');
  const [textInput, setTextInput] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileContent, setFileContent] = useState('');
  const [dragOver, setDragOver] = useState(false);

  // 2. Custom API Key & AI Settings State
  const [showApiSettings, setShowApiSettings] = useState(false);
  const [userApiKey, setUserApiKey] = useState('');
  const [aiProvider, setAiProvider] = useState<'gemini' | 'openai' | 'claude'>('gemini');

  // 3. Active Generated / Selected Skill
  const [currentSkill, setCurrentSkill] = useState<AISkillSpec>(OPEN_SOURCE_SKILLS[0]);
  const [activeOutputTab, setActiveOutputTab] = useState<'markdown' | 'schema' | 'code' | 'sandbox'>('markdown');
  const [schemaFormat, setSchemaFormat] = useState<'openai' | 'claude' | 'gemini'>('openai');

  // 4. Sandbox Testing State
  const [sandboxInputs, setSandboxInputs] = useState<Record<string, any>>({});
  const [sandboxResult, setSandboxResult] = useState<any>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  // 5. Copy & Feedback States
  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);

  // 6. 20 Skills Catalog Filtering & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories: Array<{ key: string; labelEn: string; labelAr: string }> = [
    { key: 'all', labelEn: 'All Skills (20)', labelAr: 'جميع المهارات (20)' },
    { key: 'search-web', labelEn: 'Web & Search', labelAr: 'الويب والبحث' },
    { key: 'coding-refactor', labelEn: 'Coding & Refactor', labelAr: 'البرمجة وإعادة الهيكلة' },
    { key: 'database-sql', labelEn: 'Database & SQL', labelAr: 'قواعد البيانات وSQL' },
    { key: 'security-cleanroom', labelEn: 'Security & Clean-Room', labelAr: 'الأمان والغرفة النظيفة' },
    { key: 'devops-cloud', labelEn: 'DevOps & Cloud', labelAr: 'الحاويات والسحابة' },
    { key: 'architecture-api', labelEn: 'Architecture & API', labelAr: 'المعمارية ومسارات API' },
    { key: 'data-analytics', labelEn: 'Data & RAG', labelAr: 'البيانات والـ RAG' },
    { key: 'automation-workflow', labelEn: 'Automation & Agents', labelAr: 'الأتمتة وتنسيق الوكلاء' },
    { key: 'vision-multimodal', labelEn: 'Vision & Multimodal', labelAr: 'الرؤية والوسائط' },
    { key: 'testing-qa', labelEn: 'Testing & QA', labelAr: 'الاختبارات والجودة' }
  ];

  // Filtered skills list
  const filteredSkills = useMemo(() => {
    return OPEN_SOURCE_SKILLS.filter(skill => {
      const matchesCat = selectedCategory === 'all' || skill.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCat;
      const matchesSearch = 
        skill.name.toLowerCase().includes(q) ||
        skill.displayName.toLowerCase().includes(q) ||
        skill.description.en.toLowerCase().includes(q) ||
        skill.description.ar.includes(q) ||
        skill.triggers.some(t => t.toLowerCase().includes(q)) ||
        skill.tags.some(t => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Handle URL Generation
  const handleGenerateFromUrl = () => {
    if (!urlInput.trim()) return;
    const generated = generateSkillFromUrl(urlInput);
    setCurrentSkill(generated);
    setSandboxInputs({});
    setSandboxResult(null);
  };

  // Handle Text Generation
  const handleGenerateFromText = () => {
    if (!textInput.trim()) return;
    const generated = generateSkillFromText(textInput, userApiKey);
    setCurrentSkill(generated);
    setSandboxInputs({});
    setSandboxResult(null);
  };

  // Handle File Upload
  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setFileName(file.name);
      setFileContent(content);
      const generated = generateSkillFromFile(file.name, content);
      setCurrentSkill(generated);
      setSandboxInputs({});
      setSandboxResult(null);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Handle Copy Actions
  const handleCopyMarkdown = () => {
    const md = formatSkillToMarkdown(currentSkill);
    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleCopySchema = () => {
    let schemaStr = '';
    if (schemaFormat === 'openai') schemaStr = formatSkillToOpenAITool(currentSkill);
    else if (schemaFormat === 'claude') schemaStr = formatSkillToClaudeTool(currentSkill);
    else schemaStr = formatSkillToGeminiFunction(currentSkill);
    navigator.clipboard.writeText(schemaStr);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  const handleCopyCardMarkdown = (skill: AISkillSpec) => {
    navigator.clipboard.writeText(formatSkillToMarkdown(skill));
    setCopiedCardId(skill.id);
    setTimeout(() => setCopiedCardId(null), 2000);
  };

  // Handle Download File
  const handleDownloadFile = (content: string, ext: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentSkill.name}.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Run Sandbox Simulation
  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const res = simulateSkillExecution(currentSkill, sandboxInputs);
      setSandboxResult(res);
      setIsSimulating(false);
    }, 300);
  };

  return (
    <div className="w-full sm:w-11/12 md:w-full max-w-5xl mx-auto space-y-4 sm:space-y-5 animate-in fade-in-50 duration-300">
      
      {/* 🚀 1. Header Banner */}
      <div className="w-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-2xl p-3 sm:p-4 shadow-[2.5px_2.5px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2.5px_2.5px_0px_0px_rgba(0,0,0,0.8)]">
        <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="w-full md:w-2/3 space-y-0.5">
            <div className="flex items-center space-x-2 rtl:space-x-reverse flex-wrap gap-y-1">
              <span className="p-1 bg-indigo-600 text-white rounded-lg inline-flex items-center justify-center shadow-sm">
                <Bot className="w-3.5 h-3.5" />
              </span>
              <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
                {isAr ? 'منشئ ومكتبة مهارات الذكاء الاصطناعي' : 'AI Model & Agent Skills Builder'}
              </h2>
              <span className="text-[10px] font-mono bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-1.5 py-0.2 rounded-full border border-emerald-300 dark:border-emerald-700">
                100% Client-Side
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 font-medium max-w-2xl">
              {isAr 
                ? 'حوّل أي رابط أو كود إلى مهارة مقننة (SKILL.md / Tool Calling) أو صمم وكلاء عبر مصمم DAG.'
                : 'Convert any URL or code into standardized AI Skills, or build agent pipelines via DAG.'}
            </p>
          </div>

            {/* Quick Stats & Mode Pills */}
          <div className="w-full md:w-1/3 flex items-center md:justify-end space-x-1.5 rtl:space-x-reverse shrink-0 flex-wrap gap-y-1">
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-300 dark:border-slate-700">
              <button
                onClick={() => setBuilderMode('studio')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 rtl:space-x-reverse ${
                  builderMode === 'studio'
                    ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>{isAr ? 'المهارات' : 'Skills'}</span>
              </button>

              <button
                onClick={() => setBuilderMode('canvas')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 rtl:space-x-reverse ${
                  builderMode === 'canvas'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Bot className="w-3 h-3 text-indigo-200" />
                <span>{isAr ? 'المسارات' : 'DAG'}</span>
              </button>
            </div>

            <button
              onClick={() => setShowApiSettings(!showApiSettings)}
              className="flex items-center space-x-1 rtl:space-x-reverse px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-900 dark:text-white text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-700 transition"
              title="API Key"
            >
              <Key className="w-3 h-3 text-amber-500" />
              <span>{isAr ? 'مفتاح' : 'Key'}</span>
              {showApiSettings ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {/* Collapsible API Key Configuration */}
        {showApiSettings && (
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2.5 animate-in slide-in-from-top-2 duration-150">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isAr ? 'مفتاح API الخاص بك (اختياري)' : 'AI API Key (Optional)'}
              </label>
              <input
                type="password"
                value={userApiKey}
                onChange={(e) => setUserApiKey(e.target.value)}
                placeholder="AIzaSy... or sk-..."
                className="w-full text-xs font-mono p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isAr ? 'مزود الذكاء' : 'Provider'}
              </label>
              <select
                value={aiProvider}
                onChange={(e) => setAiProvider(e.target.value as any)}
                className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
              >
                <option value="gemini">Google Gemini</option>
                <option value="openai">OpenAI GPT</option>
                <option value="claude">Anthropic Claude</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* 🌟 Conditional View: Canvas vs Studio */}
      {builderMode === 'canvas' ? (
        <AgentWorkflowCanvas 
          lang={lang} 
          onExportSkill={(skill) => {
            setCurrentSkill(skill);
            setBuilderMode('studio');
            window.scrollTo({ top: 100, behavior: 'smooth' });
          }}
        />
      ) : (
        <>
          {/* 🛠️ 2. Three-Modality Skill Transformation Stage */}
          <div className="w-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-2xl p-3.5 sm:p-4 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)]">
        
        {/* Modality Switcher Tabs */}
        <div className="w-full flex items-center space-x-1.5 rtl:space-x-reverse pb-3 border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setInputTab('url')}
            className={`flex items-center space-x-1 rtl:space-x-reverse px-3 py-1 rounded-xl font-bold text-xs transition ${
              inputTab === 'url'
                ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <Globe className="w-3 h-3 text-blue-500" />
            <span>{isAr ? 'رابط' : 'URL'}</span>
          </button>

          <button
            onClick={() => setInputTab('file')}
            className={`flex items-center space-x-1 rtl:space-x-reverse px-3 py-1 rounded-xl font-bold text-xs transition ${
              inputTab === 'file'
                ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <Upload className="w-3 h-3 text-emerald-500" />
            <span>{isAr ? 'ملف' : 'File'}</span>
          </button>

          <button
            onClick={() => setInputTab('text')}
            className={`flex items-center space-x-1 rtl:space-x-reverse px-3 py-1 rounded-xl font-bold text-xs transition ${
              inputTab === 'text'
                ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3 h-3 text-indigo-500" />
            <span>{isAr ? 'نص' : 'Text'}</span>
          </button>
        </div>

        {/* Tab 1: URL Converter */}
        {inputTab === 'url' && (
          <div className="w-full pt-4 space-y-3">
            <div className="w-full flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerateFromUrl()}
                placeholder="https://docs.stripe.com/api or https://api.github.com/repos/..."
                className="w-full sm:w-3/4 p-3 bg-slate-50 dark:bg-slate-950 border-2 border-slate-900 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                dir="ltr"
              />
              <button
                onClick={handleGenerateFromUrl}
                disabled={!urlInput.trim()}
                className="w-full sm:w-1/4 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-xl border-2 border-slate-900 transition flex items-center justify-center space-x-1.5 rtl:space-x-reverse shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'توليد' : 'Generate'}</span>
              </button>
            </div>
            <div className="w-full flex items-center space-x-2 rtl:space-x-reverse text-[11px] text-slate-500 dark:text-slate-400 flex-wrap gap-y-1">
              <span className="font-bold">{isAr ? 'أمثلة:' : 'Examples:'}</span>
              <button onClick={() => { setUrlInput('https://api.github.com/repos/owner/repo'); handleGenerateFromUrl(); }} className="underline hover:text-indigo-600">GitHub</button>
              <span>•</span>
              <button onClick={() => { setUrlInput('https://docs.stripe.com/api/charges'); handleGenerateFromUrl(); }} className="underline hover:text-indigo-600">Stripe</button>
              <span>•</span>
              <button onClick={() => { setUrlInput('https://linear.app/docs/api'); handleGenerateFromUrl(); }} className="underline hover:text-indigo-600">Linear</button>
            </div>
          </div>
        )}

        {/* Tab 2: File Uploader */}
        {inputTab === 'file' && (
          <div className="w-full pt-4 space-y-3">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`w-full p-6 sm:p-8 border-2 border-dashed rounded-xl text-center cursor-pointer transition ${
                dragOver 
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' 
                  : 'border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-slate-400 bg-slate-50 dark:bg-slate-950'
              }`}
              onClick={() => document.getElementById('skill-file-input')?.click()}
            >
              <Upload className="w-7 h-7 text-indigo-600 dark:text-indigo-400 mx-auto mb-2" />
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                {fileName ? `File Selected: ${fileName}` : (isAr ? 'اسحب وأفلت أي ملف هنا، أو اضغط للاختيار' : 'Drag & drop any file here, or click to browse')}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Supports: .json, .yaml, .ts, .js, .py, .md, .sh, .openapi, .txt
              </p>
              <input
                id="skill-file-input"
                type="file"
                className="hidden"
                accept=".json,.yaml,.yml,.ts,.js,.py,.md,.sh,.txt,.graphql"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
              />
            </div>
          </div>
        )}

        {/* Tab 3: Custom Text / Logic Editor */}
        {inputTab === 'text' && (
          <div className="w-full pt-4 space-y-3">
            <textarea
              rows={4}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={isAr 
                ? "اكتب مواصفات المهارة، مثل:\nاسم المهارة: استخراج أسعار المنتجات\nالمدخلات: url: string, currency: string\nالتعليمات: سحب الصفحة والبحث عن وسوم السعر وتحويل العملة..."
                : "Type skill parameters or prompt specs, e.g.:\nSkill: Product Price Extractor\nParams: url: string, currency?: string\nInstructions: Scrape product page, find price selectors, return normalized JSON..."
              }
              className="w-full p-3 bg-slate-50 dark:bg-slate-950 border-2 border-slate-900 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="w-full flex justify-end">
              <button
                onClick={handleGenerateFromText}
                disabled={!textInput.trim()}
                className="w-full sm:w-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl border-2 border-slate-900 transition flex items-center justify-center space-x-1.5 rtl:space-x-reverse shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAr ? 'توليد' : 'Generate'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 🔬 3. Active Skill Inspector & Multi-Format View */}
      {currentSkill && (
        <div className="w-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-2xl p-3.5 sm:p-5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] space-y-4">
          
          {/* Skill Title & Action Header */}
          <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse flex-wrap">
                <h3 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
                  {currentSkill.displayName}
                </h3>
                <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 rounded border border-indigo-300 dark:border-indigo-800">
                  {currentSkill.name}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded">
                  {currentSkill.category}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {isAr ? currentSkill.description.ar : currentSkill.description.en}
              </p>
            </div>

            {/* Quick Export Actions */}
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse shrink-0">
              <button
                onClick={handleCopyMarkdown}
                className="flex items-center space-x-1 px-3 py-1.5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-bold rounded-xl border border-slate-900 dark:border-white shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition active:scale-95"
              >
                {copiedMd ? <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedMd ? (isAr ? 'تم' : 'Copied') : (isAr ? 'نسخ' : 'Copy')}</span>
              </button>

              <button
                onClick={() => handleDownloadFile(formatSkillToMarkdown(currentSkill), 'md')}
                className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl border border-slate-300 dark:border-slate-700 transition"
                title="Download"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Sub-Tabs: SKILL.md | Tool JSON Schema | Executable Code | Interactive Live Sandbox */}
          <div className="w-full flex items-center space-x-1 rtl:space-x-reverse overflow-x-auto pb-1">
            <button
              onClick={() => setActiveOutputTab('markdown')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                activeOutputTab === 'markdown'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              SKILL.md
            </button>

            <button
              onClick={() => setActiveOutputTab('schema')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                activeOutputTab === 'schema'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              Schema
            </button>

            <button
              onClick={() => setActiveOutputTab('code')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                activeOutputTab === 'code'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              Code
            </button>

            <button
              onClick={() => setActiveOutputTab('sandbox')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 rtl:space-x-reverse ${
                activeOutputTab === 'sandbox'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 hover:bg-emerald-100'
              }`}
            >
              <Play className="w-3 h-3 fill-current" />
              <span>{isAr ? 'محاكاة' : 'Sim'}</span>
            </button>
          </div>

          {/* View 1: SKILL.md Standard Format */}
          {activeOutputTab === 'markdown' && (
            <div className="w-full relative">
              <pre className="w-full p-3 sm:p-4 bg-slate-950 text-slate-100 font-mono text-xs rounded-xl overflow-x-auto max-h-96 leading-relaxed border border-slate-800" dir="ltr">
                <code>{formatSkillToMarkdown(currentSkill)}</code>
              </pre>
            </div>
          )}

          {/* View 2: Multi-Model JSON Schema */}
          {activeOutputTab === 'schema' && (
            <div className="w-full space-y-3">
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-bold">
                  <button
                    onClick={() => setSchemaFormat('openai')}
                    className={`px-2 py-0.5 rounded text-[11px] ${schemaFormat === 'openai' ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                  >
                    OpenAI
                  </button>
                  <button
                    onClick={() => setSchemaFormat('claude')}
                    className={`px-2 py-0.5 rounded text-[11px] ${schemaFormat === 'claude' ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                  >
                    Claude
                  </button>
                  <button
                    onClick={() => setSchemaFormat('gemini')}
                    className={`px-2 py-0.5 rounded text-[11px] ${schemaFormat === 'gemini' ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                  >
                    Gemini
                  </button>
                </div>

                <button
                  onClick={handleCopySchema}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1 rtl:space-x-reverse"
                >
                  {copiedSchema ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSchema ? (isAr ? 'تم' : 'Copied') : (isAr ? 'نسخ' : 'Copy')}</span>
                </button>
              </div>

              <pre className="w-full p-3 sm:p-4 bg-slate-950 text-indigo-300 font-mono text-xs rounded-xl overflow-x-auto max-h-96 leading-relaxed border border-slate-800" dir="ltr">
                <code>
                  {schemaFormat === 'openai' && formatSkillToOpenAITool(currentSkill)}
                  {schemaFormat === 'claude' && formatSkillToClaudeTool(currentSkill)}
                  {schemaFormat === 'gemini' && formatSkillToGeminiFunction(currentSkill)}
                </code>
              </pre>
            </div>
          )}

          {/* View 3: Executable Code Handler */}
          {activeOutputTab === 'code' && (
            <div className="w-full">
              <pre className="w-full p-3 sm:p-4 bg-slate-950 text-emerald-300 font-mono text-xs rounded-xl overflow-x-auto max-h-96 leading-relaxed border border-slate-800" dir="ltr">
                <code>{currentSkill.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* View 4: Live Interactive Sandbox Simulator */}
          {activeOutputTab === 'sandbox' && (
            <div className="w-full space-y-3 pt-1">
              <div className="w-full p-3 sm:p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  {isAr ? 'مدخلات الاختبار المباشر:' : 'Sandbox Inputs:'}
                </h4>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentSkill.parameters.map((param) => (
                    <div key={param.name} className="w-full">
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {param.name} {param.required && <span className="text-red-500">*</span>}
                        <span className="text-[10px] text-slate-400 font-normal ml-1">({param.type})</span>
                      </label>
                      <input
                        type={param.type === 'number' ? 'number' : 'text'}
                        value={sandboxInputs[param.name] ?? (param.default !== undefined ? String(param.default) : '')}
                        onChange={(e) => {
                          const val = param.type === 'number' ? Number(e.target.value) : e.target.value;
                          setSandboxInputs({ ...sandboxInputs, [param.name]: val });
                        }}
                        placeholder={param.description}
                        className="w-full text-xs font-mono p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                        dir="ltr"
                      />
                    </div>
                  ))}
                </div>

                <div className="w-full flex justify-end pt-1">
                  <button
                    onClick={handleRunSimulation}
                    disabled={isSimulating}
                    className="w-full sm:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold rounded-xl border border-emerald-700 transition flex items-center justify-center space-x-1.5 rtl:space-x-reverse shadow-sm"
                  >
                    {isSimulating ? (
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                    <span>{isAr ? 'تشغيل' : 'Run'}</span>
                  </button>
                </div>
              </div>

              {/* Simulation Result Output */}
              {sandboxResult && (
                <div className="w-full p-3 sm:p-4 bg-slate-950 text-slate-100 rounded-xl border border-slate-800 space-y-2" dir="ltr">
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                    <div className="flex items-center space-x-2">
                      {sandboxResult.success ? (
                        <span className="flex items-center space-x-1 text-emerald-400 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Status: 200 OK</span>
                        </span>
                      ) : (
                        <span className="flex items-center space-x-1 text-red-400 font-bold">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>Schema Error</span>
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      ⏱ {sandboxResult.executionTimeMs} ms
                    </span>
                  </div>

                  <pre className="w-full text-xs font-mono text-emerald-300 overflow-x-auto max-h-60 leading-relaxed">
                    <code>{JSON.stringify(sandboxResult.outputResult || sandboxResult.schemaErrors, null, 2)}</code>
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 📚 4. 20 Curated Production Open-Source Skills Library */}
      <div className="w-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-2xl p-3.5 sm:p-4 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] space-y-3.5">
        
        {/* Catalog Header */}
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="w-full sm:w-2/3">
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
              <span className="p-1 bg-emerald-600 text-white rounded-lg inline-flex items-center justify-center">
                <Layers className="w-3.5 h-3.5" />
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
                {isAr ? 'مكتبة المهارات (20 مهارة)' : '20 Skills Library'}
              </h3>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-medium">
              {isAr 
                ? 'مستوحاة من كبرى المستودعات، جاهزة للاختبار، المحاكاة، والنسخ فورياً.'
                : 'Curated open-source skills ready to test, simulate, and export.'}
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-1/3">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 rtl:left-auto rtl:right-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'بحث في المهارات...' : 'Search skills...'}
              className="w-full pl-7 pr-3 rtl:pr-7 rtl:pl-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="w-full flex items-center space-x-1 rtl:space-x-reverse overflow-x-auto pb-1 scrollbar-none text-xs">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat.key
                  ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {isAr ? cat.labelAr : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className={`w-full p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between ${
                currentSkill?.id === skill.id
                  ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/30 shadow-[2px_2px_0px_0px_rgba(79,70,229,1)]'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 hover:border-slate-400 dark:hover:border-slate-700'
              }`}
            >
              <div className="w-full space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      {skill.category}
                    </span>
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-950 dark:text-white">
                      {skill.displayName}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-bold shrink-0">
                    {skill.parameters.length} params
                  </span>
                </div>

                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {isAr ? skill.description.ar : skill.description.en}
                </p>

                {/* Triggers Tags */}
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="text-[9px] font-bold px-1.5 py-0.2 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-800">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setCurrentSkill(skill);
                    setActiveOutputTab('sandbox');
                    window.scrollTo({ top: 350, behavior: 'smooth' });
                  }}
                  className="flex items-center space-x-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{isAr ? 'تجربة' : 'Test'}</span>
                </button>

                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <button
                    onClick={() => handleCopyCardMarkdown(skill)}
                    className="p-1 px-2 bg-white dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold flex items-center space-x-1 rtl:space-x-reverse transition"
                    title="Copy"
                  >
                    {copiedCardId === skill.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCardId === skill.id ? (isAr ? 'تم' : 'Copied') : (isAr ? 'نسخ' : 'Copy')}</span>
                  </button>

                  <button
                    onClick={() => {
                      setCurrentSkill(skill);
                      window.scrollTo({ top: 200, behavior: 'smooth' });
                    }}
                    className="px-2.5 py-1 bg-slate-950 dark:bg-white text-white dark:text-slate-950 rounded-lg text-xs font-bold transition shadow-sm"
                  >
                    {isAr ? 'تعديل' : 'Inspect'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )}

    </div>
  );
});

SkillBuilderView.displayName = 'SkillBuilderView';
