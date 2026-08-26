import React, { useState } from 'react';
import { Sparkles, Copy, Check, ExternalLink, ShieldCheck, Zap } from 'lucide-react';
import { LanguageType } from '../types';
import { translations } from '../utils/translations';

interface HostingerBannerProps {
  lang: LanguageType;
}

export const HostingerBanner: React.FC<HostingerBannerProps> = ({ lang }) => {
  const t = translations[lang];
  const [copiedCode, setCopiedCode] = useState(false);

  const referralCode = 'CQFLAFTAWWCZ';
  const referralUrl = 'https://www.hostinger.com?REFERRALCODE=CQFLAFTAWWCZ';

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 my-12">
      <div className="bg-slate-900 text-white rounded-2xl border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(245,158,11,1)] p-6 sm:p-8 relative overflow-hidden">
        
        {/* Background Accent Pill */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider border border-amber-300">
              ⚡ {t.hostingerBadge}
            </span>
            <span className="text-xs font-mono text-amber-300 font-semibold">
              Hostinger Referral Code: {referralCode}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {lang === 'ar' ? 'عروض استضافة هوستنجر (Hostinger) بخصم 20% إضافي' : 'Hostinger Cloud Hosting with 20% Extra Discount'}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              {lang === 'ar'
                ? 'استضِح مواقعك وتطبيقاتك على أسرع خوادم Cloud & WordPress عالمياً بخصم 20% إضافي عند استخدام رابط الخصم أو كود الإحالة الخاص بنا.'
                : 'Deploy your web applications on ultra-fast Cloud & WordPress infrastructure with an exclusive 20% discount using our official referral code.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href={referralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm rounded-xl border-2 border-amber-300 shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              <span>{t.claimDiscountBtn}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={handleCopyCode}
              className="px-4 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 transition flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-amber-400" />}
              <span>{copiedCode ? t.copied : `Copy Code: ${referralCode}`}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800 text-xs text-slate-400 font-medium">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Free SSL & Daily Backups</span>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>NVMe Storage & 99.9% Uptime</span>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>30-Day Money Back Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
