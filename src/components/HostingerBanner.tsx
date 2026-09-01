import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Zap, Server, Sparkles, ArrowRight, Tag } from 'lucide-react';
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

  const handleCopyCode = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="max-w-4xl mx-auto px-2 sm:px-4 my-6">
      {/* Redesigned Organised Dual Affiliate Promotion Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        
        {/* ⚡ 1. Bolt.new Cloud AI IDE Card */}
        <a
          id="bolt-featured-card-link"
          href={boltUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative p-4 bg-gradient-to-br from-amber-50 via-white to-amber-100/40 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/30 rounded-2xl border-2 border-amber-300 dark:border-amber-700/80 shadow-[3px_3px_0px_0px_rgba(245,158,11,0.5)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] flex items-center justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(245,158,11,0.7)] active:translate-y-0"
          title="Bolt.new AI IDE - 20% off for 3 months"
        >
          <div className="flex items-center space-x-3.5 rtl:space-x-reverse min-w-0">
            {/* Bolt Icon Shield */}
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shrink-0 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 fill-slate-950 text-slate-950" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center space-x-2 rtl:space-x-reverse mb-0.5">
                <span className="font-black text-sm text-slate-950 dark:text-amber-300 tracking-tight">
                  Bolt.new AI IDE
                </span>
                <span className="text-[10px] font-mono bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded-md font-black shadow-sm shrink-0">
                  -20% OFF
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium line-clamp-1">
                {isAr ? 'سجّل مجاناً واحصل على خصم 20% لمدة 3 أشهر' : 'Build in-browser with 20% off for 3 months'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1 rtl:space-x-reverse shrink-0 ml-2 rtl:ml-0 rtl:mr-2">
            <span className="hidden sm:inline-block text-xs font-bold text-amber-700 dark:text-amber-400 group-hover:underline">
              {isAr ? 'جرّب الآن' : 'Try Free'}
            </span>
            <ExternalLink className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </a>

        {/* 🌐 2. Hostinger Cloud Hosting Card */}
        <div 
          className="group relative p-4 bg-gradient-to-br from-indigo-50/70 via-white to-blue-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40 rounded-2xl border-2 border-indigo-300 dark:border-indigo-700/80 shadow-[3px_3px_0px_0px_rgba(99,102,241,0.4)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] flex items-center justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(99,102,241,0.6)]"
        >
          <div className="flex items-center space-x-3.5 rtl:space-x-reverse min-w-0">
            {/* Hostinger Icon Shield */}
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black shrink-0 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] group-hover:scale-105 transition-transform">
              <Server className="w-5 h-5 text-white" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center space-x-2 rtl:space-x-reverse mb-0.5">
                <span className="font-black text-sm text-slate-950 dark:text-white tracking-tight">
                  Hostinger Cloud
                </span>
                {/* 1-Click Copy Coupon Code Pill */}
                <button
                  onClick={handleCopyCode}
                  className="flex items-center space-x-1 rtl:space-x-reverse px-1.5 py-0.5 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-900 dark:text-indigo-200 border border-indigo-300 dark:border-indigo-700 rounded-md text-[10px] font-mono font-bold transition shrink-0"
                  title="Click to copy coupon code"
                >
                  <Tag className="w-2.5 h-2.5" />
                  <span>{referralCode}</span>
                  {copiedCode ? (
                    <Check className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-2.5 h-2.5 opacity-60" />
                  )}
                </button>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium line-clamp-1">
                {isAr ? 'خصم إضافي 20% ونطاق مجاني وشهادة SSL' : 'Extra 20% discount + Free domain & SSL'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 rtl:space-x-reverse shrink-0 ml-2 rtl:ml-0 rtl:mr-2">
            <a
              id="hostinger-featured-claim-btn"
              href={hostingerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1 rtl:space-x-reverse shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition active:scale-95"
              title="Claim discount on Hostinger"
            >
              <span>{isAr ? 'تفعيل' : 'Claim'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

