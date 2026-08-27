import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Tablet, 
  Laptop, 
  Download, 
  CheckCircle2, 
  Share2, 
  PlusSquare, 
  MoreVertical, 
  Sparkles, 
  X,
  Layers
} from 'lucide-react';
import { LanguageType, DeviceType } from '../types';
import { translations } from '../utils/translations';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageType;
  deferredPrompt: any;
  onInstallSuccess?: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  onClose,
  lang,
  deferredPrompt,
  onInstallSuccess,
}) => {
  const t = translations[lang];
  const [device, setDevice] = useState<DeviceType>('desktop');
  const [isStandalone, setIsStandalone] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    // Check if running in standalone display mode
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true) {
      setIsStandalone(true);
    }

    // Detect device type accurately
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

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      setInstalling(true);
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setInstalled(true);
          if (onInstallSuccess) {
            onInstallSuccess();
          }
        }
      } catch (err) {
        console.error('PWA install prompt error:', err);
      } finally {
        setInstalling(false);
      }
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-700 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] dark:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.8)] relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rtl:right-auto rtl:left-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          aria-label={t.close}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white border-2 border-slate-900 dark:border-slate-700 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] shrink-0">
            {device === 'phone' ? (
              <Smartphone className="w-4 h-4" />
            ) : device === 'tablet' ? (
              <Tablet className="w-4 h-4" />
            ) : (
              <Laptop className="w-4 h-4" />
            )}
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
              {t.installModalTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.installModalSub}
            </p>
          </div>
        </div>

        {/* Device Detection Banner */}
        <div className="mb-4 p-3 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 rounded-2xl flex items-center justify-between">
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-indigo-950 dark:text-indigo-200">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>
              {device === 'phone'
                ? t.deviceDetectedPhone
                : device === 'tablet'
                ? t.deviceDetectedTablet
                : t.deviceDetectedDesktop}
            </span>
          </div>
          <span className="text-[9px] uppercase tracking-wider font-mono font-bold bg-indigo-200 dark:bg-indigo-900 text-indigo-900 dark:text-indigo-200 px-1.5 py-0.5 rounded">
            PWA
          </span>
        </div>

        {/* Already Installed Standalone Notice */}
        {isStandalone || installed ? (
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-600 dark:border-emerald-500 rounded-2xl text-emerald-950 dark:text-emerald-200 flex items-center space-x-3 rtl:space-x-reverse mb-6">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <p className="font-extrabold text-sm sm:text-base">{t.installedSuccessNotice}</p>
              <p className="text-xs text-emerald-800 dark:text-emerald-300">
                {lang === 'ar'
                  ? 'يعمل التطبيق حالياً بأعلى أداء في نافذة برمجية مستقلة دون الحاجة لمتصفح.'
                  : 'Operating in standalone high-performance window with offline storage.'}
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Native 1-Click Install Button (When prompt is available) */}
            {deferredPrompt && (
              <div className="mb-6">
                <button
                  onClick={handleInstallClick}
                  disabled={installing}
                  className="w-full py-4 px-6 bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 font-extrabold text-sm sm:text-base rounded-2xl border-2 border-slate-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(79,70,229,1)] active:translate-x-[1px] active:translate-y-[1px] transition flex items-center justify-center space-x-2 rtl:space-x-reverse"
                >
                  <Download className="w-5 h-5 text-indigo-400 dark:text-indigo-600" />
                  <span>{installing ? t.generating : t.installActionNow}</span>
                </button>
                <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
                  {t.installPromptReady}
                </p>
              </div>
            )}

            {/* Device-Specific Step-by-Step Instructions */}
            <div className="space-y-4">
              {/* Phone & Tablet iOS Guide */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
                <div className="flex items-center space-x-2 rtl:space-x-reverse mb-3 font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                  <Smartphone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{t.iosInstallGuideTitle}</span>
                </div>
                <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside">
                  <li className="flex items-start space-x-2 rtl:space-x-reverse">
                    <Share2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <span>{t.iosInstallGuideStep1}</span>
                  </li>
                  <li className="flex items-start space-x-2 rtl:space-x-reverse">
                    <PlusSquare className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{t.iosInstallGuideStep2}</span>
                  </li>
                  <li className="flex items-start space-x-2 rtl:space-x-reverse">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{t.iosInstallGuideStep3}</span>
                  </li>
                </ol>
              </div>

              {/* Android Guide */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
                <div className="flex items-center space-x-2 rtl:space-x-reverse mb-3 font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                  <Tablet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t.androidInstallGuideTitle}</span>
                </div>
                <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside">
                  <li className="flex items-start space-x-2 rtl:space-x-reverse">
                    <MoreVertical className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <span>{t.androidInstallGuideStep1}</span>
                  </li>
                  <li className="flex items-start space-x-2 rtl:space-x-reverse">
                    <Download className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{t.androidInstallGuideStep2}</span>
                  </li>
                </ol>
              </div>

              {/* Desktop / PC Guide */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl">
                <div className="flex items-center space-x-2 rtl:space-x-reverse mb-3 font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                  <Laptop className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>{t.desktopInstallGuideTitle}</span>
                </div>
                <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside">
                  <li className="flex items-start space-x-2 rtl:space-x-reverse">
                    <Layers className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                    <span>{t.desktopInstallGuideStep1}</span>
                  </li>
                  <li className="flex items-start space-x-2 rtl:space-x-reverse">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{t.desktopInstallGuideStep2}</span>
                  </li>
                </ol>
              </div>
            </div>
          </>
        )}

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs rounded-xl transition"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
