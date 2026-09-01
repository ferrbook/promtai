import React from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  Code, 
  Cpu, 
  Zap, 
  Sparkles, 
  WifiOff, 
  Layers, 
  Share2, 
  FileCode, 
  Search,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { LanguageType } from '../types';

interface PlatformFeaturesProps {
  lang: LanguageType;
  onOpenModal?: (type: any) => void;
}

export const PlatformFeatures: React.FC<PlatformFeaturesProps> = React.memo(({ lang, onOpenModal }) => {
  const isAr = lang === 'ar';

  const features = [
    {
      icon: ShieldCheck,
      color: 'emerald',
      title: isAr ? 'معمارية الغرفة النظيفة (Clean-Room Protocol)' : 'Clean-Room Architecture Protocol',
      desc: isAr 
        ? 'استخراج أنماط التصميم والروابط المعمارية وقواعد البيانات بدون نسخ كود مصدري أو انتهاك حقوق ملكية فكرية، مما يضمن كوداً أصلياً 100% للشركات والناشئين.'
        : 'Reverse engineer design systems and component graphs without copying source code, delivering 100% copyright-safe boilerplate ready for enterprise.'
    },
    {
      icon: Terminal,
      color: 'indigo',
      title: isAr ? 'دعم موحد لجميع وكلاء البرمجة الذكية' : 'Universal Multi-Agent Protocol Support',
      desc: isAr
        ? 'توليد ملفات التوجيه المخصصة فورياً: .cursorrules لـ Cursor، و CLAUDE.md لـ Claude 3.5، و copilot-instructions.md لـ GitHub Copilot، و AGENTS.md للوكلاء المستقلين.'
        : 'Generate tailored instruction packs for Cursor (.cursorrules), Claude 3.5 (CLAUDE.md), Copilot, Windsurf, and Autonomous Agents with zero manual prompt writing.'
    },
    {
      icon: Code,
      color: 'blue',
      title: isAr ? 'استخراج عقود TypeScript ومخططات Zod' : 'TypeScript & Zod Contract Synthesis',
      desc: isAr
        ? 'توليد واجهات TypeScript دقيقة النمط ومخططات Zod للتحقق من صحة المدخلات وجداول المسارات وواجهات الـ API مباشرة من هيكل الكود أو الموقع.'
        : 'Automatically extract strictly typed domain interfaces, Zod validation schemas, and REST/GraphQL API contracts ready for production pipelines.'
    },
    {
      icon: Zap,
      color: 'amber',
      title: isAr ? 'مُعدّل كثافة التوكنات وتوفير السياق' : 'Prompt Verbosity & Token Optimizer',
      desc: isAr
        ? 'التحكم الذكي بحجم البرومبت عبر 4 مستويات (موجز، متوازن، تفصيلي، شامل) لتوفير ما يصل إلى 65% من استهلاك توكنات نماذج الذكاء الاصطناعي وتجنب تشتت النموذج.'
        : 'Fine-tune prompt density across 4 verbosity tiers to save up to 65% on LLM context windows while preserving architectural precision.'
    },
    {
      icon: WifiOff,
      color: 'emerald',
      title: isAr ? 'خصوصية مطلقة وبناء محلي دون خوادم' : 'Zero-Server Privacy & Offline Execution',
      desc: isAr
        ? 'معالجة AST محلياً 100% في المتصفح. لا تُرسل أي أكواد أو مفاتيح إلى خوادم وسيطة، مع إمكانية التثبيت كتطبيق مستقل (PWA) أو كود أحادي يعمل بدون إنترنت.'
        : 'AST analysis runs 100% client-side. Zero telemetry, zero code transmissions, with offline PWA and single-file HTML executable capabilities.'
    },
    {
      icon: Sparkles,
      color: 'purple',
      title: isAr ? 'التشغيل الفوري على Bolt.new والحاويات السحابية' : 'Instant 1-Click Launch on Bolt.new',
      desc: isAr
        ? 'ربط المعمارية المولدة مباشرة مع بيئات التطوير السحابية المتكاملة مثل Bolt.new لبدء كتابة وتجربة التطبيقات الكاملة داخل المتصفح خلال ثوانٍ.'
        : 'Deploy generated architectural prompts directly to fullstack in-browser AI sandbox environments like Bolt.new in one click.'
    }
  ];

  return (
    <section id="platform-features-section" className="max-w-4xl mx-auto px-4 my-12">
      <div className="bg-slate-50 dark:bg-slate-900/90 rounded-3xl border-2 border-slate-900 dark:border-slate-800 p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)] space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white flex items-center justify-center font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
                {isAr ? 'مميزات المنصة وحلول المطورين' : 'Platform Features & Developer Capabilities'}
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium max-w-xl">
              {isAr 
                ? 'محرك الهندسة العكسية النظيفة الأول لتحويل المستودعات والمواقع إلى برومبتات هيكلية فائقة الدقة لبيئات الذكاء الاصطناعي.'
                : 'The premier clean-room reverse-engineering platform engineered to empower developers with verified prompt architectures.'}
            </p>
          </div>

          <div className="flex items-center space-x-2 rtl:space-x-reverse shrink-0">
            <span className="text-[11px] font-mono font-bold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800">
              SEO Verified 2026
            </span>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {features.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div 
                key={idx}
                className="p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-[2px_2px_0px_0px_rgba(15,23,42,0.6)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.6)] flex flex-col justify-between space-y-3 hover:border-slate-400 dark:hover:border-slate-500 transition"
              >
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-900 dark:text-white border border-slate-200 dark:border-slate-600">
                    <IconComp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-950 dark:text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center space-x-1 rtl:space-x-reverse text-[10px] font-bold text-emerald-600 dark:text-emerald-400 pt-1 border-t border-slate-100 dark:border-slate-700/50">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{isAr ? 'مدعوم محلياً وسحابياً' : 'Zero-Config Client Verified'}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* SEO Quick Keyword Tags */}
        <div className="pt-2 flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-slate-500 dark:text-slate-400">
          <span className="font-bold text-slate-700 dark:text-slate-300 mr-1 rtl:ml-1 rtl:mr-0">Keywords:</span>
          {['Clean-Room Prompting', 'Cursor Rules Generator', 'Claude CLAUDE.md', 'Bolt.new In-Browser IDE', 'TypeScript AST Extraction', 'Zod Schema Synthesizer', 'Zero Server Privacy', 'Offline PWA'].map((kw, i) => (
            <span key={i} className="px-2 py-0.5 bg-slate-200/70 dark:bg-slate-800 rounded-md border border-slate-300/80 dark:border-slate-700">
              #{kw}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
});

PlatformFeatures.displayName = 'PlatformFeatures';
