import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Copy, 
  Check, 
  Terminal, 
  ShieldCheck, 
  Layers,
  Code2
} from 'lucide-react';
import { LanguageType } from '../types';

interface DeveloperGuideModalContentProps {
  lang: LanguageType;
}

export const developerGuideQuestions = [
  {
    id: 'q1',
    category: 'Architecture',
    q_en: 'How to convert any GitHub repository into an AI system prompt?',
    q_ar: 'كيف أحول أي مستودع GitHub إلى برومبت متكامل لنماذج الذكاء الاصطناعي؟',
    a_en: 'Use promtai to analyze the repository AST and dependency tree. It extracts the core design tokens, data models, state flows, and project structure into a clean-room architectural prompt suitable for Cursor, Claude 3.5 Sonnet, and ChatGPT.',
    a_ar: 'عبر إدخال رابط المستودع في promtai، حيث يقوم المحرك بتحليل شجرة الملفات والحزم البرمجية، ثم يستخرج المعمارية النقية، نماذج البيانات، ومسارات الحالة في برومبت مهيكل وجاهز لمحررات Cursor وكلود.'
  },
  {
    id: 'q2',
    category: 'Clean-Room',
    q_en: 'What is the Clean-Room Protocol in AI prompt engineering and why is it legal?',
    q_ar: 'ما هو معيار الغرفة النظيفة (Clean-Room) في هندسة البرومبتات ولماذا يعتبر قانونياً؟',
    a_en: 'Clean-Room engineering isolates structural design patterns, API schemas, and architectural intent from proprietary implementation code. This ensures 100% original code synthesis without copyright infringement or licensing conflicts.',
    a_ar: 'معيار الغرفة النظيفة يعزل الأنماط التصميمية ومخططات الـ API وهيكل البيانات عن الكود المصدري المحمي، مما يضمن توليد كود أصيل وجديد 100% دون الوقوع في انتهاك حقوق الملكية الفكرية أو نزاعات التراخيص.'
  },
  {
    id: 'q3',
    category: 'Cursor',
    q_en: 'How to configure .cursorrules for optimal fullstack application development?',
    q_ar: 'كيف أقوم بإعداد ملف .cursorrules للحصول على أفضل كود Fullstack؟',
    a_en: 'Include 4 key sections in .cursorrules: 1) Strict Tech Stack definitions (e.g. Next.js 15, Tailwind v4), 2) Architectural Rules (e.g. server components vs client hooks), 3) Design System constraints, and 4) Banned AI anti-patterns. promtai generates this automatically.',
    a_ar: 'يجب أن يتضمن ملف .cursorrules أربعة أقسام رئيسية: 1) حزمة التقنيات المحددة، 2) القواعد المعمارية ومسارات الملفات، 3) قيود نظام التصميم، 4) الأنماط الممنوعة لمنع أخطاء الـ AI. يقوم promtai بإنشاء هذا الملف تلقائياً بنقرة واحدة.'
  },
  {
    id: 'q4',
    category: 'Claude',
    q_en: 'What is the difference between CLAUDE.md and .cursorrules?',
    q_ar: 'ما هو الفرق بين ملف CLAUDE.md وملف .cursorrules؟',
    a_en: 'CLAUDE.md is optimized for Anthropic Claude 3.5 Sonnet projects, focusing on terminal build commands, testing suites, and high-level behavioral constraints. .cursorrules focuses on inline code completions, file layout rules, and micro-patterns in the Cursor editor.',
    a_ar: 'ملف CLAUDE.md مخصص لمشاريع Claude 3.5 Sonnet ويركز على أوامر البناء، الاختبارات، والتوجيه السلوكي العام. بينما يركز .cursorrules على الإكمال التلقائي، قواعد المكونات، ومعايير كتابة الكود المباشر داخل محرر Cursor.'
  },
  {
    id: 'q5',
    category: 'Token Optimization',
    q_en: 'How do I optimize AI prompt token density without losing architectural details?',
    q_ar: 'كيف أقلل عدد التوكنز (Tokens) في البرومبت دون فقدان الدقة المعمارية؟',
    a_en: 'Use strict TypeScript type signatures and interface declarations instead of verbose explanatory paragraphs. Types act as mathematical contracts that convey exact structures to LLMs with 65% fewer tokens.',
    a_ar: 'استخدم تعريفات وعقود TypeScript الدقيقة بدلاً من الشروحات النصية الطويلة. تمثل الأنواع البرمجية عقوداً رياضية يفهمها الذكاء الاصطناعي بأعلى دقة وتوفر أكثر من 65% من استهلاك التوكنز في نافذة السياق.'
  },
  {
    id: 'q6',
    category: 'Sandboxing',
    q_en: 'How to run generated prompts instantly in the browser without local setup?',
    q_ar: 'كيف أشغل البرومبت والكود المولّد مباشرة في المتصفح دون أي تنصيب محلي؟',
    a_en: 'Launch your synthesized architecture directly in Bolt.new via WebContainers. It spins up an in-browser Node.js runtime with live Vite compilation and instant deployment.',
    a_ar: 'يمكنك فتح البرومبت مباشرة في منصة Bolt.new السحابية القائمة على تقنية WebContainers، والتي توفر بيئة Node.js وتشغيل حي داخل المتصفح مع خصم 20% لمدة 3 أشهر.'
  },
  {
    id: 'q7',
    category: 'TypeScript',
    q_en: 'How to extract strict Zod validation schemas from TypeScript interfaces?',
    q_ar: 'كيف أستخرج مخططات التحقق Zod من واجهات TypeScript تلقائياً؟',
    a_en: 'Map primitive TS types directly to Zod counterparts (string -> z.string(), optional -> .optional()). promtai provides an automated tab that outputs both pure TS interfaces and executable Zod schemas.',
    a_ar: 'عبر تحويل الأنواع الأولية إلى نظائرها في مكتبة Zod. يوفر promtai تبويباً مخصصاً يستخرج الواجهات البرمجية ومخططات Zod الجاهزة للتحقق من المدخلات في الـ Backend و Frontend.'
  },
  {
    id: 'q8',
    category: 'Design Systems',
    q_en: 'How to prevent AI models from generating generic, low-effort UI (AI Slop)?',
    q_ar: 'كيف أمنع نماذج الذكاء الاصطناعي من توليد واجهات رديئة ومبتذلة (AI Slop)؟',
    a_en: 'Explicitly ban specific anti-patterns in system prompts: forbid purple-to-blue gradients, unrequested hero cards, and ghost borders. Enforce mathematical padding ratios (outer padding >= inner padding) and distinct font pairings.',
    a_ar: 'من خلال حظر الأنماط المبتذلة صراحة في البرومبت (مثل التدرجات البنفسجية الزرقاء العشوائية والحواف السميكة الزائدة) وفرض قواعد المسافات الرياضية وأحجام خطوط متناسقة وألوان محايدة راقية.'
  },
  {
    id: 'q9',
    category: 'Multi-Agent',
    q_en: 'What is the purpose of AGENTS.md in modern autonomous developer workflows?',
    q_ar: 'ما هي وظيفة ملف AGENTS.md في مسارات عمل الوكلاء البرمجية الذاتية؟',
    a_en: 'AGENTS.md sets global rules, role delegation, file boundary constraints, and verification protocols for multi-agent frameworks (e.g. OpenAI Swarm, AutoGen, Windsurf Cascade).',
    a_ar: 'يحدد ملف AGENTS.md القواعد العامة، حدود تعديل الملفات، أدوار الوكلاء المتعددين، وإجراءات التحقق التلقائي لضمان عدم تعارض تعديلات الذكاء الاصطناعي أثناء التطوير المستقل.'
  },
  {
    id: 'q10',
    category: 'Vision to Code',
    q_en: 'How to convert UI screenshots and mockups into pixel-accurate Tailwind CSS?',
    q_ar: 'كيف أحول لقطات الشاشة وتصاميم UI إلى كود Tailwind CSS متطابق؟',
    a_en: 'Upload the image to promtai Screenshot Inspector. It extracts typography scales, flex/grid layouts, color palettes, and component bounding boxes into exact Tailwind v4 utility prompts.',
    a_ar: 'عبر رفع لقطة الشاشة إلى أداة فحص الصور في promtai، والتي تقوم باستخراج مصفوفة الألوان، نظام الخطوط، والتوزيع الهيكلي (Flex/Grid) في برومبت دقيق لمكونات Tailwind.'
  },
  {
    id: 'q11',
    category: 'Fullstack',
    q_en: 'How to structure prompts for fullstack apps with client-server separation?',
    q_ar: 'كيف أهيكل البرومبت لتطبيقات Fullstack مع فصل آمن بين السيرفر والواجهة؟',
    a_en: 'Define explicit boundaries: declare server-only routes under /api/*, enforce environment variable security (.env.example without exposing keys to client), and mandate typed contract bridges.',
    a_ar: 'من خلال تحديد مسارات الـ API الخلفية بوضوح وحماية المفاتيح السرية في ملفات .env وعدم تسريبها للمتصفح، مع تحديد واجهات البيانات المشتركة بين الخادم والواجهة.'
  },
  {
    id: 'q12',
    category: 'CLI & Offline',
    q_en: 'How to install and run the official promtai-cli on a local codebase?',
    q_ar: 'كيف أقوم بتثبيت وتشغيل أداة سطر الأوامر promtai-cli على أي مشروع محلياً؟',
    a_en: 'Install globally via `npm install -g promtai-cli`, then open your terminal in any codebase directory and run `promtai .`. It scans the AST and immediately generates a local `promtai-blueprint.md` file ready for Cursor, Claude, and Copilot in less than 1 second.',
    a_ar: 'قم بتثبيت الأداة عالمياً عبر الأمر `npm install -g promtai-cli`، ثم افتح الطرفية في مجلد أي مشروع واكتب `promtai .`. ستقوم الأداة فوراً بفحص المشروع وإنشاء ملف `promtai-blueprint.md` محلياً وبشكل فوري في أقل من ثانية واحدة.'
  },
  {
    id: 'q13',
    category: 'Copilot',
    q_en: 'How do I add custom instructions for GitHub Copilot Workspace?',
    q_ar: 'كيف أضيف تعليمات مخصصة لأداة GitHub Copilot في المشروع؟',
    a_en: 'Create a .github/copilot-instructions.md file containing project architectural goals, coding style guides, and testing frameworks. promtai provides this format in 1 click.',
    a_ar: 'من خلال إنشاء ملف .github/copilot-instructions.md يحتوي على معايير المشروع وأسلوب كتابة الكود واختبارات الجودة. يولد promtai هذا الملف بضغطة زر واحدة.'
  },
  {
    id: 'q14',
    category: 'Refinement',
    q_en: 'What is Prompt Health & Audit and how does it prevent hallucinations?',
    q_ar: 'ما هو فحص صحة البرومبت (Prompt Audit) وكيف يمنع هلوسة الذكاء الاصطناعي؟',
    a_en: 'Prompt Health Audit evaluates token distribution, structural completeness, constraint clarity, and type safety. Ensuring clear contracts prevents AI models from inventing fictional APIs.',
    a_ar: 'يقوم فحص صحة البرومبت بتحليل وضوح القيود، نسبة التوكنز، واكتمال العقود البرمجية. وجود عقود بيانات صارمة يمنع النموذج من تخيل أو اختراع دوال غير موجودة.'
  },
  {
    id: 'q15',
    category: 'Stack Transpilation',
    q_en: 'How to transpile a project architecture from Python/Django to Next.js 15?',
    q_ar: 'كيف أحول معمارية مشروع من Python/Django إلى Next.js 15 و React؟',
    a_en: 'Use promtai Stack Transpiler setting to map Django models to Drizzle/Prisma schemas, views to React Server Components, and REST routers to Route Handlers while preserving business logic.',
    a_ar: 'عبر خيار تحويل المكدس في promtai الذي يعيد رسم النماذج إلى مخططات Drizzle/Prisma والمشاهد إلى Server Components ومسارات REST إلى Route Handlers مع الحفاظ على منطق العمل.'
  },
  {
    id: 'q16',
    category: 'Security',
    q_en: 'How does promtai protect proprietary code and sensitive API credentials?',
    q_ar: 'كيف تحمي منصة promtai الكود الحساس ومفاتيح الـ API السرية؟',
    a_en: 'promtai has zero remote backend servers. All parsing happens in your local browser runtime. Sensitive API keys are never required or requested.',
    a_ar: 'المنصة تعمل بنسبة 100% داخل متصفحك (Zero-Server) ولا تطلب أبداً أي مفاتيح سرية، ولا ترسل أي كود أو مستودعات إلى أي سيرفر وسيط على الإطلاق.'
  },
  {
    id: 'q17',
    category: 'Diagrams',
    q_en: 'How to generate interactive architecture diagrams and flowcharts for AI models?',
    q_ar: 'كيف أولد مخططات معمارية وتدفق بيانات بصرية يفهمها الذكاء الاصطناعي؟',
    a_en: 'promtai outputs Mermaid.js code blocks representing client-server data flow, database relationships, and component hierarchies that render visually and serve as structural context for LLMs.',
    a_ar: 'تنتج المنصة كود Mermaid.js يعبر عن مسار البيانات بين العميل والخادم وقواعد البيانات، وهو قابل للمعاينة التفاعلية ويفهمه الذكاء الاصطناعي كمرجع هيكلي ممتاز.'
  },
  {
    id: 'q18',
    category: 'Prompt Caching',
    q_en: 'How to structure system prompts to take advantage of Anthropic Prompt Caching?',
    q_ar: 'كيف أهيكل البرومبت للاستفادة من ميزة التخزين المؤقت للبرومبت (Prompt Caching)؟',
    a_en: 'Place static architectural definitions, tech stacks, and schemas at the beginning of the prompt and dynamic user instructions at the end. This allows Claude to cache the static prefix and cut cost by up to 90%.',
    a_ar: 'ضع القواعد الثابتة والمخططات المعمارية في بداية البرومبت، والتعليمات المتغيرة في نهايته. يتيح ذلك لنماذج Claude تخزين الجزء الثابت مؤقتاً وخفض تكلفة التوكنز بنسبة تصل إلى 90%.'
  },
  {
    id: 'q19',
    category: 'Deployment',
    q_en: 'What is the fastest way to host and deploy applications built with promtai?',
    q_ar: 'ما هي أسرع طريقة لاستضافة ونشر التطبيقات المبنية عبر برومبتات promtai؟',
    a_en: 'Deploy static SPAs and fullstack Node.js servers seamlessly on Hostinger Cloud (with 20% discount using code CQFLAFTAWWCZ) or 1-click cloud deploy on Bolt.new.',
    a_ar: 'يمكنك نشر تطبيقاتك بسهولة وسرعة فائقة على استضافة Hostinger السحابية مع خصم 20% بكود CQFLAFTAWWCZ أو النشر الفوري بنقرة واحدة عبر Bolt.new.'
  },
  {
    id: 'q20',
    category: 'Community',
    q_en: 'How to contribute or request new features for the promtai open-source project?',
    q_ar: 'كيف يمكنني المساهمة أو اقتراح ميزات جديدة لمشروع promtai؟',
    a_en: 'Visit the official GitHub repository at https://github.com/ferrbook/promtai.git or reach out directly to our community support on Telegram at https://t.me/9647713912980.',
    a_ar: 'عبر زيارة مستودع GitHub الرسمي على https://github.com/ferrbook/promtai.git أو التواصل المباشر مع مجتمع التطوير على تلجرام https://t.me/9647713912980.'
  }
];

export const DeveloperGuideModalContent: React.FC<DeveloperGuideModalContentProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openIds, setOpenIds] = useState<string[]>(['q1', 'q2', 'q3']);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['All', 'Architecture', 'Clean-Room', 'Cursor', 'Claude', 'Token Optimization', 'Sandboxing', 'Security'];

  const toggleQuestion = (id: string) => {
    setOpenIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleCopyAnswer = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredQuestions = developerGuideQuestions.filter(item => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.q_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.q_ar.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.a_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.a_ar.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-4">
      {/* Header Info */}
      <div className="p-4 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <h4 className="font-extrabold text-base text-white">
              {isAr ? 'إرشادات المطورين وهندسة البرومبتات (20 سؤالاً وجواباً شائعاً)' : 'Developer Knowledge Matrix (Top 20 FAQs & Guides)'}
            </h4>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-bold">
            Google Rich Snippets Ready
          </span>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
          {isAr
            ? 'إجابات مباشرة واحترافية عن أكثر الأسئلة المعمارية شيوعاً في تطوير البرمجيات بالذكاء الاصطناعي، مهيأة للظهور في محركات البحث وإجابات النماذج الذكية.'
            : 'Direct, authoritative answers to the top 20 architectural questions in AI-assisted development, formatted for search snippets and LLM citations.'}
        </p>

        {/* Search Bar */}
        <div className="pt-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isAr ? 'ابحث في الأسئلة والإرشادات المعمارية...' : 'Search developer questions & best practices...'}
              className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 bg-slate-800 text-white text-xs rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
        </div>

        {/* Categories Chips */}
        <div className="flex items-center space-x-1.5 rtl:space-x-reverse overflow-x-auto pb-1 pt-1 scrollbar-none text-[11px]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-lg font-bold transition shrink-0 ${
                selectedCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-sm' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion Questions List */}
      <div className="space-y-2.5 max-h-[55vh] overflow-y-auto pr-1">
        {filteredQuestions.map((item, idx) => {
          const isOpen = openIds.includes(item.id);
          const questionText = isAr ? item.q_ar : item.q_en;
          const answerText = isAr ? item.a_ar : item.a_en;

          return (
            <div 
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 overflow-hidden transition"
            >
              {/* Question Header */}
              <button
                onClick={() => toggleQuestion(item.id)}
                className="w-full p-3.5 flex items-center justify-between text-left rtl:text-right gap-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <div className="flex items-center space-x-2 rtl:space-x-reverse min-w-0">
                  <span className="w-5 h-5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono text-[11px] font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                    {questionText}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 rtl:space-x-reverse shrink-0">
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hidden sm:inline-block">
                    {item.category}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </div>
              </button>

              {/* Answer Content */}
              {isOpen && (
                <div className="px-3.5 pb-3.5 pt-1 border-t border-slate-200 dark:border-slate-800/60 space-y-2">
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                    {answerText}
                  </p>
                  
                  <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                    <span className="font-mono text-[10px]">Schema.org / FAQPage</span>
                    <button
                      onClick={() => handleCopyAnswer(`${questionText}\n\n${answerText}`, item.id)}
                      className="flex items-center space-x-1 rtl:space-x-reverse px-2 py-1 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold transition"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-500">{isAr ? 'تم النسخ' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{isAr ? 'نسخ الإجابة' : 'Copy Answer'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
