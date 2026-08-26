import React, { useState, useEffect } from 'react';
import { 
  SlidersHorizontal, 
  Sun, 
  Moon, 
  Monitor, 
  Globe, 
  WifiOff, 
  Smartphone, 
  Tablet, 
  Laptop, 
  Menu, 
  X,
  Sparkles,
  Download,
  History,
  Play,
  ShieldCheck,
  Chrome
} from 'lucide-react';
import { LanguageType, ThemeType, DeviceType, LegalModalType } from '../types';
import { translations } from '../utils/translations';

interface NavbarProps {
  lang: LanguageType;
  setLang: (l: LanguageType) => void;
  theme: ThemeType;
  setTheme: (t: ThemeType) => void;
  onOpenModal: (modal: LegalModalType) => void;
  deferredPrompt: any;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  theme,
  setTheme,
  onOpenModal,
  deferredPrompt,
}) => {
  const t = translations[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  const handleAction = (callback: () => void) => {
    callback();
    setMobileMenuOpen(false);
  };

  return (
    <header className="w-full border-b-2 border-slate-900 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-40 transition-colors">
      {/* Top Navbar Row */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" dir="ltr">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <a 
            href="#" 
            id="brand-logo-link"
            className="flex items-center text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans select-none"
          >
            <span>promt</span>
            <span className="text-red-600">ai</span>
          </a>
        </div>

        {/* Desktop Consolidated Quick Controls & Navigation */}
        <div className="hidden md:flex items-center space-x-2 sm:space-x-2.5">
          {/* 1-Click Run Locally / Offline Button */}
          <button
            id="nav-run-local-btn"
            onClick={() => onOpenModal('run-local')}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-950 dark:text-emerald-300 text-xs font-bold rounded-xl border border-emerald-300 dark:border-emerald-700/60 transition shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] active:translate-x-[0.5px] active:translate-y-[0.5px]"
            title={t.runLocalBtn}
          >
            <WifiOff className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{t.runLocalBtn}</span>
          </button>

          {/* 1-Click Install App / Desktop Program Button */}
          <button
            id="nav-install-app-btn"
            onClick={() => onOpenModal('install-app')}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-950 dark:text-indigo-200 text-xs font-bold rounded-xl border border-indigo-200 dark:border-indigo-800 transition shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] active:translate-x-[0.5px] active:translate-y-[0.5px]"
            title={t.installAppBtn}
          >
            {device === 'phone' ? (
              <Smartphone className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            ) : device === 'tablet' ? (
              <Tablet className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            ) : (
              <Laptop className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            )}
            <span>
              {device === 'phone'
                ? t.installMobileBtn
                : device === 'tablet'
                ? t.installTabletBtn
                : t.installDesktopBtn}
            </span>
          </button>

          {/* Consolidated Unified Quick Hub & Settings Button */}
          <button
            id="nav-quick-settings-btn"
            onClick={() => onOpenModal('quick-settings')}
            className="flex items-center space-x-2 px-3.5 py-1.5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-extrabold rounded-xl border-2 border-slate-900 dark:border-white transition shadow-[2px_2px_0px_0px_rgba(79,70,229,1)] active:translate-x-[1px] active:translate-y-[1px]"
            title={t.quickSettingsTitle}
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-400 dark:text-indigo-600" />
            <span>{t.quickSettingsTitle}</span>
            <div className="flex items-center space-x-1 pl-1.5 border-l border-slate-700 dark:border-slate-300">
              <span className="text-[10px] font-mono uppercase bg-indigo-600 text-white px-1.5 py-0.2 rounded font-bold">
                {lang.toUpperCase()}
              </span>
              {theme === 'dark' ? (
                <Moon className="w-3 h-3 text-indigo-300 dark:text-indigo-600" />
              ) : theme === 'light' ? (
                <Sun className="w-3 h-3 text-amber-400 dark:text-amber-500" />
              ) : (
                <Monitor className="w-3 h-3 text-slate-300 dark:text-slate-600" />
              )}
            </div>
          </button>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex md:hidden items-center space-x-2">
          {/* Quick Settings Icon Button for Mobile */}
          <button
            id="mobile-quick-hub-btn"
            onClick={() => onOpenModal('quick-settings')}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl border border-slate-300 dark:border-slate-700 flex items-center justify-center transition shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]"
            title={t.quickSettingsTitle}
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </button>

          {/* Quick Install Mobile Icon */}
          <button
            id="mobile-quick-install-btn"
            onClick={() => onOpenModal('install-app')}
            className="p-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 rounded-xl border border-indigo-200 dark:border-indigo-800 flex items-center justify-center transition shadow-[1px_1px_0px_0px_rgba(79,70,229,1)]"
            title={t.installAppBtn}
          >
            <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </button>

          {/* Mobile Hamburger Drawer Toggle */}
          <button
            id="mobile-hamburger-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
            className="p-2 bg-slate-950 dark:bg-white text-white dark:text-slate-950 rounded-xl border-2 border-slate-900 dark:border-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.8)] active:translate-x-[1px] active:translate-y-[1px] transition flex items-center justify-center"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 text-white dark:text-slate-950" />
            ) : (
              <Menu className="w-4 h-4 text-white dark:text-slate-950" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div 
          id="mobile-nav-drawer"
          className="md:hidden border-t-2 border-slate-900 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-200"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          {/* Quick Settings Action Card */}
          <button
            id="mobile-nav-quick-settings"
            onClick={() => handleAction(() => onOpenModal('quick-settings'))}
            className="w-full flex items-center justify-between p-3 bg-indigo-600 text-white font-extrabold text-xs rounded-2xl border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition"
          >
            <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
              <SlidersHorizontal className="w-5 h-5 text-indigo-200" />
              <span>{t.quickSettingsTitle}</span>
            </div>
            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-md font-mono">
              {lang.toUpperCase()} • {theme.toUpperCase()}
            </span>
          </button>

          {/* Action Grid */}
          <div className="grid grid-cols-2 gap-2">
            {/* Install App */}
            <button
              id="mobile-nav-install"
              onClick={() => handleAction(() => onOpenModal('install-app'))}
              className="flex items-center space-x-2 rtl:space-x-reverse p-2.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-950 dark:text-indigo-200 font-bold text-xs rounded-xl border border-indigo-200 dark:border-indigo-800 text-start"
            >
              <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span className="truncate">{t.installAppBtn}</span>
            </button>

            {/* Run Locally */}
            <button
              id="mobile-nav-local"
              onClick={() => handleAction(() => onOpenModal('run-local'))}
              className="flex items-center space-x-2 rtl:space-x-reverse p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200 font-bold text-xs rounded-xl border border-emerald-300 dark:border-emerald-800 text-start"
            >
              <WifiOff className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="truncate">{t.runLocalBtn}</span>
            </button>

            {/* Sandbox */}
            <button
              id="mobile-nav-sandbox"
              onClick={() => handleAction(() => onOpenModal('sandbox'))}
              className="flex items-center space-x-2 rtl:space-x-reverse p-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700 text-start"
            >
              <Play className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">Sandbox</span>
            </button>

            {/* History */}
            <button
              id="mobile-nav-history"
              onClick={() => handleAction(() => onOpenModal('history'))}
              className="flex items-center space-x-2 rtl:space-x-reverse p-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700 text-start"
            >
              <History className="w-4 h-4 text-slate-600 dark:text-slate-400 shrink-0" />
              <span className="truncate">{t.historyNavBtn}</span>
            </button>

            {/* Extension */}
            <button
              id="mobile-nav-extension"
              onClick={() => handleAction(() => onOpenModal('extension'))}
              className="flex items-center space-x-2 rtl:space-x-reverse p-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-200 font-bold text-xs rounded-xl border border-blue-200 dark:border-blue-800 text-start"
            >
              <Chrome className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="truncate">{t.extensionNavBtn}</span>
            </button>

            {/* Clean-Room */}
            <button
              id="mobile-nav-cleanroom"
              onClick={() => handleAction(() => onOpenModal('cleanroom'))}
              className="flex items-center space-x-2 rtl:space-x-reverse p-2.5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700 text-start"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="truncate">{t.cleanRoomBadge}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
