import React from 'react';
import { SAMPLE_REPOS } from '../utils/reverseEngine';
import { LanguageType, SampleRepo } from '../types';
import { translations } from '../utils/translations';
import { Star, ShieldCheck, Sparkles, ArrowUpRight, Layers, Code2 } from 'lucide-react';

interface ArchitectureGalleryProps {
  lang: LanguageType;
  onSelectRepo: (repo: SampleRepo) => void;
}

export const ArchitectureGallery: React.FC<ArchitectureGalleryProps> = React.memo(({ lang, onSelectRepo }) => {
  const t = translations[lang];

  return (
    <div className="mt-8 mb-12 space-y-6">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{t.cleanRoomBadge}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-sans tracking-tight">
          {t.galleryHeader}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 font-medium">
          {t.gallerySub}
        </p>
      </div>

      {/* Grid of Architectural Blueprints */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {SAMPLE_REPOS.map((repo) => (
          <div
            key={repo.id}
            className="bg-white rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] p-5 flex flex-col justify-between hover:-translate-y-1 transition-all group"
          >
            <div className="space-y-3">
              {/* Top Meta */}
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 text-[11px] font-extrabold rounded-md border border-slate-300">
                  {repo.badge || repo.category.toUpperCase()}
                </span>
                <div className="flex items-center space-x-1 rtl:space-x-reverse text-xs font-bold text-amber-600">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span>{repo.stars}</span>
                </div>
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="text-base font-extrabold text-slate-950 group-hover:text-blue-600 transition flex items-center justify-between">
                  <span>{repo.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5 line-clamp-2">
                  {repo.description[lang]}
                </p>
              </div>

              {/* Design Highlights Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {repo.designHighlights.slice(0, 3).map((item, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-bold px-2 py-0.5 bg-slate-50 border border-slate-200 text-slate-700 rounded-md"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Stack summary */}
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-[11px] font-semibold text-slate-600 pt-1">
                <Code2 className="w-3.5 h-3.5 text-slate-400" />
                <span>{repo.presetPrompt?.techStack.slice(0, 3).join(' • ')}</span>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-4 mt-3 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-700 flex items-center space-x-1 rtl:space-x-reverse">
                <ShieldCheck className="w-3 h-3" />
                <span>{repo.license}</span>
              </span>

              <button
                onClick={() => onSelectRepo(repo)}
                className="px-3.5 py-1.5 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-xl border border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-x-[1px] active:translate-y-[1px] transition flex items-center space-x-1 rtl:space-x-reverse"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{t.useArchitecture}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

ArchitectureGallery.displayName = 'ArchitectureGallery';
