import React from 'react';
import { Sparkles, ShieldCheck, Zap, Server, Code2, Globe, Cpu, Lock, Layers, RefreshCw, FileCode, CheckCircle2 } from 'lucide-react';
import { LanguageType } from '../types';

interface FeaturesModalContentProps {
  lang: LanguageType;
}

export const FeaturesModalContent: React.FC<FeaturesModalContentProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  const featureCards = [
    {
      icon: ShieldCheck,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800',
      title: isAr ? 'معيار الغرفة النظيفة (Clean-Room Protocol)' : 'Clean-Room Protocol Standard',
      desc: isAr 
        ? 'استخراج المعمارية والأنماط الهندسية فقط بدون نسخ أي كود محمي بحقوق الملكية الفكرية، لضمان استقلالية وأصالة 100% لمشروعك الجديد.'
        : 'Reverse engineers purely structural design tokens, API patterns, and data schemas without lifting copyrighted code.'
    },
    {
      icon: Cpu,
      color: 'text-indigo-600 dark:text-indigo-400',
      bg: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800',
      title: isAr ? 'حزم القواعد للوكلاء المتعددين (Multi-Agent Rule Packs)' : 'Multi-Agent Rule Packs',
      desc: isAr 
        ? 'توليد ملفات .cursorrules و CLAUDE.md و AGENTS.md و copilot-instructions.md مهيأة بالكامل للمحررات الذكية فورياً.'
        : '1-click download of unified rules for Cursor, Claude 3.5, GitHub Copilot, and Windsurf IDEs.'
    },
    {
      icon: Lock,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800',
      title: isAr ? 'خصوصية ومعالجة محلية 100% (Zero-Server)' : '100% Zero-Server Privacy',
      desc: isAr 
        ? 'كافة عمليات التحليل واستخراج الأنماط وبناء البرومبت تجري داخل متصفحك محلياً بدون إرسال بياناتك لأي خوادم وسيطة.'
        : 'All extraction and synthesis run locally via client-side Web Workers and Canvas APIs. Zero tracking.'
    },
    {
      icon: RefreshCw,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800',
      title: isAr ? 'إعادة بناء المكدس (Stack Transpilation Engine)' : 'Stack Transpilation Engine',
      desc: isAr 
        ? 'إمكانية تحويل معمارية المشروع من لغة أو إطار عمل إلى آخر فورياً (مثلاً من Django إلى Next.js 15 أو FastAPI).'
        : 'Cross-framework architectural transliteration from legacy stacks to modern React 19, Bun, Next.js, or Go.'
    },
    {
      icon: Zap,
      color: 'text-amber-500 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
      title: isAr ? 'تكامل فوري مع Bolt.new (20% Off)' : 'Instant Bolt.new In-Browser IDE',
      desc: isAr 
        ? 'نقل البرومبت والهيكل المعماري مباشرة لتشغيله في بيئة WebContainers السحابية وتجربته فورياً بنقرة واحدة.'
        : 'Live 1-click cloud sandbox execution inside Bolt.new with 20% off for 3 months.'
    },
    {
      icon: Layers,
      color: 'text-pink-600 dark:text-pink-400',
      bg: 'bg-pink-50 dark:bg-pink-950/40 border-pink-200 dark:border-pink-800',
      title: isAr ? 'مخططات ومقارنة المعماريات (Visual Flowcharts)' : 'Visual Architecture Flowcharts',
      desc: isAr 
        ? 'توليد مخططات تدفق البيانات والعلاقات بين الوحدات البرمجية ومقارنة مستودعين جنباً إلى جنب مع دمج ميزاتهما.'
        : 'Automatic component graph generation, schema modeling, and hybrid architectural diffing.'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="p-4 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h4 className="font-extrabold text-base text-white">
            {isAr ? 'المصفوفة المعمارية الشاملة لمنظومة promtai' : 'promtai Full Architectural Capabilities'}
          </h4>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
          {isAr
            ? 'المحرك البرمجي الأكثر تطوراً لهندسة البرومبتات العكسية، تحويل أي مستودع GitHub أو موقع إلكتروني أو لقطة شاشة إلى تعليمات ذكاء اصطناعي احترافية ونقية 100%.'
            : 'The state-of-the-art reverse-engineering prompt engine for turning public repositories and URLs into production-grade AI system blueprints.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {featureCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className={`p-3.5 rounded-xl border ${card.bg} space-y-1.5 transition`}>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Icon className={`w-4 h-4 ${card.color} shrink-0`} />
                <h5 className="font-bold text-xs text-slate-900 dark:text-white">
                  {card.title}
                </h5>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {card.desc}
              </p>
            </div>
          );
        })}
      </div>

      <div className="p-3 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-center text-xs text-slate-600 dark:text-slate-400 font-medium">
        {isAr 
          ? '🛡️ كود مجاني ومفتوح المصدر 100% | يعمل بدون إنترنت (PWA) | لا يتطلب أي تسجيل دخول'
          : '🛡️ 100% Free & Open Source | PWA Offline Capable | Zero Sign-up Required'}
      </div>
    </div>
  );
};
