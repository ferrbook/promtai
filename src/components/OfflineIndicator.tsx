import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi, RefreshCw, CheckCircle2, ShieldCheck, Database, Layers, Sparkles } from 'lucide-react';
import { LanguageType } from '../types';
import { useOnlineStatus } from '../serviceWorkerRegistration';

interface OfflineIndicatorProps {
  lang: LanguageType;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ lang }) => {
  const { isOnline, wasOffline, hasUpdate, reloadApp, dismissWasOffline } = useOnlineStatus();
  const [showReconnectedToast, setShowReconnectedToast] = useState(false);
  const [detailsExpanded, setDetailsExpanded] = useState(false);

  // Trigger reconnected toast when user comes back online
  useEffect(() => {
    if (isOnline && wasOffline) {
      setShowReconnectedToast(true);
      const timer = setTimeout(() => {
        setShowReconnectedToast(false);
        dismissWasOffline();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOnline, wasOffline, dismissWasOffline]);

  return (
    <>
      {/* 1. App Update Banner (Service Worker has waiting update) */}
      {hasUpdate && (
        <div 
          id="sw-update-banner"
          className="bg-indigo-900 text-white px-4 py-2.5 text-xs font-semibold flex items-center justify-between border-b border-indigo-700 shadow-md sticky top-0 z-50 animate-in slide-in-from-top duration-300"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Sparkles className="w-4 h-4 text-indigo-300 animate-spin" />
            <span>
              {lang === 'ar' 
                ? 'يتوفر تحديث جديد للمنصة مع تحسينات في التخزين المؤقت.' 
                : 'A new version of promtai is available with updated offline cache.'}
            </span>
          </div>
          <button
            id="sw-reload-btn"
            onClick={reloadApp}
            className="flex items-center space-x-1 rtl:space-x-reverse px-3 py-1 bg-white text-indigo-950 hover:bg-indigo-50 font-bold rounded-lg transition text-[11px]"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{lang === 'ar' ? 'تحديث الآن' : 'Update & Refresh'}</span>
          </button>
        </div>
      )}

      {/* 2. Persistent Offline Notice Bar (When disconnected) */}
      {!isOnline && (
        <div
          id="offline-status-bar"
          className="bg-amber-500 text-slate-950 border-b-2 border-slate-900 px-4 py-2 text-xs font-bold sticky top-16 z-30 shadow-md"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-950 animate-pulse" />
              <WifiOff className="w-4 h-4 text-slate-950 shrink-0" />
              <span>
                {lang === 'ar' 
                  ? 'وضع عدم الاتصال نشط — التطبيق يعمل بالكامل عبر الذاكرة المؤقتة (Service Worker)' 
                  : 'Offline Mode Active — Running 100% locally via Service Worker cache'}
              </span>
            </div>

            <div className="flex items-center space-x-2 rtl:space-x-reverse text-[11px]">
              <button
                onClick={() => setDetailsExpanded(!detailsExpanded)}
                className="underline hover:text-slate-800 transition font-semibold"
              >
                {detailsExpanded 
                  ? (lang === 'ar' ? 'إخفاء التفاصيل' : 'Hide Details') 
                  : (lang === 'ar' ? 'ما الذي يعمل دون إنترنت؟' : 'What works offline?')}
              </button>
            </div>
          </div>

          {/* Expandable Offline Capability Details */}
          {detailsExpanded && (
            <div className="max-w-5xl mx-auto mt-2 pt-2 border-t border-amber-600/40 text-[11px] grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse bg-amber-400/60 p-1.5 rounded-lg">
                <Layers className="w-3.5 h-3.5 text-slate-900" />
                <span>{lang === 'ar' ? 'معرض المعماريات الجاهزة والمقارنات' : 'Curated Gallery & Architecture Diff'}</span>
              </div>
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse bg-amber-400/60 p-1.5 rounded-lg">
                <Database className="w-3.5 h-3.5 text-slate-900" />
                <span>{lang === 'ar' ? 'سجل التحليلات ومخططات TypeScript' : 'Saved History & TypeScript Schemas'}</span>
              </div>
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse bg-amber-400/60 p-1.5 rounded-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-900" />
                <span>{lang === 'ar' ? 'فحص لقطات الشاشة محلياً بالكانفاس' : 'Client-Side Canvas Screenshot Analysis'}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Reconnected Floating Toast (When connection restores) */}
      {showReconnectedToast && (
        <div
          id="reconnected-toast"
          className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center space-x-2.5 rtl:space-x-reverse animate-in fade-in slide-in-from-bottom-3 duration-300"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="p-1 bg-white/20 rounded-full">
            <Wifi className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-xs font-extrabold flex items-center space-x-1 rtl:space-x-reverse">
              <span>{lang === 'ar' ? 'تمت استعادة الاتصال بالإنترنت' : 'Back Online'}</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-200" />
            </div>
            <div className="text-[10px] text-emerald-100">
              {lang === 'ar' 
                ? 'الاتصال مستقر وجميع الميزات نشطة ومزامنة' 
                : 'Connection restored. All online services synced.'}
            </div>
          </div>
          <button
            onClick={() => setShowReconnectedToast(false)}
            className="text-emerald-200 hover:text-white text-xs font-bold px-1.5 py-0.5"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
};
