import React, { useState, useCallback } from 'react';
import { Copy, Check, Download, FileCode, Sparkles, ShieldCheck } from 'lucide-react';
import { TypescriptSchemaExport, LanguageType } from '../types';
import { translations } from '../utils/translations';

interface TypeScriptSchemaViewProps {
  schema: TypescriptSchemaExport;
  lang: LanguageType;
}

export const TypeScriptSchemaView: React.FC<TypeScriptSchemaViewProps> = React.memo(({ schema, lang }) => {
  const t = translations[lang];
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(schema.rawTypeScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [schema.rawTypeScript]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([schema.rawTypeScript], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `types.ts`;
    a.click();
    URL.revokeObjectURL(url);
  }, [schema.rawTypeScript]);

  return (
    <div className="space-y-6 text-left">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
        <div>
          <h4 className="font-extrabold text-sm sm:text-base text-slate-950 flex items-center space-x-2 rtl:space-x-reverse">
            <FileCode className="w-4 h-4 text-blue-600" />
            <span>{t.typesTitle}</span>
          </h4>
          <p className="text-xs text-slate-600 font-medium">{t.typesSub}</p>
        </div>

        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg border border-slate-300 flex items-center space-x-1.5 rtl:space-x-reverse transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t.copied : t.copyTypes}</span>
          </button>
          <button
            onClick={handleDownload}
            className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-lg border-2 border-slate-900 flex items-center space-x-1.5 rtl:space-x-reverse transition-all shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.downloadTypes}</span>
          </button>
        </div>
      </div>

      {/* Code Editor Container */}
      <div className="bg-slate-950 text-white p-5 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs font-mono text-slate-400">
          <span className="flex items-center space-x-2 rtl:space-x-reverse text-emerald-400 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>src/types.ts (Strict TypeScript 5.8+)</span>
          </span>
          <span>100% Clean-Room Decoupled</span>
        </div>

        <pre className="text-xs font-mono text-slate-200 overflow-x-auto max-h-96 whitespace-pre-wrap leading-relaxed">
          {schema.rawTypeScript}
        </pre>
      </div>
    </div>
  );
});

TypeScriptSchemaView.displayName = 'TypeScriptSchemaView';

