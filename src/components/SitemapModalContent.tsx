import React, { useState } from 'react';
import { 
  Network, 
  Search, 
  ExternalLink, 
  Sparkles, 
  Terminal, 
  ShieldCheck, 
  Code, 
  FileText, 
  Layers, 
  Zap, 
  Server, 
  Chrome, 
  Play, 
  HelpCircle,
  FolderTree,
  BookOpen
} from 'lucide-react';
import { LanguageType, LegalModalType } from '../types';

interface SitemapModalContentProps {
  lang: LanguageType;
  onNavigate: (type: LegalModalType) => void;
}

export const SitemapModalContent: React.FC<SitemapModalContentProps> = ({ lang, onNavigate }) => {
  const isAr = lang === 'ar';
  const [searchTerm, setSearchTerm] = useState('');

  const sections = [
    {
      category: isAr ? 'الأدوات والمحركات الرئيسية' : 'Core Tools & Generators',
      icon: Terminal,
      items: [
        {
          name: isAr ? 'أداة سطر الأوامر الرسمية (promtai-cli)' : 'Official CLI Tool (npm install -g promtai-cli)',
          desc: isAr ? 'أداة طرفية مفتوحة المصدر لتوليد promtai-blueprint.md محلياً وفوراً بكتابة promtai .' : 'Open-source CLI to generate promtai-blueprint.md locally by running promtai .',
          action: () => onNavigate('run-local'),
          badge: 'CLI Tool'
        },
        {
          name: isAr ? 'أداة تفكيك وتوليد البرومبت (GitHub to Prompt)' : 'GitHub & URL to Prompt Generator',
          desc: isAr ? 'المحرك الرئيسي لتحويل أي مستودع أو رابط إلى برومبت متكامل' : 'Main engine converting repos & URLs into complete AI system prompts',
          action: () => onNavigate(null),
          badge: 'Main Engine'
        },
        {
          name: isAr ? 'حزم القواعد للوكلاء (.cursorrules, CLAUDE.md)' : 'Multi-Agent Rule Packs (.cursorrules, CLAUDE.md)',
          desc: isAr ? 'توليد ملفات التوجيه الذكية لمحررات Cursor و Claude و Copilot' : 'Export unified rules for Cursor, Claude 3.5, and Copilot IDEs',
          action: () => onNavigate(null),
          badge: 'Agents'
        },
        {
          name: isAr ? 'مستخرج مخططات TypeScript و Zod' : 'TypeScript & Zod Schema Synthesizer',
          desc: isAr ? 'استخراج نماذج البيانات والعقود البرمجية تلقائياً' : 'Automated extraction of domain interfaces & Zod validation rules',
          action: () => onNavigate(null),
          badge: 'TS Engine'
        },
        {
          name: isAr ? 'محلل لقطات الشاشة وتصميم الواجهات' : 'UI & Screenshot Reverse Engineering',
          desc: isAr ? 'تحويل تصاميم الصور ولقطات الشاشة إلى كود Tailwind و React' : 'Deconstruct screenshot layouts into responsive Tailwind components',
          action: () => onNavigate(null),
          badge: 'Vision'
        }
      ]
    },
    {
      category: isAr ? 'الإرشادات والمعايير المعمارية' : 'Guides & Standards',
      icon: BookOpen,
      items: [
        {
          name: isAr ? 'إرشادات المطورين (20 سؤال وجواب شائع)' : 'Developer Guidelines (Top 20 FAQs)',
          desc: isAr ? 'أفضل الممارسات لتوجيه الذكاء الاصطناعي وهندسة البرومبتات' : 'Best practices, prompt engineering guides, and search snippets',
          action: () => onNavigate('guide'),
          badge: 'Top Guide'
        },
        {
          name: isAr ? 'معيار الغرفة النظيفة (Clean-Room Protocol)' : 'Clean-Room Architecture Protocol',
          desc: isAr ? 'ضمان أصالة الكود 100% بدون أي انتهاك لحقوق الملكية الفكرية' : '100% legal, copyright-safe boilerplate synthesis standard',
          action: () => onNavigate('cleanroom'),
          badge: 'Standard'
        },
        {
          name: isAr ? 'مميزات المنصة والمصفوفة المعمارية' : 'Platform Features & SEO Matrix',
          desc: isAr ? 'استعراض كافة الإمكانيات والمواصفات الفنية للمنصة' : 'Comprehensive breakdown of platform features and capabilities',
          action: () => onNavigate('features'),
          badge: 'Matrix'
        }
      ]
    },
    {
      category: isAr ? 'التشغيل والبيئات المعزولة' : 'Runtime & Execution',
      icon: Play,
      items: [
        {
          name: isAr ? 'محرك التشغيل المحلي دون إنترنت (Offline Engine)' : 'Local Engine & Offline PWA',
          desc: isAr ? 'تشغيل المنصة محلياً 100% دون الحاجة لأي خادم أو اتصال' : 'Zero-server execution and single-file executable runner',
          action: () => onNavigate('run-local'),
          badge: '0$ Offline'
        },
        {
          name: isAr ? 'بيئة العمل السحابية Bolt.new (خصم 20%)' : 'Bolt.new In-Browser IDE Sandbox',
          desc: isAr ? 'تشغيل وتجربة الكود مباشرة في المتصفح مع خصم 20% لمدة 3 أشهر' : 'Fullstack WebContainers sandbox with 20% off for 3 months',
          action: () => onNavigate('bolt'),
          badge: 'Partner'
        },
        {
          name: isAr ? 'إضافة المتصفح (Chrome Bookmarklet)' : 'Browser Extension & Bookmarklet',
          desc: isAr ? 'زر الاختصار السريع لتفكيك أي صفحة GitHub بنقرة واحدة' : 'Instant 1-click GitHub deconstruction bookmarklet',
          action: () => onNavigate('extension'),
          badge: 'Extension'
        }
      ]
    },
    {
      category: isAr ? 'التوثيق والدعم والقانونية' : 'Documentation & Legal',
      icon: ShieldCheck,
      items: [
        {
          name: isAr ? 'الأسئلة الشائعة (FAQ)' : 'Frequently Asked Questions',
          desc: isAr ? 'إجابات عن آلية العمل والخصوصية والأمان' : 'Answers on how promtai works, privacy, and licensing',
          action: () => onNavigate('faq'),
          badge: 'Info'
        },
        {
          name: isAr ? 'عن المنصة ورؤيتها' : 'About promtai',
          desc: isAr ? 'فلسفة المنصة وفريق التطوير والمهمة البرمجية' : 'Mission, vision, and core principles',
          action: () => onNavigate('about'),
          badge: 'About'
        },
        {
          name: isAr ? 'سياسة الخصوصية والشروط' : 'Privacy Policy & Terms of Service',
          desc: isAr ? 'ضمانات الخصوصية التامة وعدم حفظ البيانات' : 'Zero-data collection privacy policy and terms',
          action: () => onNavigate('privacy'),
          badge: 'Legal'
        }
      ]
    }
  ];

  const filteredSections = sections.map(sec => ({
    ...sec,
    items: sec.items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(sec => sec.items.length > 0);

  return (
    <div className="space-y-4">
      {/* Header Info */}
      <div className="p-4 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Network className="w-5 h-5 text-indigo-400" />
            <h4 className="font-extrabold text-base text-white">
              {isAr ? 'خريطة الموقع والفهرس الشامل (promtai Sitemap)' : 'promtai Full Architecture Sitemap'}
            </h4>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
            XML & HTML Index
          </span>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
          {isAr
            ? 'دليل الفهرسة الشامل لكافة صفحات ومحركات وأدوات المنصة، مهيأ للأرشفة السريعة عبر Google, Bing, ونماذج الذكاء الاصطناعي.'
            : 'Complete indexed directory of all promtai routes, tools, agent generators, and documentation endpoints.'}
        </p>

        {/* Search Bar */}
        <div className="pt-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isAr ? 'ابحث في صفحات وأدوات خريطة الموقع...' : 'Search sitemap tools & endpoints...'}
              className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 bg-slate-800 text-white text-xs rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
        {filteredSections.map((sec, idx) => {
          const CategoryIcon = sec.icon;
          return (
            <div key={idx} className="space-y-2">
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-bold text-slate-800 dark:text-slate-200">
                <CategoryIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>{sec.category}</span>
                <span className="text-[10px] text-slate-400 font-mono">({sec.items.length})</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {sec.items.map((item, itemIdx) => (
                  <button
                    key={itemIdx}
                    onClick={item.action}
                    className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/70 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-left rtl:text-right transition flex flex-col justify-between space-y-1 group"
                  >
                    <div className="flex items-center justify-between gap-1 w-full">
                      <span className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                        {item.name}
                      </span>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 shrink-0">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer XML Links */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 font-mono">
        <span>https://promtai.com/sitemap.xml</span>
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1">
            <span>View XML</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span>•</span>
          <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1">
            <span>llms.txt</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
