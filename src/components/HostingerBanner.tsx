import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Zap, Server } from 'lucide-react';
import { LanguageType } from '../types';
import { translations } from '../utils/translations';

interface HostingerBannerProps {
  lang: LanguageType;
}

export const HostingerBanner: React.FC<HostingerBannerProps> = ({ lang }) => {
  const t = translations[lang];
  const isAr = lang === 'ar';
  const [copiedCode, setCopiedCode] = useState(false);

  const referralCode = 'CQFLAFTAWWCZ';
  const hostingerUrl = 'https://www.hostinger.com?REFERRALCODE=CQFLAFTAWWCZ';
  const boltUrl = 'https://bolt.cello.so/DYqpCIdIPWI';

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 my-6">
      {/* Compact, elegant dual promo ribbon (Non-intrusive bars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        
        {/* ⚡ 1. Bolt.new Slim Promo Ribbon */}
        <a
          id="bolt-slim-banner-link"
          href={boltUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group px-3.5 py-2.5 bg-gradient-to-r from-amber-400/10 via-amber-300/5 to-amber-400/10 hover:from-amber-400/20 hover:to-amber-400/20 dark:from-amber-950/40 dark:via-slate-900 dark:to-amber-950/40 dark:hover:from-amber-950/60 dark:hover:to-amber-950/60 rounded-xl border border-amber-300/80 dark:border-amber-700/60 flex items-center justify-between transition active:scale-[0.99] text-slate-900 dark:text-slate-100"
          title="Bolt.new AI IDE - 20% off for 3 months"
        >
          <div className="flex items-center space-x-2.5 rtl:space-x-reverse min-w-0">
            <span className="w-6 h-6 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-black shrink-0 shadow-sm">
              <Zap className="w-3.5 h-3.5 fill-slate-950" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                <span className="font-extrabold text-xs text-slate-900 dark:text-amber-300 truncate">
                  {isAr ? 'بيئة بولت (Bolt.new) السحابية' : 'Bolt.new In-Browser IDE'}
                </span>
                <span className="text-[9px] font-mono bg-amber-400 text-slate-950 px-1 py-0.2 rounded font-black shrink-0">
                  -20%
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {isAr ? 'سجّل مجاناً ووفّر 20% لمدة 3 أشهر' : 'Free sign-up + 20% off 3 months'}
              </p>
            </div>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-amber-300 transition shrink-0 ml-2 rtl:ml-0 rtl:mr-2" />
        </a>

        {/* 🌐 2. Hostinger Slim Promo Ribbon */}
        <div className="px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100/80 dark:bg-slate-900/80 dark:hover:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between transition text-slate-900 dark:text-slate-100">
          <div className="flex items-center space-x-2.5 rtl:space-x-reverse min-w-0">
            <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black shrink-0 shadow-sm">
              <Server className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                <span className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                  {isAr ? 'استضافة هوستنجر السحابية' : 'Hostinger Cloud Hosting'}
                </span>
                <span className="text-[9px] font-mono bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800 px-1 py-0.2 rounded font-bold shrink-0">
                  Code: CQFLAFTAWWCZ
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {isAr ? 'خصم إضافي 20% مع نطاق وSSL مجاني' : 'Extra 20% off with free domain & SSL'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 rtl:space-x-reverse shrink-0 ml-2 rtl:ml-0 rtl:mr-2">
            <button
              onClick={handleCopyCode}
              className="p-1.5 bg-white dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 text-[10px] flex items-center space-x-1 rtl:space-x-reverse transition"
              title="Copy referral code"
            >
              {copiedCode ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
            </button>
            <a
              href={hostingerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-[10px] font-bold flex items-center transition"
              title="Claim discount on Hostinger"
            >
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
