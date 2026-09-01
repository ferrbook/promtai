import React, { useState, useMemo, useCallback } from 'react';
import { 
  CheckSquare, 
  Square, 
  Copy, 
  Check, 
  Bot, 
  ListChecks, 
  CheckCircle2, 
  Download 
} from 'lucide-react';
import { AgentPhaseStep, LanguageType } from '../types';
import { translations } from '../utils/translations';

interface AgentPlanViewProps {
  plan: AgentPhaseStep[];
  lang: LanguageType;
}

export const AgentPlanView: React.FC<AgentPlanViewProps> = React.memo(({ plan, lang }) => {
  const t = translations[lang];
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const toggleTask = useCallback((taskKey: string) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [taskKey]: !prev[taskKey],
    }));
  }, []);

  const planMarkdown = useMemo(() => {
    return plan
      .map(
        (p) => `### ${p.phaseName}
**Goal**: ${p.goal}

**Tasks**:
${p.tasks.map((t) => `- [ ] ${t}`).join('\n')}

**Acceptance Criteria**:
${p.acceptanceCriteria.map((c) => `- ✅ ${c}`).join('\n')}
`
      )
      .join('\n\n');
  }, [plan]);

  const handleCopyPlan = useCallback(() => {
    navigator.clipboard.writeText(planMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [planMarkdown]);

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
        <div>
          <h4 className="font-extrabold text-sm sm:text-base text-slate-950 flex items-center space-x-2 rtl:space-x-reverse">
            <Bot className="w-4 h-4 text-purple-600" />
            <span>{t.agentplanFormat}</span>
          </h4>
          <p className="text-xs text-slate-600 font-medium">
            {lang === 'ar' 
              ? 'مخطط زمني تنفيذي لوكلاء الذكاء الاصطناعي (Cursor Agent, Devin, Windsurf)' 
              : 'Phased execution plan for autonomous AI agents (Cursor Agent, Devin, Windsurf)'}
          </p>
        </div>

        <button
          onClick={handleCopyPlan}
          className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-lg border-2 border-slate-900 flex items-center space-x-1.5 rtl:space-x-reverse transition-all shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? t.copied : t.copyPrompt}</span>
        </button>
      </div>

      {/* Phased Cards */}
      <div className="space-y-4">
        {plan.map((phase, pIdx) => (
          <div
            key={phase.id}
            className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] space-y-3"
          >
            <div className="flex items-center justify-between border-b-2 border-slate-100 pb-2">
              <h5 className="font-extrabold text-sm text-slate-950 flex items-center space-x-2 rtl:space-x-reverse">
                <span className="w-6 h-6 rounded-full bg-slate-950 text-white text-xs flex items-center justify-center font-bold">
                  {pIdx + 1}
                </span>
                <span>{phase.phaseName}</span>
              </h5>
            </div>

            <p className="text-xs text-slate-700 font-medium bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <span className="font-bold text-slate-900">{lang === 'ar' ? 'الهدف المحوري: ' : 'Objective: '}</span>
              {phase.goal}
            </p>

            <div className="space-y-2 pt-1">
              <span className="text-xs font-bold text-slate-500 block">
                {lang === 'ar' ? 'المهام التنفيذية:' : 'Actionable Tasks:'}
              </span>
              <div className="space-y-1.5">
                {phase.tasks.map((task, tIdx) => {
                  const taskKey = `${phase.id}_${tIdx}`;
                  const isDone = !!completedTasks[taskKey];
                  return (
                    <div
                      key={tIdx}
                      onClick={() => toggleTask(taskKey)}
                      className={`flex items-start space-x-2 rtl:space-x-reverse p-2 rounded-lg cursor-pointer transition-all border ${
                        isDone 
                          ? 'bg-emerald-50 border-emerald-300 text-slate-500 line-through' 
                          : 'bg-white border-slate-200 hover:border-slate-400 text-slate-800'
                      }`}
                    >
                      {isDone ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span className="text-xs font-medium leading-relaxed">{task}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-1">
              <span className="text-[11px] font-bold text-emerald-700 block">
                {lang === 'ar' ? 'معايير القبول والجودة:' : 'Acceptance Criteria:'}
              </span>
              <ul className="space-y-1 text-xs text-slate-600">
                {phase.acceptanceCriteria.map((crit, cIdx) => (
                  <li key={cIdx} className="flex items-center space-x-1.5 rtl:space-x-reverse">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{crit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

AgentPlanView.displayName = 'AgentPlanView';
