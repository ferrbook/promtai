import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sun, 
  Moon, 
  Monitor, 
  Globe, 
  Download, 
  WifiOff, 
  Sparkles, 
  Smartphone, 
  Tablet, 
  Laptop, 
  Check, 
  Layers, 
  Clock, 
  ShieldCheck, 
  SlidersHorizontal 
} from 'lucide-react';
import { LanguageType, ThemeType, DeviceType, LegalModalType } from '../types';
import { translations } from '../utils/translations';

interface QuickSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageType;
  onLanguageChange: (newLang: LanguageType) => void;
  theme: ThemeType;
  onThemeChange: (newTheme: ThemeType) => void;
  onOpenModal: (modal: LegalModalType) => void;
}

export const QuickSettingsModal: React.FC<QuickSettingsModalProps> = ({
  isOpen,
  onClose,
  lang,
  onLanguageChange,
  theme,
  onThemeChange,
  onOpenModal,
}) => {
  const t = translations[lang];
  const [device, setDevice] = useState<DeviceType>('desktop');

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    const isTablet = /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/.test(ua) || 
      (navigator.maxTouchPoints > 1 && window.innerWidth >= 768 && window.innerWidth <= 1200);
    const isMobile = /iphone|ipod|android.*mobile|windows.*phone|blackberry/.test(ua) || (window.innerWidth < 768);

    if (isTablet) {
      setDevice('tablet');
    } else if (isMobile) {
      setDevice('phone');
    } else {
      setDevice('desktop');
    }
  }, []);

  if (!isOpen) return null;

  const handleDeviceLanguageSync = () => {
    const systemLang = navigator.language || (navigator.languages && navigator.languages[0]) || 'en';
    const isArabic = systemLang.toLowerCase().startsWith('ar');
    onLanguageChange(isArabic ? 'ar' : 'en');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] dark:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.8)] relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 rtl:right-auto rtl:left-5 p-2 rounded-xl text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          aria-label={t.close}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
          <div className="w-11 h-11 rounded-2xl bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white border-2 border-slate-900 dark:border-slate-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] shrink-0">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-950 dark:text-white">
              {t.quickSettingsTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.quickSettingsSub}
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Section 1: Theme Selector */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
            <label className="block text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              {t.themeLabel}
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onThemeChange('light')}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center space-y-1.5 transition border-2 ${
                  theme === 'light'
                    ? 'bg-white text-indigo-700 border-indigo-600 shadow-[2px_2px_0px_0px_rgba(79,70,229,1)]'
                    : 'bg-white/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <Sun className="w-4 h-4 text-amber-500" />
                <span>{t.themeLight}</span>
              </button>

              <button
                type="button"
                onClick={() => onThemeChange('dark')}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center space-y-1.5 transition border-2 ${
                  theme === 'dark'
                    ? 'bg-slate-950 text-indigo-400 border-indigo-500 shadow-[2px_2px_0px_0px_rgba(99,102,241,1)]'
                    : 'bg-white/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <Moon className="w-4 h-4 text-indigo-400" />
                <span>{t.themeDark}</span>
              </button>

              <button
                type="button"
                onClick={() => onThemeChange('system')}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center space-y-1.5 transition border-2 ${
                  theme === 'system'
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-600 dark:border-indigo-400 shadow-[2px_2px_0px_0px_rgba(79,70,229,1)]'
                    : 'bg-white/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <Monitor className="w-4 h-4 text-slate-500" />
                <span>{t.themeSystem}</span>
              </button>
            </div>
          </div>

          {/* Section 2: Language Selector */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                {t.languageLabel}
              </label>
              <button
                type="button"
                onClick={handleDeviceLanguageSync}
                className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1 rtl:space-x-reverse"
              >
                <Sparkles className="w-3 h-3 text-indigo-500" />
                <span>{t.langAutoDetect}</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onLanguageChange('ar')}
                className={`py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-between transition border-2 ${
                  lang === 'ar'
                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Globe className="w-4 h-4" />
                  <span>{t.langAr}</span>
                </div>
                {lang === 'ar' && <Check className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-between transition border-2 ${
                  lang === 'en'
                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Globe className="w-4 h-4" />
                  <span>{t.langEn}</span>
                </div>
                {lang === 'en' && <Check className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Section 3: Smart Device Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* Install App Button */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenModal('install-app');
              }}
              className="p-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-2xl font-extrabold text-xs flex items-center space-x-3 rtl:space-x-reverse border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_rgba(79,70,229,1)] active:translate-x-[1px] active:translate-y-[1px] transition text-start"
            >
              <div className="w-8 h-8 rounded-xl bg-indigo-500 dark:bg-indigo-600 text-white flex items-center justify-center shrink-0">
                {device === 'phone' ? (
                  <Smartphone className="w-4 h-4" />
                ) : device === 'tablet' ? (
                  <Tablet className="w-4 h-4" />
                ) : (
                  <Laptop className="w-4 h-4" />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-extrabold truncate">
                  {device === 'phone'
                    ? t.installMobileBtn
                    : device === 'tablet'
                    ? t.installTabletBtn
                    : t.installDesktopBtn}
                </p>
                <p className="text-[10px] text-indigo-300 dark:text-indigo-700 font-normal truncate">
                  {lang === 'ar' ? 'تثبيت فوري ومستقل' : 'Standalone PWA App'}
                </p>
              </div>
            </button>

            {/* Run Locally Button */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenModal('run-local');
              }}
              className="p-3.5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl font-extrabold text-xs flex items-center space-x-3 rtl:space-x-reverse border-2 border-slate-900 dark:border-slate-700 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] active:translate-x-[1px] active:translate-y-[1px] transition text-start hover:bg-slate-50 dark:hover:bg-slate-750"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <WifiOff className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="font-extrabold truncate">{t.runLocalBtn}</p>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-normal truncate">
                  {lang === 'ar' ? 'تشغيل أوفلاين 100%' : '100% Offline Engine'}
                </p>
              </div>
            </button>
          </div>

          {/* Quick Shortcuts */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenModal('history');
              }}
              className="font-bold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center space-x-1.5 rtl:space-x-reverse"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{t.historyNavBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenModal('sandbox');
              }}
              className="font-bold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center space-x-1.5 rtl:space-x-reverse"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t.openInSandbox}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenModal('cleanroom');
              }}
              className="font-bold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center space-x-1.5 rtl:space-x-reverse"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.cleanRoomGuarantee}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
