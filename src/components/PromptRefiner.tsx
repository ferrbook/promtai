import React, { useState } from 'react';
import { 
  Sliders, 
  Sparkles, 
  Key, 
  ShieldCheck, 
  Send, 
  Check, 
  Copy, 
  AlertCircle 
} from 'lucide-react';
import { LanguageType } from '../types';
import { translations } from '../utils/translations';
import { refinePromptWithDirectives, executeByokAiGeneration } from '../utils/reverseEngine';

interface PromptRefinerProps {
  basePrompt: string;
  lang: LanguageType;
  onPromptUpdated: (newPrompt: string) => void;
}

export const PromptRefiner: React.FC<PromptRefinerProps> = React.memo(({
  basePrompt,
  lang,
  onPromptUpdated,
}) => {
  const t = translations[lang];
  const [directives, setDirectives] = useState('');
  const [rigor, setRigor] = useState<'strict' | 'standard' | 'creative'>('standard');
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState<'gemini' | 'openai'>('gemini');
  const [byokRunning, setByokRunning] = useState(false);
  const [byokError, setByokError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleApplyDirectives = () => {
    const updated = refinePromptWithDirectives(basePrompt, directives, rigor);
    onPromptUpdated(updated);
    setSuccessMsg(lang === 'ar' ? 'تم تحديث البرومبت بنجاح!' : 'Prompt updated with directives!');
    setTimeout(() => setSuccessMsg(null), 2500);
  };

  const handleRunByok = async () => {
    if (!apiKey.trim()) {
      setByokError(lang === 'ar' ? 'يرجى إدخال مفتاح API الخاص بك.' : 'Please enter your API Key.');
      return;
    }
    setByokRunning(true);
    setByokError(null);

    try {
      const refined = await executeByokAiGeneration(basePrompt, apiKey, provider);
      onPromptUpdated(refined);
      setSuccessMsg(lang === 'ar' ? 'تم تحسين البرومبت بالذكاء الاصطناعي بنجاح!' : 'AI Prompt refinement successful!');
    } catch (err: any) {
      setByokError(err.message || 'Failed to call AI provider.');
    } finally {
      setByokRunning(false);
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Directives and Rigor Box */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <Sliders className="w-5 h-5 text-indigo-600" />
          <h4 className="font-extrabold text-sm sm:text-base text-slate-950">
            {t.refineTitle}
          </h4>
        </div>
        <p className="text-xs text-slate-600 font-medium">{t.refineSub}</p>

        {/* Rigor Selector */}
        <div className="space-y-1.5 pt-2">
          <label className="block text-xs font-bold text-slate-700">
            {t.refineToneLabel}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'strict', label: lang === 'ar' ? '🛡️ صارم (Clean-Room فائق)' : '🛡️ Strict Clean-Room' },
              { id: 'standard', label: lang === 'ar' ? '⚖️ متوازن (الافتراضي)' : '⚖️ Standard Balanced' },
              { id: 'creative', label: lang === 'ar' ? '✨ إبداعي وموسع' : '✨ Creative Expansive' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRigor(opt.id as any)}
                className={`py-2 px-3 text-xs font-bold rounded-xl border-2 transition-all ${
                  rigor === opt.id
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-[2px_2px_0px_0px_rgba(79,70,229,1)]'
                    : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Directives Textarea */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700">
            {t.customDirectivesLabel}
          </label>
          <textarea
            rows={3}
            value={directives}
            onChange={(e) => setDirectives(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'مثال: اجعل التصميم يدعم اللغة العربية RTL والوضع الليلي وتخزين البيانات محلياً بـ LocalStorage.'
                : 'e.g. Enforce full Arabic RTL support, dark mode toggle, and offline IndexedDB persistence.'
            }
            className="w-full text-xs sm:text-sm p-3 rounded-xl border-2 border-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
          />
        </div>

        <button
          onClick={handleApplyDirectives}
          className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-x-[1px] active:translate-y-[1px] transition-all flex items-center space-x-2 rtl:space-x-reverse"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{t.applyDirectivesBtn}</span>
        </button>

        {successMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs font-bold text-emerald-800 flex items-center space-x-2 rtl:space-x-reverse">
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}
      </div>

      {/* Client-Side BYOK AI Engine Box */}
      <div className="bg-slate-950 text-white p-5 sm:p-6 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <Key className="w-5 h-5 text-amber-300" />
          <h4 className="font-extrabold text-sm sm:text-base text-white">
            {t.byokTitle}
          </h4>
        </div>
        <p className="text-xs text-slate-300 font-medium leading-relaxed">
          {t.byokSub}
        </p>

        {/* Provider Switcher */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse text-xs font-bold">
          <button
            onClick={() => setProvider('gemini')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              provider === 'gemini' 
                ? 'bg-indigo-600 border-indigo-400 text-white' 
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Google Gemini 1.5 Flash
          </button>
          <button
            onClick={() => setProvider('openai')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              provider === 'openai' 
                ? 'bg-emerald-600 border-emerald-400 text-white' 
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            OpenAI GPT-4o-mini
          </button>
        </div>

        {/* API Key Input */}
        <div className="space-y-1">
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={t.byokApiKeyPlaceholder}
            className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-white focus:outline-none focus:border-amber-400 font-mono"
          />
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-[11px] text-slate-400 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{lang === 'ar' ? 'آمن 100%: المفتاح لا يغادر متصفحك ولا يُخزن في أي سيرفر.' : '100% Client-Side Safe: Key never sent to any intermediate server.'}</span>
          </div>
        </div>

        {byokError && (
          <div className="p-3 bg-red-950/80 border border-red-800 rounded-xl text-xs text-red-300 flex items-center space-x-2 rtl:space-x-reverse">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{byokError}</span>
          </div>
        )}

        <button
          onClick={handleRunByok}
          disabled={byokRunning || !apiKey.trim()}
          className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-xs border transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse ${
            byokRunning || !apiKey.trim()
              ? 'bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed'
              : 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-300 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)]'
          }`}
        >
          {byokRunning ? (
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
              <span>{lang === 'ar' ? 'جاري المعالجة بالذكاء الاصطناعي...' : 'AI Processing in Browser...'}</span>
            </div>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>{t.executeByokBtn}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
});

PromptRefiner.displayName = 'PromptRefiner';
