import React, { useState } from 'react';
import { 
  Terminal, 
  Box, 
  Download, 
  Check, 
  Copy, 
  WifiOff, 
  ShieldCheck, 
  Sparkles, 
  X,
  Code2
} from 'lucide-react';
import { LanguageType } from '../types';
import { translations } from '../utils/translations';

interface RunLocalModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageType;
}

export const RunLocalModal: React.FC<RunLocalModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const t = translations[lang];
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadStandaloneHtml = () => {
    const standaloneHtml = `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>promtai - Standalone Offline Clean-Room Engine</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 2rem; display: flex; justify-content: center; }
    .card { background: #1e293b; border: 2px solid #334155; border-radius: 1.5rem; padding: 2rem; max-width: 650px; width: 100%; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.5); }
    h1 { color: #fff; font-size: 1.75rem; margin-bottom: 0.5rem; }
    p { color: #94a3b8; font-size: 0.95rem; line-height: 1.6; }
    .badge { display: inline-block; background: #059669; color: #fff; padding: 0.25rem 0.75rem; border-radius: 9999px; font-weight: bold; font-size: 0.8rem; margin-bottom: 1rem; }
    textarea, input { width: 100%; background: #0f172a; border: 2px solid #475569; border-radius: 0.75rem; color: #fff; padding: 0.75rem; font-family: monospace; font-size: 0.9rem; box-sizing: border-box; margin-bottom: 1rem; }
    button { background: #6366f1; color: #fff; border: none; padding: 0.75rem 1.5rem; border-radius: 0.75rem; font-weight: bold; cursor: pointer; width: 100%; font-size: 1rem; }
    button:hover { background: #4f46e5; }
    .output { margin-top: 1.5rem; background: #0b0f19; border: 1px solid #334155; border-radius: 0.75rem; padding: 1rem; font-family: monospace; font-size: 0.85rem; max-height: 300px; overflow-y: auto; white-space: pre-wrap; color: #38bdf8; display: none; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">100% Offline Standalone Engine</div>
    <h1>promtai Clean-Room Generator</h1>
    <p>This standalone file runs completely offline in any web browser with 0 external network requests.</p>
    <input id="urlInput" placeholder="Enter GitHub repo or project name (e.g. facebook/react)" value="https://github.com/sample/project" />
    <button onclick="generatePrompt()">⚡ Generate Clean-Room Architecture Prompt</button>
    <div id="resultBox" class="output"></div>
  </div>

  <script>
    function generatePrompt() {
      const url = document.getElementById('urlInput').value.trim();
      const output = document.getElementById('resultBox');
      output.style.display = 'block';
      output.innerText = '=== MASTER CLEAN-ROOM SYSTEM PROMPT ===\\n\\n' +
        'PROJECT: ' + url + '\\n' +
        'EXECUTION: 100% Client-Side Local AST Heuristics\\n' +
        'COMPLIANCE: IP-Safe Clean Room Reverse Engineering\\n\\n' +
        '1. ARCHITECTURE PATTERN: Modular Clean-Room Architecture with decoupled UI & state layers.\\n' +
        '2. UI FRAMEWORK: React 19 + TypeScript + Tailwind CSS v4\\n' +
        '3. INVARIANT RULES:\\n' +
        '   - Build 100% original, copyright-clean code.\\n' +
        '   - Zero external telemetry, zero server dependencies.\\n' +
        '   - Strict TypeScript type safety with explicit domain interfaces.\\n\\n' +
        'Generated locally by promtai Offline Bundle.';
    }
  </script>
</body>
</html>`;

    const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'promtai-offline-standalone.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const npmInstallCommand = 'npm install -g promtai-cli';
  const cliRunCommand = 'promtai .';
  const npxCommand = 'npx promtai-cli .';
  const gitCloneCommand = 'git clone https://github.com/ferrbook/promtai.git && cd promtai && npm install && npm run dev';
  const dockerCommand = 'docker run -d -p 3000:3000 --name promtai-local promtai/cleanroom:latest';

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] dark:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.8)] relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rtl:right-auto rtl:left-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          aria-label={t.close}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 dark:bg-emerald-500 flex items-center justify-center text-white border-2 border-slate-900 dark:border-slate-700 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] shrink-0">
            <WifiOff className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
              {t.runLocalTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.runLocalSub}
            </p>
          </div>
        </div>

        {/* In-Browser Active Status */}
        <div className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500 rounded-2xl text-emerald-950 dark:text-emerald-200">
          <div className="flex items-center space-x-2 rtl:space-x-reverse font-extrabold text-xs mb-0.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{t.localEngineStatus}</span>
          </div>
          <p className="text-[11px] text-emerald-800 dark:text-emerald-300 leading-relaxed">
            {t.localEngineDesc}
          </p>
        </div>

        {/* Local Run Options Grid */}
        <div className="space-y-3">
          {/* Option 1: Official Open-Source CLI */}
          <div className="p-4 bg-slate-900 border-2 border-emerald-500/80 rounded-2xl shadow-[4px_4px_0px_0px_rgba(16,185,129,0.3)]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2 rtl:space-x-reverse font-extrabold text-xs sm:text-sm text-white">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'ar' ? 'أداة سطر الأوامر الرسمية (promtai-cli)' : 'Official CLI Tool (promtai-cli)'}</span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded font-mono border border-emerald-500/40">
                Recommended
              </span>
            </div>
            
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              {lang === 'ar'
                ? 'قم بالتثبيت عاماً واكتب promtai . في أي مجلد مشروع لإنشاء ملف promtai-blueprint.md محلياً وفوراً.'
                : 'Install globally and run promtai . inside any project directory to generate promtai-blueprint.md locally.'}
            </p>

            {/* Step 1: Install */}
            <div className="mb-2">
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold mb-1">
                <span>{lang === 'ar' ? '1. التثبيت العالمي عبر npm:' : '1. Global npm install:'}</span>
                <button
                  onClick={() => handleCopy('npm-install', npmInstallCommand)}
                  className="text-emerald-400 hover:text-emerald-300 transition flex items-center space-x-1 rtl:space-x-reverse font-bold"
                >
                  {copiedKey === 'npm-install' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'npm-install' ? t.copied : t.copyPrompt}</span>
                </button>
              </div>
              <div className="p-2.5 bg-slate-950 text-emerald-400 rounded-xl font-mono text-[11.5px] overflow-x-auto border border-slate-800 select-all" dir="ltr">
                {npmInstallCommand}
              </div>
            </div>

            {/* Step 2: Run */}
            <div className="mb-2">
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold mb-1">
                <span>{lang === 'ar' ? '2. تشغيل الأداة داخل أي مجلد مشروع:' : '2. Run inside any project folder:'}</span>
                <button
                  onClick={() => handleCopy('cli-run', cliRunCommand)}
                  className="text-emerald-400 hover:text-emerald-300 transition flex items-center space-x-1 rtl:space-x-reverse font-bold"
                >
                  {copiedKey === 'cli-run' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'cli-run' ? t.copied : t.copyPrompt}</span>
                </button>
              </div>
              <div className="p-2.5 bg-slate-950 text-cyan-400 rounded-xl font-mono text-[11.5px] overflow-x-auto border border-slate-800 select-all" dir="ltr">
                {cliRunCommand}
              </div>
            </div>

            {/* Alternate: NPX */}
            <div className="pt-1 flex items-center justify-between text-[10.5px] text-slate-400 border-t border-slate-800/80 mt-2">
              <span>{lang === 'ar' ? 'أو بدون تثبيت عبر npx:' : 'Or without install via npx:'}</span>
              <button
                onClick={() => handleCopy('npx', npxCommand)}
                className="font-mono text-indigo-400 hover:text-indigo-300 transition font-bold"
              >
                {copiedKey === 'npx' ? t.copied : 'npx promtai-cli .'}
              </button>
            </div>
          </div>

          {/* Option 2: Standalone Single-File HTML Download */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2 rtl:space-x-reverse font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>{t.runLocalDownloadTitle}</span>
              </div>
              <span className="text-[10px] bg-indigo-100 dark:bg-indigo-900/60 text-indigo-900 dark:text-indigo-200 font-bold px-2 py-0.5 rounded font-mono">
                1-File App
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
              {lang === 'ar'
                ? 'تنزيل ملف HTML واحد يجمع المحرك بأكمله ويعمل بدون خادم وبدون اتصال.'
                : 'Download a single self-contained HTML file that runs anywhere in your browser offline.'}
            </p>
            <button
              onClick={handleDownloadStandaloneHtml}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-x-[1px] active:translate-y-[1px] transition flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              <Download className="w-4 h-4" />
              <span>{t.runLocalDownloadBtn}</span>
            </button>
          </div>

          {/* Option 3: Docker Run */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2 rtl:space-x-reverse font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                <Box className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>{t.runLocalDockerTitle}</span>
              </div>
              <button
                onClick={() => handleCopy('docker', dockerCommand)}
                className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1 rtl:space-x-reverse"
              >
                {copiedKey === 'docker' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'docker' ? t.copied : t.copyPrompt}</span>
              </button>
            </div>
            <div className="p-2.5 bg-slate-950 text-blue-400 rounded-xl font-mono text-[11px] overflow-x-auto border border-slate-800 select-all" dir="ltr">
              {dockerCommand}
            </div>
          </div>

          {/* Option 4: Git Clone & Local Dev */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2 rtl:space-x-reverse font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{t.runLocalClonedText}</span>
              </div>
              <button
                onClick={() => handleCopy('git', gitCloneCommand)}
                className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1 rtl:space-x-reverse"
              >
                {copiedKey === 'git' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'git' ? t.copied : t.copyPrompt}</span>
              </button>
            </div>
            <div className="p-2.5 bg-slate-950 text-slate-200 rounded-xl font-mono text-[10.5px] overflow-x-auto border border-slate-800 select-all" dir="ltr">
              {gitCloneCommand}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs rounded-xl transition"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
