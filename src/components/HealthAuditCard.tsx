import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Zap, 
  Package, 
  ArrowUpRight,
  TrendingDown
} from 'lucide-react';
import { HealthAuditReport, LanguageType } from '../types';
import { translations } from '../utils/translations';

interface HealthAuditCardProps {
  audit: HealthAuditReport;
  lang: LanguageType;
}

export const HealthAuditCard: React.FC<HealthAuditCardProps> = React.memo(({ audit, lang }) => {
  const t = translations[lang];

  return (
    <div className="space-y-6 text-left">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Score Card */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500">{t.healthScore}</span>
            <div className="flex items-baseline space-x-2 rtl:space-x-reverse">
              <span className="text-3xl font-black text-slate-950">{audit.score}</span>
              <span className="text-xs font-bold text-slate-400">/100</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-100 border-2 border-slate-900 flex items-center justify-center font-black text-emerald-800 text-lg shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            {audit.grade}
          </div>
        </div>

        {/* Estimated Raw Bundle */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500">{t.estimatedBundle}</span>
            <div className="text-2xl font-black text-slate-950">~{audit.bundleEstimateKb} KB</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-100 border-2 border-slate-900 flex items-center justify-center text-blue-700">
            <Package className="w-5 h-5" />
          </div>
        </div>

        {/* Modern Savings */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500">{t.modernSavings}</span>
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-2xl font-black text-emerald-600">
              <TrendingDown className="w-5 h-5" />
              <span>{audit.modernizedSavingsPercent}%</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-100 border-2 border-slate-900 flex items-center justify-center text-amber-700">
            <Zap className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Package Audits List */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <h4 className="font-extrabold text-sm sm:text-base text-slate-950">
            {t.healthTitle}
          </h4>
        </div>
        <p className="text-xs text-slate-600 font-medium">{t.healthSub}</p>

        <div className="space-y-3 pt-2">
          {audit.items.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border-2 transition-all ${
                item.status === 'critical'
                  ? 'border-red-500 bg-red-50/50'
                  : item.status === 'warning'
                  ? 'border-amber-500 bg-amber-50/50'
                  : 'border-slate-900 bg-slate-50'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  {item.status === 'optimal' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  )}
                  <span className="font-mono font-bold text-xs sm:text-sm text-slate-900">
                    {item.package}
                  </span>
                </div>

                {item.savingsEstimate && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 w-fit">
                    {item.savingsEstimate}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 mt-1 font-medium">{item.reason}</p>

              <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-slate-800">
                <span>{t.replacementRecommendation}:</span>
                <span className="text-indigo-700 font-mono bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  {item.suggestion}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

HealthAuditCard.displayName = 'HealthAuditCard';

