import React from 'react';
import { Send, Sparkles, ExternalLink, ShieldCheck, Chrome, Play } from 'lucide-react';
import { LegalModalType, LanguageType } from '../types';
import { translations } from '../utils/translations';

interface FooterProps {
  lang: LanguageType;
  onOpenLegal: (type: LegalModalType) => void;
  onOpenHostinger: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenLegal, onOpenHostinger }) => {
  const t = translations[lang];

  return (
    <footer className="mt-20 border-t-2 border-slate-900 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs py-12 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Top SEO Description Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2" dir="ltr">
              <span className="text-xl font-extrabold text-slate-950 dark:text-white font-sans">promt</span>
              <span className="text-xl font-extrabold text-red-600 font-sans">ai</span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-xs">
              {t.seoText}
            </p>
            <div className="pt-1 flex items-center space-x-2 rtl:space-x-reverse text-[11px] font-bold text-emerald-800 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === 'ar' ? 'معمارية نظيفة وآمنة قانونياً 100%' : '100% Clean-Room & Copyright Safe'}</span>
            </div>
          </div>

          {/* Quick Legal & Info Links */}
          <div className="space-y-2">
            <h4 className="text-slate-950 dark:text-white font-extrabold text-xs uppercase tracking-wider">
              {lang === 'ar' ? 'روابط مهمة وأدوات' : 'Tools & Information'}
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 font-medium">
              <li>
                <button onClick={() => onOpenLegal('install-app')} className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse font-bold text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.installAppBtn} (PWA)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('run-local')} className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t.runLocalBtn} (Offline Engine)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('extension')} className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse font-bold text-blue-600 dark:text-blue-400">
                  <Chrome className="w-3.5 h-3.5" />
                  <span>{t.extensionNavBtn}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('sandbox')} className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse font-bold text-emerald-600 dark:text-emerald-400">
                  <Play className="w-3.5 h-3.5" />
                  <span>{t.sandboxTitle}</span>
                </button>
              </li>
              <li>
                <a 
                  href="/sitemap.xml" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse font-semibold text-slate-700 dark:text-slate-300"
                >
                  <span>sitemap.xml</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <button onClick={() => onOpenLegal('faq')} className="hover:text-slate-950 dark:hover:text-white transition">
                  {t.faqTitle}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('about')} className="hover:text-slate-950 dark:hover:text-white transition">
                  {t.aboutTitle}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('privacy')} className="hover:text-slate-950 dark:hover:text-white transition">
                  {t.privacyTitle}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('terms')} className="hover:text-slate-950 dark:hover:text-white transition">
                  {t.termsTitle}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('license')} className="hover:text-slate-950 dark:hover:text-white transition">
                  {t.licensesTitle}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Hostinger Affiliate */}
          <div className="space-y-4">
            <h4 className="text-slate-950 dark:text-white font-extrabold text-xs uppercase tracking-wider">
              {lang === 'ar' ? 'التواصل والاستضافة' : 'Contact & Hosting'}
            </h4>

            {/* Telegram Contact Card */}
            <a
              href="https://t.me/9647713912980"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 rtl:space-x-reverse p-3 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-xl border border-blue-200 dark:border-blue-800 transition text-blue-900 dark:text-blue-200 font-bold"
            >
              <Send className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <div className="text-xs">
                <span className="block text-[10px] text-blue-700 dark:text-blue-300">{lang === 'ar' ? 'الدعم عبر تلجرام' : 'Telegram Support'}</span>
                <span>+9647713912980</span>
              </div>
            </a>

            {/* Hostinger Link */}
            <a
              href="https://www.hostinger.com?REFERRALCODE=CQFLAFTAWWCZ"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 rounded-xl border border-amber-300 dark:border-amber-700/60 transition text-amber-950 dark:text-amber-200 font-bold"
            >
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <div>
                  <div className="text-xs">{lang === 'ar' ? 'خصم 20% هوستنجر' : 'Hostinger 20% OFF'}</div>
                  <div className="text-[10px] text-amber-800 dark:text-amber-300 font-mono">CQFLAFTAWWCZ</div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-amber-700 dark:text-amber-400" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 dark:text-slate-400 text-[11px] font-medium">
          <p>{t.copyright}</p>
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <button onClick={() => onOpenLegal('cleanroom')} className="hover:text-slate-900 dark:hover:text-white transition">
              Clean-Room Protocol
            </button>
            <span>•</span>
            <button onClick={() => onOpenLegal('terms')} className="hover:text-slate-900 dark:hover:text-white transition">
              {t.termsTitle}
            </button>
            <span>•</span>
            <button onClick={() => onOpenLegal('privacy')} className="hover:text-slate-900 dark:hover:text-white transition">
              {t.privacyTitle}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
