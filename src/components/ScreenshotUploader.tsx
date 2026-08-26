import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, Image as ImageIcon, Sparkles, Check, AlertCircle } from 'lucide-react';
import { LanguageType, ExtractedWebsiteData } from '../types';
import { translations } from '../utils/translations';
import { analyzeScreenshot } from '../utils/reverseEngine';

interface ScreenshotUploaderProps {
  lang: LanguageType;
  onAnalysisComplete: (data: ExtractedWebsiteData) => void;
  loading: boolean;
  setLoading: (l: boolean) => void;
}

export const ScreenshotUploader: React.FC<ScreenshotUploaderProps> = ({
  lang,
  onAnalysisComplete,
  loading,
  setLoading,
}) => {
  const t = translations[lang];
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Listen for clipboard paste events (Ctrl+V / Cmd+V)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          if (blob) {
            handleFileSelect(blob);
          }
          break;
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!imageFile && !previewUrl) return;
    setLoading(true);
    try {
      const result = await analyzeScreenshot(imageFile || previewUrl!);
      onAnalysisComplete(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-left mb-6 space-y-4">
      {/* Drag & Drop Target Area */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`p-6 sm:p-8 rounded-xl border-2 border-dashed text-center cursor-pointer transition-all ${
          dragOver 
            ? 'border-blue-600 bg-blue-50/50' 
            : previewUrl 
            ? 'border-slate-900 bg-slate-50' 
            : 'border-slate-300 hover:border-slate-900 bg-slate-50/50'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
        />

        {previewUrl ? (
          <div className="space-y-3">
            <div className="max-h-56 overflow-hidden rounded-lg border-2 border-slate-900 inline-block shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <img src={previewUrl} alt="Uploaded UI Screenshot" className="max-h-56 object-contain" />
            </div>
            <p className="text-xs font-bold text-slate-700">
              {lang === 'ar' ? 'انقر لتغيير الصورة أو الصق لقطة أخرى (Ctrl+V)' : 'Click to change image or paste another (Ctrl+V)'}
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-w-md mx-auto">
            <div className="w-12 h-12 bg-white rounded-xl border-2 border-slate-900 flex items-center justify-center mx-auto shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <UploadCloud className="w-6 h-6 text-slate-900" />
            </div>
            <h4 className="text-sm sm:text-base font-extrabold text-slate-950">
              {t.screenshotUploadTitle}
            </h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              {t.screenshotUploadSub}
            </p>
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-slate-600 font-medium">
          <ImageIcon className="w-4 h-4 text-blue-600" />
          <span>{lang === 'ar' ? 'معالجة محلية داخل المتصفح (تكلفة خادم = 0$)' : '100% In-Browser Canvas Analysis (Zero Server Cost)'}</span>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!previewUrl || loading}
          className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs sm:text-sm border-2 border-slate-900 transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse ${
            !previewUrl || loading
              ? 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed'
              : 'bg-slate-950 hover:bg-slate-800 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] active:translate-x-[2px] active:translate-y-[2px]'
          }`}
        >
          {loading ? (
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>{t.generating}</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{t.screenshotAnalyzeBtn}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
