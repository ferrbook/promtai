import React from 'react';
import { 
  Send, 
  Sparkles, 
  ExternalLink, 
  ShieldCheck, 
  Chrome, 
  Play, 
  Github, 
  Zap, 
  Server, 
  HelpCircle,
  Info,
  Lock,
  FileText,
  Network,
  BookOpen
} from 'lucide-react';
import { LegalModalType, LanguageType } from '../types';
import { translations } from '../utils/translations';
import { Logo } from './Logo';

interface FooterProps {
  lang: LanguageType;
  onOpenLegal: (type: LegalModalType) => void;
  onOpenHostinger: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenLegal, onOpenHostinger }) => {
  const t = translations[lang];
  const isAr = lang === 'ar';

  return (
    <footer className="mt-16 border-t-2 border-slate-900 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs py-10 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Brand Summary & Clean-Room Assurance */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5 max-w-xl">
            <Logo size="md" />
            <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed pt-1">
              {t.seoText}
            </p>
          </div>

          <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{isAr ? 'كود أصيل 100% بدون انتهاك حقوق' : '100% Clean-Room Copyright Safe'}</span>
          </div>
        </div>

        {/* 3 Compact Organized Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 🛠️ Section 1: أدوات المنصة والمميزات */}
          <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-slate-950 dark:text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 rtl:space-x-reverse">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{isAr ? 'أدوات ومميزات المنصة' : 'Platform Tools & Engine'}</span>
            </h4>

            <ul className="space-y-2 text-slate-700 dark:text-slate-300 font-medium">
              <li>
                <button 
                  onClick={() => onOpenLegal('features')} 
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center space-x-1.5 rtl:space-x-reverse font-bold text-indigo-600 dark:text-indigo-400"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAr ? 'مميزات المنصة (SEO Matrix)' : 'Platform Features (Matrix)'}</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenLegal('run-local')} 
                  className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{isAr ? 'محرك التشغيل المحلي (Offline)' : 'Local Engine (Offline)'}</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenLegal('install-app')} 
                  className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isAr ? 'تثبيت التطبيق (PWA App)' : 'Install App (PWA)'}</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenLegal('extension')} 
                  className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse"
                >
                  <Chrome className="w-3.5 h-3.5 text-blue-500" />
                  <span>{isAr ? 'إضافة المتصفح (Bookmarklet)' : 'Browser Extension'}</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenLegal('sandbox')} 
                  className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse"
                >
                  <Play className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{isAr ? 'الساندبوكس والمعاينة' : 'Live Sandbox Preview'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* 📄 Section 2: التوثيق والقانونية */}
          <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-slate-950 dark:text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 rtl:space-x-reverse">
              <FileText className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
              <span>{isAr ? 'التوثيق وخريطة الموقع' : 'Docs & Sitemap'}</span>
            </h4>

            <ul className="space-y-2 text-slate-700 dark:text-slate-300 font-medium">
              <li>
                <button 
                  onClick={() => onOpenLegal('guide')} 
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center space-x-1.5 rtl:space-x-reverse font-bold text-indigo-600 dark:text-indigo-400"
                >
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>{isAr ? 'إرشادات الموقع (20 سؤالاً وجواباً)' : 'Developer Guide (Top 20 FAQs)'}</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenLegal('sitemap')} 
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center space-x-1.5 rtl:space-x-reverse font-bold text-slate-900 dark:text-white"
                >
                  <Network className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isAr ? 'خريطة الموقع (Sitemap)' : 'Platform Sitemap'}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('cleanroom')} className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isAr ? 'المعمارية النظيفة (Clean-Room)' : 'Clean-Room Protocol'}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('faq')} className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t.faqTitle}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('about')} className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse">
                  <Info className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t.aboutTitle}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('privacy')} className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1.5 rtl:space-x-reverse">
                  <Lock className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t.privacyTitle}</span>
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

          {/* ⚡ Section 3: الشراكات والدعم (Bolt + Hostinger + Telegram + GitHub) */}
          <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 flex flex-col justify-between">
            <div>
              <h4 className="text-slate-950 dark:text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 rtl:space-x-reverse mb-3">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>{isAr ? 'الشراكات والدعم الفني' : 'Partners & Support'}</span>
              </h4>

              <div className="space-y-2">
                {/* 1. Hostinger Link Box */}
                <a
                  href="https://www.hostinger.com?REFERRALCODE=CQFLAFTAWWCZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 rounded-xl border border-amber-300 dark:border-amber-700/60 transition text-amber-950 dark:text-amber-200 font-bold"
                >
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Server className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <div>
                      <div className="text-[11px] font-black">{isAr ? 'خصم 20% هوستنجر' : 'Hostinger 20% OFF'}</div>
                      <div className="text-[9px] text-amber-800 dark:text-amber-300 font-mono">CQFLAFTAWWCZ</div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                </a>

                {/* 2. Bolt.new Affiliate Link Box (Underneath Hostinger) */}
                <a
                  id="footer-bolt-affiliate-link"
                  href="https://bolt.cello.so/DYqpCIdIPWI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 dark:from-amber-950/50 dark:via-slate-850 dark:to-amber-950/40 hover:from-amber-200 dark:hover:from-amber-900/60 rounded-xl border border-amber-400 dark:border-amber-600 transition text-amber-950 dark:text-amber-200 font-bold"
                  title="Sign up for free and get 20% off for 3 months."
                >
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 fill-amber-500" />
                    <div>
                      <div className="text-[11px] font-black flex items-center space-x-1 rtl:space-x-reverse">
                        <span>{isAr ? 'بولت (Bolt.new) خصم 20%' : 'Bolt.new 20% OFF'}</span>
                        <span className="text-[9px] bg-amber-400 text-slate-950 px-1 py-0.2 rounded font-extrabold">3 M</span>
                      </div>
                      <div className="text-[9px] text-amber-800 dark:text-amber-300 font-sans">
                        {isAr ? 'سجل مجاناً ووفّر 20% لمدة 3 أشهر' : 'Free sign-up + 20% off 3 mos'}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                </a>
              </div>
            </div>

            {/* Support & GitHub Links */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
              <a
                href="https://t.me/9647713912980"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition flex items-center space-x-1 rtl:space-x-reverse text-[11px] font-bold text-blue-600 dark:text-blue-400"
              >
                <Send className="w-3 h-3" />
                <span>{isAr ? 'تلجرام الدعم' : 'Telegram'}</span>
              </a>

              <a
                href="https://github.com/ferrbook/promtai.git"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-950 dark:hover:text-white transition flex items-center space-x-1 rtl:space-x-reverse text-[11px] font-bold text-slate-800 dark:text-slate-200"
              >
                <Github className="w-3 h-3" />
                <span>GitHub (OSS)</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 dark:text-slate-400 text-[11px] font-medium pt-4 border-t border-slate-200 dark:border-slate-800">
          <p>{t.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rtl:space-x-reverse">
            <button onClick={() => onOpenLegal('guide')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">
              {isAr ? 'إرشادات الموقع' : 'Developer Guide'}
            </button>
            <span>•</span>
            <button onClick={() => onOpenLegal('sitemap')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-bold">
              {isAr ? 'خريطة الموقع' : 'Sitemap'}
            </button>
            <span>•</span>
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
