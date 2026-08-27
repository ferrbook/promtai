import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  HelpCircle, 
  FileText, 
  Info, 
  Lock, 
  ExternalLink, 
  Send, 
  Sparkles, 
  History, 
  Trash2, 
  ArrowRight,
  CheckCheck,
  Chrome,
  Download,
  Bookmark,
  Play,
  Copy,
  Check,
  Code2,
  Network,
  BookOpen
} from 'lucide-react';
import { LegalModalType, LanguageType, SavedHistoryItem } from '../types';
import { translations } from '../utils/translations';
import { getAnalysisHistory, clearAnalysisHistory } from '../utils/reverseEngine';
import { FeaturesModalContent } from './FeaturesModalContent';
import { SitemapModalContent } from './SitemapModalContent';
import { DeveloperGuideModalContent } from './DeveloperGuideModalContent';

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
  lang: LanguageType;
  onSelectHistoryItem?: (item: SavedHistoryItem) => void;
  onNavigate?: (type: LegalModalType) => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ 
  type, 
  onClose, 
  lang,
  onSelectHistoryItem,
  onNavigate
}) => {
  const [copiedBookmarklet, setCopiedBookmarklet] = useState(false);
  const [activeCodeSnippet, setActiveCodeSnippet] = useState('react');

  if (!type) return null;

  const t = translations[lang];
  const historyItems = type === 'history' ? getAnalysisHistory() : [];

  const bookmarkletCode = `javascript:(function(){var url=window.location.href;if(url.indexOf('github.com')!==-1){window.open('https://promtai.com/?url='+encodeURIComponent(url),'_blank');}else{alert('Please run on any GitHub repository page.');}})();`;

  const handleCopyBookmarklet = () => {
    navigator.clipboard.writeText(bookmarkletCode);
    setCopiedBookmarklet(true);
    setTimeout(() => setCopiedBookmarklet(false), 2000);
  };

  const handleDownloadExtensionZip = () => {
    const manifest = {
      manifest_version: 3,
      name: 'promtai - 1-Click GitHub Reverse Architecture',
      version: '2.0.0',
      description: '1-Click Reverse Engineering Prompt Generator for GitHub Repositories.',
      permissions: ['activeTab'],
      action: { default_title: 'Generate Clean-Room Architecture' },
      content_scripts: [
        {
          matches: ['https://github.com/*/*'],
          js: ['content.js'],
        },
      ],
    };

    const contentJs = `// Injects a clean promtai button into GitHub repo actions
function injectPromtaiBtn() {
  const target = document.querySelector('#repository-details-container') || document.querySelector('.pagehead-actions');
  if (!target || document.getElementById('promtai-gh-btn')) return;
  const li = document.createElement('li');
  li.id = 'promtai-gh-btn';
  li.innerHTML = '<a href="https://promtai.com/?url=' + encodeURIComponent(window.location.href) + '" target="_blank" style="background:#020617;color:#ffffff;padding:5px 12px;border-radius:6px;font-weight:bold;font-size:12px;text-decoration:none;display:inline-flex;align-items:center;gap:4px;">⚡ promtai</a>';
  target.prepend(li);
}
injectPromtaiBtn();
`;

    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manifest.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className={`bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-2xl w-full ${
        type === 'sitemap' || type === 'guide' || type === 'features' ? 'max-w-3xl' : 'max-w-xl'
      } max-h-[90vh] sm:max-h-[85vh] flex flex-col shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] dark:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.8)] overflow-hidden`}>
        
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-300 dark:border-slate-700 shrink-0">
              {type === 'faq' && <HelpCircle className="w-4 h-4 text-slate-900 dark:text-white" />}
              {type === 'about' && <Info className="w-4 h-4 text-slate-900 dark:text-white" />}
              {type === 'privacy' && <Lock className="w-4 h-4 text-slate-900 dark:text-white" />}
              {type === 'terms' && <FileText className="w-4 h-4 text-slate-900 dark:text-white" />}
              {type === 'disclaimer' && <ShieldCheck className="w-4 h-4 text-slate-900 dark:text-white" />}
              {type === 'cleanroom' && <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
              {type === 'hostinger' && <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
              {type === 'bolt' && <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400" />}
              {type === 'features' && <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
              {type === 'license' && <FileText className="w-4 h-4 text-slate-900 dark:text-white" />}
              {type === 'history' && <History className="w-4 h-4 text-slate-900 dark:text-white" />}
              {type === 'extension' && <Chrome className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
              {type === 'sandbox' && <Play className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
              {type === 'sitemap' && <Network className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
              {type === 'guide' && <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
            </div>
            <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
              {type === 'faq' && t.faqTitle}
              {type === 'about' && t.aboutTitle}
              {type === 'privacy' && t.privacyTitle}
              {type === 'terms' && t.termsTitle}
              {type === 'disclaimer' && t.disclaimerTitle}
              {type === 'cleanroom' && t.cleanRoomModalTitle}
              {type === 'license' && t.licensesTitle}
              {type === 'hostinger' && t.hostingerPromoHeader}
              {type === 'bolt' && (lang === 'ar' ? 'عرض بولت الحصري (Bolt.new) بخصم 20%' : 'Bolt.new Exclusive 20% Discount')}
              {type === 'features' && (lang === 'ar' ? 'مميزات المنصة والحلول المعمارية' : 'Platform Features & Architectural Matrix')}
              {type === 'sitemap' && (lang === 'ar' ? 'خريطة الموقع والفهرس الشامل' : 'Platform Architecture Sitemap')}
              {type === 'guide' && (lang === 'ar' ? 'إرشادات المطورين وهندسة البرومبتات' : 'Developer Guidelines & 20 Best Practices')}
              {type === 'history' && t.historyTitle}
              {type === 'extension' && t.extensionModalTitle}
              {type === 'sandbox' && t.sandboxTitle}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-800 dark:text-slate-200 text-sm leading-relaxed space-y-4">
          
          {/* Extension & Bookmarklet Modal */}
          {type === 'extension' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 space-y-2">
                <h4 className="font-bold text-blue-950 text-base flex items-center space-x-2 rtl:space-x-reverse">
                  <Bookmark className="w-4 h-4 text-blue-600" />
                  <span>{lang === 'ar' ? 'زر الاختصار المباشر (1-Click Bookmarklet)' : '1-Click Bookmarklet Shortcut'}</span>
                </h4>
                <p className="text-blue-900 text-xs sm:text-sm">
                  {lang === 'ar'
                    ? 'اسحب الزر التالي إلى شريط الإشارات المرجعية (Bookmarks Bar) بمتصفحك، أو انسخ الكود لتشغيله بنقرة واحدة على أي صفحة GitHub!'
                    : 'Drag the button below to your browser Bookmarks Bar, or copy the script to inspect any GitHub repo with 1 click!'}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border-2 border-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-extrabold text-slate-900 text-sm">⚡ Promptify GitHub Repo</div>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">Drag to Bookmarks Bar</div>
                </div>

                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <a
                    href={bookmarkletCode}
                    onClick={(e) => { e.preventDefault(); handleCopyBookmarklet(); }}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center space-x-1.5 rtl:space-x-reverse cursor-grab active:cursor-grabbing"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>⚡ promtai</span>
                  </a>

                  <button
                    onClick={handleCopyBookmarklet}
                    className="px-3 py-2 bg-white text-slate-800 hover:bg-slate-100 font-bold text-xs rounded-xl border-2 border-slate-900 flex items-center space-x-1 rtl:space-x-reverse"
                  >
                    {copiedBookmarklet ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedBookmarklet ? t.copied : 'Copy JS'}</span>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-200">Chrome Extension Manifest v3 Kit</span>
                  <button
                    onClick={handleDownloadExtensionZip}
                    className="text-xs px-2.5 py-1 bg-amber-400 text-slate-950 font-bold rounded flex items-center space-x-1 rtl:space-x-reverse hover:bg-amber-300"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download manifest.json</span>
                  </button>
                </div>
                <p className="text-xs text-slate-400">
                  {lang === 'ar' 
                    ? 'يمكنك تحميل ملفات الإضافة وتركيبها في وضع المطور (Developer Mode) في Chrome أو Edge.'
                    : 'Download extension kit to load in Chrome Developer Mode and add a native promtai button on GitHub.'}
                </p>
              </div>
            </div>
          )}

          {/* Sandbox Live Preview Modal */}
          {type === 'sandbox' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-300 space-y-2">
                <h4 className="font-bold text-emerald-950 text-base flex items-center space-x-2 rtl:space-x-reverse">
                  <Play className="w-4 h-4 text-emerald-600" />
                  <span>{lang === 'ar' ? 'بيئة المعاينة والتجربة الفورية' : 'Instant Live Code Sandbox'}</span>
                </h4>
                <p className="text-emerald-900 text-xs sm:text-sm">
                  {lang === 'ar'
                    ? 'شغّل الكود المولّد مباشرة في المتصفح أو افتحه في منصة Bolt.new السحابية مع خصم 20% لمدة 3 أشهر بدون أي تنصيب محلي.'
                    : 'Run and test the generated clean-room boilerplate live in browser or launch instantly inside Bolt.new with 20% off for 3 months.'}
                </p>
              </div>

              {/* Bolt.new & Interactive Sandboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://bolt.cello.so/DYqpCIdIPWI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-slate-950 hover:bg-slate-800 text-white rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between transition"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                      <span className="font-black text-sm text-amber-300">⚡ Bolt.new AI IDE</span>
                      <span className="text-[9px] font-mono bg-amber-400 text-slate-950 px-1 py-0.2 rounded font-extrabold">20% OFF</span>
                    </div>
                    <div className="text-[11px] text-slate-400">Sign up free & get 20% off 3 months</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-amber-300" />
                </a>

                <a
                  href="https://bolt.cello.so/DYqpCIdIPWI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-white hover:bg-slate-50 text-slate-950 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between transition"
                >
                  <div className="space-y-0.5">
                    <div className="font-black text-sm text-indigo-700">🚀 Build on Bolt Container</div>
                    <div className="text-[11px] text-slate-500">In-Browser Node.js Fullstack Engine</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-900" />
                </a>
              </div>
            </div>
          )}

          {/* Clean-Room Ethics Modal */}
          {type === 'cleanroom' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-300 space-y-2">
                <div className="flex items-center space-x-2 rtl:space-x-reverse font-extrabold text-emerald-900 text-base">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>{lang === 'ar' ? 'مبدأ الهندسة العكسية النظيفة (Clean-Room Standard)' : 'Clean-Room Reverse Engineering Standard'}</span>
                </div>
                <p className="text-emerald-950 text-xs sm:text-sm leading-relaxed">
                  {t.cleanRoomContent}
                </p>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                <h4 className="font-bold text-slate-950">{lang === 'ar' ? 'الضمانات الأخلاقية والقانونية:' : 'Ethical & Legal Safeguards:'}</h4>
                <div className="space-y-2">
                  <div className="flex items-start space-x-2 rtl:space-x-reverse">
                    <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{lang === 'ar' ? 'استخراج أنماط التصميم والرموز العامة فقط دون المساس بالنصوص البرمجية الحساسة أو البيانات السرية.' : 'Extracts only high-level architectural patterns, design tokens, and modular layouts without copying private code.'}</span>
                  </div>
                  <div className="flex items-start space-x-2 rtl:space-x-reverse">
                    <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{lang === 'ar' ? 'توجيه نماذج الذكاء الاصطناعي لتوليد كود أصيل ونظيف تماماً يبدأ من الصفر.' : 'Explicitly instructs AI models to write fresh, original, copyright-compliant source code.'}</span>
                  </div>
                  <div className="flex items-start space-x-2 rtl:space-x-reverse">
                    <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{lang === 'ar' ? 'تشجيع استخدام ونشر البرمجيات مفتوحة المصدر والتعلم المعماري المشروع.' : 'Promotes open-source software literacy and responsible architectural engineering.'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* History Modal */}
          {type === 'history' && (
            <div className="space-y-4">
              {historyItems.length === 0 ? (
                <div className="text-center py-8 text-slate-500 font-medium">
                  {t.historyEmpty}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-xs font-bold text-slate-500">{historyItems.length} {lang === 'ar' ? 'عناصر محفوظة في المتصفح' : 'Cached Items in Browser'}</span>
                    <button
                      onClick={() => {
                        clearAnalysisHistory();
                        onClose();
                      }}
                      className="text-xs font-bold text-red-600 hover:text-red-800 flex items-center space-x-1 rtl:space-x-reverse"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.clearHistory}</span>
                    </button>
                  </div>

                  {historyItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (onSelectHistoryItem) onSelectHistoryItem(item);
                        onClose();
                      }}
                      className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-between cursor-pointer transition"
                    >
                      <div>
                        <div className="font-bold text-slate-900 text-xs sm:text-sm">{item.title}</div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">{item.stack.join(' • ')}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* FAQ Modal */}
          {type === 'faq' && (
            <div className="space-y-4">
              {t.faqList.map((item, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <h4 className="font-bold text-slate-950 text-base">{item.q}</h4>
                  <p className="text-slate-700 text-xs sm:text-sm">{item.a}</p>
                </div>
              ))}
            </div>
          )}

          {/* About Modal */}
          {type === 'about' && (
            <div className="space-y-4">
              <p>{t.aboutContent}</p>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-950">
                  {lang === 'ar' ? 'مميزات موقع promtai الرئيسية:' : 'Key promtai Features:'}
                </h4>
                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm">
                  <li>{lang === 'ar' ? 'بدون قاعدة بيانات أو تسجيل دخول (تكلفة استضافة = 0$)' : 'Zero database & zero server compute (100% Free at Scale)'}</li>
                  <li>{lang === 'ar' ? 'معمارية نظيفة وحماية حقوق الملكية الفكرية' : 'Clean-room reverse engineering & copyright protection'}</li>
                  <li>{lang === 'ar' ? 'ترقية التقنيات القديمة إلى React 19 و Next.js 15' : 'Tech Stack Modernizer to React 19 & Next.js 15'}</li>
                  <li>{lang === 'ar' ? 'تنزيل حزم الإعدادات (.cursorrules, CLAUDE.md, AGENTS.md)' : 'Downloadable AI Rule Packs (.cursorrules, CLAUDE.md, AGENTS.md)'}</li>
                </ul>
              </div>

              {/* Telegram Box */}
              <div className="pt-2">
                <a
                  href="https://t.me/9647713912980"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 rtl:space-x-reverse px-4 py-2.5 bg-blue-50 text-blue-900 font-bold rounded-xl border border-blue-200 text-xs"
                >
                  <Send className="w-4 h-4 text-blue-600" />
                  <span>{t.telegramContact}</span>
                </a>
              </div>
            </div>
          )}

          {/* Privacy Modal */}
          {type === 'privacy' && (
            <div className="space-y-3">
              <p>{t.privacyContent}</p>
              <p>
                {lang === 'ar'
                  ? 'نحن لا نستخدم أي ملفات تعريف ارتباط (Cookies) للتتبع، ولا نجمع أي عنوان IP أو معلومات شخصية. جميع العمليات تتم محلياً في متصفحك.'
                  : 'We do not use tracking cookies, nor do we collect IP addresses or personal data. All extraction runs locally in your browser.'}
              </p>
            </div>
          )}

          {/* Terms Modal */}
          {type === 'terms' && (
            <div className="space-y-3">
              <p>{t.termsContent}</p>
              <p>
                {lang === 'ar'
                  ? 'استخدامك لموقع promtai مجاني بالكامل وغير محدود. يرجى احترام تراخيص البرمجيات للمشاريع مفتوحة المصدر التي يتم تحويلها.'
                  : 'Usage of promtai is completely free and unlimited. Please respect the open-source license of original codebases.'}
              </p>
            </div>
          )}

          {/* Disclaimer Modal */}
          {type === 'disclaimer' && (
            <div className="space-y-3">
              <p>{t.disclaimerContent}</p>
            </div>
          )}

          {/* Licenses Modal */}
          {type === 'license' && (
            <div className="space-y-3">
              <p>{t.licensesContent}</p>
              <pre className="bg-slate-100 p-3 rounded-lg text-xs font-mono">
                {`MIT License
Copyright (c) 2026 promtai

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...`}
              </pre>
            </div>
          )}

          {/* Hostinger Modal */}
          {type === 'hostinger' && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-300 space-y-2">
                <h4 className="font-bold text-amber-950 text-base">
                  {lang === 'ar' ? 'خصم حصري 20% على استضافة هوستنجر' : 'Exclusive 20% Discount on Hostinger'}
                </h4>
                <p className="text-amber-900 text-xs sm:text-sm">
                  {t.hostingerBannerText}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2">
                <div className="text-xs font-bold text-slate-500">{t.hostingerCodeText}</div>
                <div className="text-2xl font-extrabold font-mono text-slate-900 tracking-wider">
                  CQFLAFTAWWCZ
                </div>
              </div>

              <div className="pt-2 flex justify-center">
                <a
                  href="https://hostinger.com?REFERRALCODE=CQFLAFTAWWCZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center space-x-2 rtl:space-x-reverse transition active:translate-x-[2px] active:translate-y-[2px]"
                >
                  <span>{t.claimDiscountBtn}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {/* Bolt.new Modal */}
          {type === 'bolt' && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-300 space-y-2">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Sparkles className="w-5 h-5 text-amber-600" />
                  <h4 className="font-bold text-amber-950 text-base">
                    {lang === 'ar' ? 'عرض بولت (Bolt.new) بخصم 20% لمدة 3 أشهر' : 'Bolt.new Exclusive 20% Discount (3 Months)'}
                  </h4>
                </div>
                <p className="text-amber-900 text-xs sm:text-sm leading-relaxed">
                  {lang === 'ar'
                    ? 'سجل مجاناً في منصة Bolt.new الرائدة لتطوير تطبيقات الويب السحابية بالكامل داخل المتصفح، واحصل على خصم 20% لمدة 3 أشهر.'
                    : 'Sign up for free and get 20% off for 3 months on Bolt.new, the world-leading in-browser AI development environment.'}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-700">
                <div className="font-bold text-slate-900 text-sm">{lang === 'ar' ? 'مميزات Bolt.new للمطورين:' : 'Bolt.new Highlights:'}</div>
                <ul className="list-disc list-inside space-y-1">
                  <li>{lang === 'ar' ? 'بيئة تشغيل Node.js كاملة داخل المتصفح (WebContainers)' : 'Full Node.js environment directly in your browser'}</li>
                  <li>{lang === 'ar' ? 'توليد وتعديل وتشغيل كود الـ Fullstack فورياً' : 'Prompt-driven fullstack application prototyping'}</li>
                  <li>{lang === 'ar' ? 'نشر فوري بنقرة واحدة على Netlify و Cloudflare' : '1-click deployment to global edge networks'}</li>
                </ul>
              </div>

              <div className="pt-2 flex justify-center">
                <a
                  href="https://bolt.cello.so/DYqpCIdIPWI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center space-x-2 rtl:space-x-reverse transition active:translate-x-[2px] active:translate-y-[2px]"
                >
                  <span>{lang === 'ar' ? 'سجّل في Bolt بخصم 20%' : 'Claim 20% Off on Bolt.new'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {/* Features Modal */}
          {type === 'features' && (
            <FeaturesModalContent lang={lang} />
          )}

          {/* Sitemap Modal */}
          {type === 'sitemap' && (
            <SitemapModalContent 
              lang={lang} 
              onNavigate={(targetType) => {
                if (targetType === null) {
                  onClose();
                } else if (onNavigate) {
                  onNavigate(targetType);
                }
              }} 
            />
          )}

          {/* Developer Guide & 20 FAQs Modal */}
          {type === 'guide' && (
            <DeveloperGuideModalContent lang={lang} />
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t-2 border-slate-900 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">promtai v2.0 • Zero-Server Engine</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] transition"
          >
            {t.close}
          </button>
        </div>

      </div>
    </div>
  );
};
