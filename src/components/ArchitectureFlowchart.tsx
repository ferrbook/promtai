import React, { useState, useCallback } from 'react';
import { 
  Copy, 
  Check, 
  Download, 
  Layers, 
  ArrowDown, 
  Database, 
  Server, 
  Layout, 
  Cpu, 
  Radio
} from 'lucide-react';
import { ArchitectureDiagramData, LanguageType } from '../types';
import { translations } from '../utils/translations';

interface ArchitectureFlowchartProps {
  data: ArchitectureDiagramData;
  lang: LanguageType;
}

export const ArchitectureFlowchart: React.FC<ArchitectureFlowchartProps> = React.memo(({ data, lang }) => {
  const t = translations[lang];
  const [copied, setCopied] = useState(false);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const handleCopyMermaid = useCallback(() => {
    navigator.clipboard.writeText(data.mermaidCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [data.mermaidCode]);

  const handleDownloadSvg = useCallback(() => {
    const svgElement = document.getElementById('promtai-architecture-svg');
    if (!svgElement) return;
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `architecture-flowchart.svg`;
    downloadLink.click();
    URL.revokeObjectURL(svgUrl);
  }, []);

  const getNodeIcon = (category: string) => {
    switch (category) {
      case 'client':
        return <Layout className="w-5 h-5 text-indigo-600 shrink-0" />;
      case 'state':
        return <Radio className="w-5 h-5 text-emerald-600 shrink-0" />;
      case 'routing':
        return <Server className="w-5 h-5 text-amber-600 shrink-0" />;
      case 'service':
        return <Cpu className="w-5 h-5 text-blue-600 shrink-0" />;
      case 'db':
        return <Database className="w-5 h-5 text-purple-600 shrink-0" />;
      default:
        return <Layers className="w-5 h-5 text-slate-600 shrink-0" />;
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
        <div>
          <h4 className="font-extrabold text-sm sm:text-base text-slate-950 flex items-center space-x-2 rtl:space-x-reverse">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>{t.diagramTitle}</span>
          </h4>
          <p className="text-xs text-slate-600 font-medium">{t.diagramSub}</p>
        </div>

        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <button
            onClick={handleCopyMermaid}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg border border-slate-300 flex items-center space-x-1.5 rtl:space-x-reverse transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t.copied : t.copyMermaid}</span>
          </button>
          <button
            onClick={handleDownloadSvg}
            className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-lg border-2 border-slate-900 flex items-center space-x-1.5 rtl:space-x-reverse transition-all shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.downloadSvg}</span>
          </button>
        </div>
      </div>

      {/* Interactive Visual Flow Diagram */}
      <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
        <div className="flex flex-col items-center space-y-3 max-w-xl mx-auto">
          {data.nodes.map((node, index) => (
            <React.Fragment key={node.id}>
              <div
                onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all cursor-pointer bg-white text-left ${
                  selectedNode === node.id
                    ? 'border-indigo-600 shadow-[4px_4px_0px_0px_rgba(79,70,229,1)] scale-[1.02]'
                    : 'border-slate-900 hover:border-slate-700 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    {getNodeIcon(node.category)}
                    <div>
                      <h5 className="font-black text-sm text-slate-950">{node.label}</h5>
                      <p className="text-xs text-slate-600 font-medium">{node.details}</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-slate-100 text-slate-700 font-bold rounded border border-slate-300">
                    {node.category}
                  </span>
                </div>
              </div>

              {index < data.nodes.length - 1 && (
                <div className="flex flex-col items-center text-slate-400 py-0.5">
                  <ArrowDown className="w-4 h-4 text-slate-900 animate-bounce" />
                  <span className="text-[10px] font-mono font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-sm">
                    {data.edges[index]?.label || 'Event Pipeline'}
                  </span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Hidden SVG element for true vector export */}
        <svg
          id="promtai-architecture-svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 600 450"
          className="hidden"
        >
          <rect width="600" height="450" fill="#ffffff" rx="16" />
          <text x="30" y="40" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="#0f172a">
            promtai Clean-Room Architecture Flowchart
          </text>
          {data.nodes.map((node, i) => (
            <g key={node.id} transform={`translate(50, ${70 + i * 70})`}>
              <rect width="500" height="50" rx="8" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
              <text x="20" y="30" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="#0f172a">
                {node.label} - {node.details}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Mermaid Markdown Code Box */}
      <div className="bg-slate-950 text-white p-4 rounded-xl border-2 border-slate-900 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Mermaid.js Diagram Specification (README.md Ready)</span>
          <button
            onClick={handleCopyMermaid}
            className="text-amber-300 hover:text-amber-200 flex items-center space-x-1 rtl:space-x-reverse"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="text-xs font-mono text-emerald-300 p-3 bg-slate-900 rounded-lg overflow-x-auto whitespace-pre-wrap">
          {data.mermaidCode}
        </pre>
      </div>
    </div>
  );
});

ArchitectureFlowchart.displayName = 'ArchitectureFlowchart';
