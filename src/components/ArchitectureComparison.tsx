import React, { useState } from 'react';
import { 
  GitCompare, 
  Sparkles, 
  Copy, 
  Check, 
  Download, 
  Zap, 
  Layers, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Code2
} from 'lucide-react';
import { LanguageType, ComparisonResult } from '../types';
import { translations } from '../utils/translations';
import { compareArchitectures } from '../utils/reverseEngine';

interface ArchitectureComparisonProps {
  lang: LanguageType;
}

export const ArchitectureComparison: React.FC<ArchitectureComparisonProps> = React.memo(({ lang }) => {
  const t = translations[lang];
  const [urlA, setUrlA] = useState('https://github.com/vercel/next.js');
  const [urlB, setUrlB] = useState('https://github.com/vitejs/vite');
  const [loading, setLoading] = useState(false);
  const [comparison, setComparison] = useState<ComparisonResult | null>(null);
  const [copied, setCopied] = useState(false);

  const presets = [
    { label: 'Next.js vs Vite SPA', a: 'https://github.com/vercel/next.js', b: 'https://github.com/vitejs/vite' },
    { label: 'Supabase vs Firebase', a: 'https://github.com/supabase/supabase', b: 'https://github.com/firebase/firebase-js-sdk' },
    { label: 'Linear vs Excalidraw', a: 'https://linear.app', b: 'https://github.com/excalidraw/excalidraw' },
  ];

  const handleCompare = async () => {
    if (!urlA.trim() || !urlB.trim()) return;
    setLoading(true);
    try {
      const res = await compareArchitectures(urlA, urlB);
      setComparison(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyHybrid = () => {
    if (!comparison) return;
    navigator.clipboard.writeText(comparison.hybridPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadHybrid = () => {
    if (!comparison) return;
    const blob = new Blob([comparison.hybridPrompt], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hybrid-cleanroom-prompt.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 text-left">
      {/* Input Header Box */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 border-2 border-slate-900 flex items-center justify-center">
              <GitCompare className="w-4 h-4 text-indigo-700" />
            </div>
            <h3 className="text-base sm:text-lg font-black text-slate-950">
              {t.compareHeader}
            </h3>
          </div>
          <p className="text-xs text-slate-600 font-medium">
            {t.compareSub}
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-bold text-slate-500">
            {lang === 'ar' ? 'أمثلة سريعة:' : 'Quick Presets:'}
          </span>
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => { setUrlA(p.a); setUrlB(p.b); }}
              className="text-xs px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg border border-slate-300 transition-all"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Two URL Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {lang === 'ar' ? 'المعمارية الأولى (A):' : 'Architecture A (URL / Repo):'}
            </label>
            <input
              type="text"
              value={urlA}
              onChange={(e) => setUrlA(e.target.value)}
              placeholder={t.inputPlaceholderCompareA}
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border-2 border-slate-900 bg-slate-50 font-mono focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {lang === 'ar' ? 'المعمارية الثانية (B):' : 'Architecture B (URL / Repo):'}
            </label>
            <input
              type="text"
              value={urlB}
              onChange={(e) => setUrlB(e.target.value)}
              placeholder={t.inputPlaceholderCompareB}
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border-2 border-slate-900 bg-slate-50 font-mono focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <button
          onClick={handleCompare}
          disabled={loading}
          className="w-full sm:w-auto px-6 py-3 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] active:translate-x-[2px] active:translate-y-[2px] flex items-center justify-center space-x-2 rtl:space-x-reverse transition-all"
        >
          {loading ? (
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>{t.generating}</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{t.compareBtn}</span>
            </>
          )}
        </button>
      </div>

      {/* Comparison Results */}
      {comparison && (
        <div className="space-y-6">
          {/* Side by Side Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Architecture A Card */}
            <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] space-y-3">
              <div className="flex items-center justify-between border-b-2 border-slate-100 pb-2">
                <h4 className="font-extrabold text-sm text-indigo-950 truncate">{comparison.sourceA.title}</h4>
                <span className="text-xs px-2 py-0.5 bg-indigo-50 text-indigo-700 font-bold rounded-md border border-indigo-200">
                  {comparison.sourceA.architectureType}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-bold text-slate-500 block mb-1">{t.detectedStack}:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {comparison.sourceA.stack.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-800 font-medium rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-bold text-emerald-700 block mb-1">{t.strengths}:</span>
                  <ul className="space-y-1">
                    {comparison.sourceA.strengths.map((str, i) => (
                      <li key={i} className="flex items-start space-x-1.5 rtl:space-x-reverse text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="font-bold text-amber-700 block mb-1">{t.weaknesses}:</span>
                  <ul className="space-y-1">
                    {comparison.sourceA.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start space-x-1.5 rtl:space-x-reverse text-slate-600">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between font-bold">
                  <span className="text-slate-500">{t.bundleWeight}:</span>
                  <span className="text-slate-900">{comparison.sourceA.bundleWeight}</span>
                </div>
              </div>
            </div>

            {/* Architecture B Card */}
            <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] space-y-3">
              <div className="flex items-center justify-between border-b-2 border-slate-100 pb-2">
                <h4 className="font-extrabold text-sm text-emerald-950 truncate">{comparison.sourceB.title}</h4>
                <span className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded-md border border-emerald-200">
                  {comparison.sourceB.architectureType}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-bold text-slate-500 block mb-1">{t.detectedStack}:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {comparison.sourceB.stack.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-800 font-medium rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-bold text-emerald-700 block mb-1">{t.strengths}:</span>
                  <ul className="space-y-1">
                    {comparison.sourceB.strengths.map((str, i) => (
                      <li key={i} className="flex items-start space-x-1.5 rtl:space-x-reverse text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="font-bold text-amber-700 block mb-1">{t.weaknesses}:</span>
                  <ul className="space-y-1">
                    {comparison.sourceB.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start space-x-1.5 rtl:space-x-reverse text-slate-600">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between font-bold">
                  <span className="text-slate-500">{t.bundleWeight}:</span>
                  <span className="text-slate-900">{comparison.sourceB.bundleWeight}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Hybrid Synthesis */}
          <div className="bg-slate-950 text-white p-5 sm:p-6 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Zap className="w-5 h-5 text-amber-300" />
                <h4 className="font-extrabold text-sm sm:text-base text-white">
                  {t.hybridRecommendationTitle}
                </h4>
              </div>

              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <button
                  onClick={handleCopyHybrid}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg border border-slate-700 flex items-center space-x-1.5 rtl:space-x-reverse transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t.copied : t.copyPrompt}</span>
                </button>
                <button
                  onClick={handleDownloadHybrid}
                  className="px-3 py-1.5 bg-white text-slate-950 hover:bg-slate-100 text-xs font-bold rounded-lg border border-slate-900 flex items-center space-x-1.5 rtl:space-x-reverse transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.downloadSingle}</span>
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              {comparison.hybridRecommendation.summary}
            </p>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1 text-xs">
              <span className="font-bold text-amber-300 block">
                {lang === 'ar' ? 'لماذا هذا الهجين المعماري؟' : 'Why this Hybrid Architecture?'}
              </span>
              <p className="text-slate-300">{comparison.hybridRecommendation.whyThisHybrid}</p>
            </div>

            {/* Hybrid Code Block Preview */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400 block">{t.hybridPromptTitle}:</span>
              <pre className="p-4 bg-slate-900 rounded-xl text-xs font-mono text-slate-200 overflow-x-auto max-h-64 whitespace-pre-wrap leading-relaxed border border-slate-800">
                {comparison.hybridPrompt}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

ArchitectureComparison.displayName = 'ArchitectureComparison';
