import React, { useState, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Play, 
  Plus, 
  Trash2, 
  Download, 
  Copy, 
  Check, 
  Layers, 
  Cpu, 
  ArrowRight, 
  RefreshCw, 
  Share2, 
  Search, 
  Filter, 
  Code, 
  CheckCircle2, 
  Sliders, 
  Bot, 
  Zap, 
  Eye, 
  Maximize2, 
  Minimize2, 
  HelpCircle,
  FileCode,
  Terminal,
  ShieldCheck,
  Globe,
  Database,
  Workflow
} from 'lucide-react';
import { 
  LanguageType, 
  AISkillSpec, 
  AISkillCategory, 
  AgentWorkflowNode, 
  AgentWorkflowEdge, 
  AgentWorkflowDAG,
  WorkflowPort 
} from '../types';
import { OPEN_SOURCE_SKILLS } from '../data/openSourceSkills';

interface AgentWorkflowCanvasProps {
  lang: LanguageType;
  onExportSkill?: (skill: AISkillSpec) => void;
}

// Initial Starter DAG Templates
const WORKFLOW_TEMPLATES: Array<{
  id: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  badge: string;
  nodes: AgentWorkflowNode[];
  edges: AgentWorkflowEdge[];
}> = [
  {
    id: 'feature-shipper',
    nameEn: 'Autonomous SaaS Feature Shipper',
    nameAr: 'شاحن ميزات الـ SaaS المستقل',
    descEn: 'Full-stack delivery from research to clean code, database migrations, UI tokens, and E2E tests.',
    descAr: 'تدفق كامل من البحث والتأصيل إلى الكود النظيف، ومخططات قواعد البيانات، وتصميم الواجهة، واختبارات الـ E2E.',
    badge: 'Production Swarm',
    nodes: [
      {
        id: 'node-1',
        skillId: 'web-search-grounding',
        name: 'web-search-grounding',
        displayName: 'Web Grounding & Research',
        category: 'search-web',
        x: 40,
        y: 80,
        inputs: [{ id: 'in-query', name: 'search_query', type: 'text' }],
        outputs: [{ id: 'out-results', name: 'grounded_specs', type: 'text' }],
        config: { search_depth: 'deep', max_sources: 5 },
        status: 'idle'
      },
      {
        id: 'node-2',
        skillId: 'clean-room-transpiler',
        name: 'clean-room-transpiler',
        displayName: 'Clean-Room Architecture',
        category: 'security-cleanroom',
        x: 320,
        y: 80,
        inputs: [{ id: 'in-specs', name: 'grounded_specs', type: 'text' }],
        outputs: [
          { id: 'out-types', name: 'domain_types', type: 'schema' },
          { id: 'out-ast', name: 'clean_ast', type: 'code' }
        ],
        config: { target_stack: 'React 19 + TypeScript', strict_types: true },
        status: 'idle'
      },
      {
        id: 'node-3',
        skillId: 'sql-query-architect',
        name: 'sql-query-architect',
        displayName: 'SQL & Migration Engine',
        category: 'database-sql',
        x: 600,
        y: 40,
        inputs: [{ id: 'in-types', name: 'domain_types', type: 'schema' }],
        outputs: [{ id: 'out-schema', name: 'drizzle_schema', type: 'sql' }],
        config: { dialect: 'postgresql', indexing: 'performance_btree' },
        status: 'idle'
      },
      {
        id: 'node-4',
        skillId: 'ui-design-system-tailwind',
        name: 'ui-design-system-tailwind',
        displayName: 'UI Design & Tailwind',
        category: 'architecture-api',
        x: 600,
        y: 260,
        inputs: [{ id: 'in-ast', name: 'clean_ast', type: 'code' }],
        outputs: [{ id: 'out-ui', name: 'tailwind_components', type: 'code' }],
        config: { color_palette: 'slate-indigo', radius: 'rounded-xl' },
        status: 'idle'
      },
      {
        id: 'node-5',
        skillId: 'playwright-e2e-synthesizer',
        name: 'playwright-e2e-synthesizer',
        displayName: 'Playwright E2E Suite',
        category: 'testing-qa',
        x: 880,
        y: 150,
        inputs: [
          { id: 'in-ui', name: 'tailwind_components', type: 'code' },
          { id: 'in-schema', name: 'drizzle_schema', type: 'sql' }
        ],
        outputs: [{ id: 'out-tests', name: 'verified_e2e_bundle', type: 'code' }],
        config: { headless: true, coverage: '100% critical paths' },
        status: 'idle'
      }
    ],
    edges: [
      { id: 'e1', fromNodeId: 'node-1', fromPortId: 'out-results', toNodeId: 'node-2', toPortId: 'in-specs' },
      { id: 'e2', fromNodeId: 'node-2', fromPortId: 'out-types', toNodeId: 'node-3', toPortId: 'in-types' },
      { id: 'e3', fromNodeId: 'node-2', fromPortId: 'out-ast', toNodeId: 'node-4', toPortId: 'in-ast' },
      { id: 'e4', fromNodeId: 'node-3', fromPortId: 'out-schema', toNodeId: 'node-5', toPortId: 'in-schema' },
      { id: 'e5', fromNodeId: 'node-4', fromPortId: 'out-ui', toNodeId: 'node-5', toPortId: 'in-ui' }
    ]
  },
  {
    id: 'rag-pipeline',
    nameEn: 'Enterprise RAG Knowledge Swarm',
    nameAr: 'سرب استرجاع وتضمين المعرفة (RAG)',
    descEn: 'Scrape, ingest complex docs, compute vector embeddings, and manage semantic memory.',
    descAr: 'استخراج وثائق الويب، واستيعاب ملفات PDF، وحساب متجهات التضمين، وإدارة الذاكرة الدلالية.',
    badge: 'Knowledge Engine',
    nodes: [
      {
        id: 'node-1',
        skillId: 'puppeteer-web-scraper',
        name: 'puppeteer-web-scraper',
        displayName: 'Puppeteer Web Ingestion',
        category: 'automation-workflow',
        x: 50,
        y: 100,
        inputs: [{ id: 'in-url', name: 'target_url', type: 'text' }],
        outputs: [{ id: 'out-dom', name: 'cleaned_html_markdown', type: 'text' }],
        config: { render_js: true, timeout_ms: 10000 },
        status: 'idle'
      },
      {
        id: 'node-2',
        skillId: 'rag-vector-embeddings',
        name: 'rag-vector-embeddings',
        displayName: 'Vector Chunking & Embeddings',
        category: 'data-analytics',
        x: 350,
        y: 100,
        inputs: [{ id: 'in-text', name: 'cleaned_html_markdown', type: 'text' }],
        outputs: [{ id: 'out-embeddings', name: 'vector_records', type: 'embeddings' }],
        config: { chunk_size: 512, overlap: 64, model: 'text-embedding-3-small' },
        status: 'idle'
      },
      {
        id: 'node-3',
        skillId: 'semantic-memory-context',
        name: 'semantic-memory-context',
        displayName: 'Semantic Memory Context',
        category: 'data-analytics',
        x: 650,
        y: 100,
        inputs: [{ id: 'in-vectors', name: 'vector_records', type: 'embeddings' }],
        outputs: [{ id: 'out-context', name: 'ranked_context_window', type: 'text' }],
        config: { top_k: 5, similarity_threshold: 0.82 },
        status: 'idle'
      }
    ],
    edges: [
      { id: 'e1', fromNodeId: 'node-1', fromPortId: 'out-dom', toNodeId: 'node-2', toPortId: 'in-text' },
      { id: 'e2', fromNodeId: 'node-2', fromPortId: 'out-embeddings', toNodeId: 'node-3', toPortId: 'in-vectors' }
    ]
  },
  {
    id: 'security-audit',
    nameEn: 'Zero-Trust Security & Audit Swarm',
    nameAr: 'سرب فحص الأمان ومعايير الثقة الصفرية',
    descEn: 'Inspect GitHub repository, neutralize jailbreak attempts, enforce OWASP, and generate changelog.',
    descAr: 'فحص مستودعات الأكواد، وتحييد محاولات الاختراق، وتطبيق معايير OWASP، وتوليد سجل التغييرات.',
    badge: 'Security & QA',
    nodes: [
      {
        id: 'node-1',
        skillId: 'github-security-auditor',
        name: 'github-security-auditor',
        displayName: 'GitHub Code Auditor',
        category: 'security-cleanroom',
        x: 50,
        y: 100,
        inputs: [{ id: 'in-repo', name: 'repo_url', type: 'text' }],
        outputs: [{ id: 'out-vulns', name: 'cve_vulnerability_report', type: 'json' }],
        config: { scan_dependencies: true, detect_secrets: true },
        status: 'idle'
      },
      {
        id: 'node-2',
        skillId: 'prompt-injection-guard',
        name: 'prompt-injection-guard',
        displayName: 'Jailbreak & Sanitizer Guard',
        category: 'security-cleanroom',
        x: 350,
        y: 100,
        inputs: [{ id: 'in-vulns', name: 'cve_vulnerability_report', type: 'json' }],
        outputs: [{ id: 'out-sanitized', name: 'sanitized_security_policy', type: 'text' }],
        config: { strict_mode: true, block_heuristic_injections: true },
        status: 'idle'
      },
      {
        id: 'node-3',
        skillId: 'automated-changelog-generator',
        name: 'automated-changelog-generator',
        displayName: 'Automated Release Audit',
        category: 'automation-workflow',
        x: 650,
        y: 100,
        inputs: [{ id: 'in-policy', name: 'sanitized_security_policy', type: 'text' }],
        outputs: [{ id: 'out-release', name: 'verified_audit_changelog', type: 'text' }],
        config: { format: 'keep-a-changelog', semver_bump: 'patch' },
        status: 'idle'
      }
    ],
    edges: [
      { id: 'e1', fromNodeId: 'node-1', fromPortId: 'out-vulns', toNodeId: 'node-2', toPortId: 'in-vulns' },
      { id: 'e2', fromNodeId: 'node-2', fromPortId: 'out-sanitized', toNodeId: 'node-3', toPortId: 'in-policy' }
    ]
  }
];

export const AgentWorkflowCanvas: React.FC<AgentWorkflowCanvasProps> = React.memo(({
  lang,
  onExportSkill
}) => {
  const isAr = lang === 'ar';

  // State: Active Workflow
  const [nodes, setNodes] = useState<AgentWorkflowNode[]>(WORKFLOW_TEMPLATES[0].nodes);
  const [edges, setEdges] = useState<AgentWorkflowEdge[]>(WORKFLOW_TEMPLATES[0].edges);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('feature-shipper');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Connecting State
  const [connectingSource, setConnectingSource] = useState<{ nodeId: string; portId: string } | null>(null);

  // Dragging Canvas State
  const [canvasOffset, setCanvasOffset] = useState<{ x: number; y: number }>({ x: 20, y: 20 });
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [panStart, setPanStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Execution Simulator State
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentExecutionStep, setCurrentExecutionStep] = useState<number>(-1);
  const [executionLogs, setExecutionLogs] = useState<Array<{ timestamp: string; message: string; type: 'info' | 'success' | 'warn' }>>([]);
  const [exportModalOpen, setExportModalOpen] = useState<boolean>(false);
  const [exportFormat, setExportFormat] = useState<'crewai' | 'langchain' | 'autogen' | 'markdown' | 'json'>('crewai');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Skill Palette Search & Category Filter
  const [paletteSearch, setPaletteSearch] = useState<string>('');
  const [paletteCategory, setPaletteCategory] = useState<string>('all');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Filter skills for side palette
  const filteredPaletteSkills = useMemo(() => {
    return OPEN_SOURCE_SKILLS.filter(s => {
      const matchCat = paletteCategory === 'all' || s.category === paletteCategory;
      const q = paletteSearch.toLowerCase().trim();
      if (!q) return matchCat;
      return matchCat && (
        s.displayName.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.description.en.toLowerCase().includes(q) ||
        s.description.ar.includes(q)
      );
    });
  }, [paletteSearch, paletteCategory]);

  // Load Template
  const handleLoadTemplate = (templateId: string) => {
    const template = WORKFLOW_TEMPLATES.find(t => t.id === templateId);
    if (template) {
      setSelectedTemplateId(templateId);
      // Reset statuses
      const resetNodes = template.nodes.map(n => ({
        ...n,
        status: 'idle' as const,
        executionOutput: undefined,
        executionTimeMs: undefined
      }));
      setNodes(resetNodes);
      setEdges(template.edges);
      setSelectedNodeId(null);
      setExecutionLogs([]);
      setCurrentExecutionStep(-1);
    }
  };

  // Add Skill as a Node on Canvas
  const handleAddSkillNode = (skill: AISkillSpec) => {
    const newNodeId = `node-${Date.now().toString().slice(-4)}`;
    
    // Convert skill parameters to inputs
    const inputs: WorkflowPort[] = skill.parameters.length > 0 
      ? skill.parameters.map(p => ({
          id: `in-${p.name}`,
          name: p.name,
          type: (p.type === 'number' || p.type === 'boolean' ? 'json' : 'text') as any,
          description: p.description
        }))
      : [{ id: 'in-payload', name: 'input_payload', type: 'text' }];

    // Standard output ports
    const outputs: WorkflowPort[] = [
      { id: 'out-result', name: `${skill.name.replace(/[^a-zA-Z0-9]/g, '_')}_output`, type: 'text' }
    ];

    const newNode: AgentWorkflowNode = {
      id: newNodeId,
      skillId: skill.id,
      name: skill.name,
      displayName: skill.displayName,
      category: skill.category,
      x: 100 + (nodes.length * 30) % 300,
      y: 100 + (nodes.length * 40) % 250,
      inputs,
      outputs,
      config: skill.parameters.reduce((acc, p) => ({ ...acc, [p.name]: p.default || '' }), {}),
      status: 'idle'
    };

    setNodes(prev => [...prev, newNode]);
    setSelectedNodeId(newNodeId);
  };

  // Node Drag Handler
  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    setSelectedNodeId(nodeId);
    
    const startX = e.clientX;
    const startY = e.clientY;
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;
    const initialNodeX = node.x;
    const initialNodeY = node.y;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = (moveEvent.clientX - startX) / zoomLevel;
      const dy = (moveEvent.clientY - startY) / zoomLevel;
      
      setNodes(prev => prev.map(n => {
        if (n.id === nodeId) {
          return {
            ...n,
            x: Math.max(10, Math.round((initialNodeX + dx) / 10) * 10),
            y: Math.max(10, Math.round((initialNodeY + dy) / 10) * 10),
          };
        }
        return n;
      }));
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  // Delete Node
  const handleDeleteNode = (nodeId: string) => {
    setNodes(prev => prev.filter(n => n.id !== nodeId));
    setEdges(prev => prev.filter(e => e.fromNodeId !== nodeId && e.toNodeId !== nodeId));
    if (selectedNodeId === nodeId) setSelectedNodeId(null);
  };

  // Start Connection
  const handlePortClick = (nodeId: string, portId: string, isOutput: boolean) => {
    if (isOutput) {
      setConnectingSource({ nodeId, portId });
    } else {
      if (connectingSource && connectingSource.nodeId !== nodeId) {
        // Create edge
        const newEdge: AgentWorkflowEdge = {
          id: `edge-${Date.now().toString().slice(-4)}`,
          fromNodeId: connectingSource.nodeId,
          fromPortId: connectingSource.portId,
          toNodeId: nodeId,
          toPortId: portId,
        };
        
        // Prevent duplicates
        setEdges(prev => {
          const exists = prev.some(e => 
            e.fromNodeId === newEdge.fromNodeId && 
            e.fromPortId === newEdge.fromPortId && 
            e.toNodeId === newEdge.toNodeId && 
            e.toPortId === newEdge.toPortId
          );
          return exists ? prev : [...prev, newEdge];
        });
        setConnectingSource(null);
      }
    }
  };

  // Delete Edge
  const handleDeleteEdge = (edgeId: string) => {
    setEdges(prev => prev.filter(e => e.id !== edgeId));
  };

  // Canvas Panning Handlers
  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0 && e.target === canvasRef.current) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - canvasOffset.x, y: e.clientY - canvasOffset.y });
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setCanvasOffset({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      });
    }
  };

  const handleCanvasMouseUp = () => {
    setIsPanning(false);
  };

  // Simulated Execution Runner
  const handleRunPipeline = async () => {
    if (nodes.length === 0 || isRunning) return;
    setIsRunning(true);
    setCurrentExecutionStep(0);
    setExecutionLogs([
      { timestamp: new Date().toLocaleTimeString(), message: '🚀 Initializing Agent DAG Pipeline Swarm...', type: 'info' }
    ]);

    // Reset nodes to idle
    setNodes(prev => prev.map(n => ({ ...n, status: 'idle', executionOutput: undefined, executionTimeMs: undefined })));

    // Topological sorting of nodes
    const nodeMap = new Map<string, AgentWorkflowNode>(nodes.map(n => [n.id, n]));
    const inDegree = new Map<string, number>(nodes.map(n => [n.id, 0]));
    const adj = new Map<string, string[]>();

    nodes.forEach(n => adj.set(n.id, []));
    edges.forEach(e => {
      inDegree.set(e.toNodeId, (inDegree.get(e.toNodeId) || 0) + 1);
      adj.get(e.fromNodeId)?.push(e.toNodeId);
    });

    const queue: string[] = [];
    inDegree.forEach((deg, id) => {
      if (deg === 0) queue.push(id);
    });

    const executionOrder: string[] = [];
    while (queue.length > 0) {
      const u = queue.shift()!;
      executionOrder.push(u);
      adj.get(u)?.forEach(v => {
        inDegree.set(v, (inDegree.get(v) || 0) - 1);
        if (inDegree.get(v) === 0) queue.push(v);
      });
    }

    // Add any remaining unconnected nodes
    nodes.forEach(n => {
      if (!executionOrder.includes(n.id)) executionOrder.push(n.id);
    });

    // Execute sequentially
    for (let i = 0; i < executionOrder.length; i++) {
      const nodeId = executionOrder[i];
      const targetNode = nodeMap.get(nodeId);
      if (!targetNode) continue;

      setCurrentExecutionStep(i);
      
      // Set to running
      setNodes(prev => prev.map(n => n.id === nodeId ? { ...n, status: 'running' } : n));
      setExecutionLogs(prev => [
        ...prev,
        { 
          timestamp: new Date().toLocaleTimeString(), 
          message: `⚙️ [Node ${i + 1}/${executionOrder.length}] Invoking skill '${targetNode.displayName}'...`, 
          type: 'info' 
        }
      ]);

      const simulatedTime = Math.floor(Math.random() * 400) + 350;
      await new Promise(res => setTimeout(res, simulatedTime));

      const mockPayload = `// [Synthesized Output from ${targetNode.name}]\n` +
        `{\n  "status": "success",\n  "node": "${targetNode.id}",\n  "skill": "${targetNode.name}",\n  "processedTokens": ${Math.floor(Math.random() * 200) + 80},\n  "timestamp": "${new Date().toISOString()}"\n}`;

      // Set to completed
      setNodes(prev => prev.map(n => n.id === nodeId ? { 
        ...n, 
        status: 'completed', 
        executionOutput: mockPayload,
        executionTimeMs: simulatedTime 
      } : n));

      setExecutionLogs(prev => [
        ...prev,
        { 
          timestamp: new Date().toLocaleTimeString(), 
          message: `✅ [Node ${i + 1}] Finished '${targetNode.displayName}' in ${simulatedTime}ms`, 
          type: 'success' 
        }
      ]);
    }

    setIsRunning(false);
    setCurrentExecutionStep(-1);
    setExecutionLogs(prev => [
      ...prev,
      { 
        timestamp: new Date().toLocaleTimeString(), 
        message: '🎉 Agent DAG Workflow completed with 100% contract compliance.', 
        type: 'success' 
      }
    ]);
  };

  // Generate Framework Code for Export
  const exportedCode = useMemo(() => {
    const dagTitle = WORKFLOW_TEMPLATES.find(t => t.id === selectedTemplateId)?.nameEn || 'Custom Agent Swarm';
    
    if (exportFormat === 'crewai') {
      const agentsCode = nodes.map((n, i) => {
        return `agent_${i + 1} = Agent(\n    role="${n.displayName}",\n    goal="Execute verified task using ${n.name}",\n    backstory="Autonomous specialist engineered with ${n.category} protocol.",\n    tools=[${n.name.replace(/[^a-zA-Z0-9]/g, '_')}_tool],\n    verbose=True\n)`;
      }).join('\n\n');

      const tasksCode = nodes.map((n, i) => {
        return `task_${i + 1} = Task(\n    description="Process contract payload using ${n.name} and route outputs.",\n    expected_output="Type-safe verified architectural artifact",\n    agent=agent_${i + 1}\n)`;
      }).join('\n\n');

      return `# Auto-generated by PROMTAI Visual Agent DAG Canvas\n# Target: CrewAI Framework (Multi-Agent Swarm)\n\nfrom crewai import Agent, Task, Crew, Process\n\n${agentsCode}\n\n${tasksCode}\n\n# Assemble Directed Acyclic Swarm Crew\ncrew = Crew(\n    agents=[${nodes.map((_, i) => `agent_${i + 1}`).join(', ')}],\n    tasks=[${nodes.map((_, i) => `task_${i + 1}`).join(', ')}],\n    process=Process.sequential,\n    verbose=2\n)\n\nif __name__ == "__main__":\n    result = crew.kickoff()\n    print(result)`;
    }

    if (exportFormat === 'langchain') {
      const chainCalls = nodes.map((n, i) => `skill_${i + 1} = RunnableLambda(lambda x: execute_${n.name.replace(/[^a-zA-Z0-9]/g, '_')}(x))`).join('\n');
      const pipeline = nodes.map((_, i) => `skill_${i + 1}`).join(' | ');

      return `# Auto-generated by PROMTAI Visual Agent DAG Canvas\n# Target: LangChain Expression Language (LCEL)\n\nfrom langchain_core.runnables import RunnableLambda, RunnableSequence\n\n${chainCalls}\n\n# Sequential LCEL Pipeline\nagent_pipeline = ${pipeline}\n\n# Execution Entrypoint\nif __name__ == "__main__":\n    initial_input = {"query": "Reverse engineer SaaS architecture"}\n    final_output = agent_pipeline.invoke(initial_input)\n    print(final_output)`;
    }

    if (exportFormat === 'autogen') {
      return `# Auto-generated by PROMTAI Visual Agent DAG Canvas\n# Target: Microsoft AutoGen Swarm\n\nimport autogen\n\nconfig_list = [{"model": "gemini-2.5-flash", "api_key": "YOUR_API_KEY"}]\n\nuser_proxy = autogen.UserProxyAgent(\n    name="Admin",\n    system_message="Human in the loop orchestrator",\n    code_execution_config={"work_dir": "workspace", "use_docker": False}\n)\n\n${nodes.map((n) => `agent_${n.id.replace(/[^a-zA-Z0-9]/g, '_')} = autogen.AssistantAgent(\n    name="${n.name.replace(/[^a-zA-Z0-9]/g, '_')}",\n    system_message="Specialized skill: ${n.displayName} (${n.category})",\n    llm_config={"config_list": config_list}\n)`).join('\n\n')}\n\ngroupchat = autogen.GroupChat(\n    agents=[user_proxy, ${nodes.map(n => `agent_${n.id.replace(/[^a-zA-Z0-9]/g, '_')}`).join(', ')}],\n    messages=[],\n    max_round=12\n)\n\nmanager = autogen.GroupChatManager(groupchat=groupchat, llm_config={"config_list": config_list})`;
    }

    if (exportFormat === 'markdown') {
      return `# 🤖 PROMTAI AI AGENT DAG WORKFLOW: ${dagTitle}\n\n` +
        `## 🏛️ Pipeline Topology Overview\n` +
        `- **Total Agent Nodes**: ${nodes.length}\n` +
        `- **Directed Edge Connections**: ${edges.length}\n` +
        `- **Target Architecture**: Directed Acyclic Graph (DAG)\n\n` +
        `## ⚡ Node Execution Sequence\n` +
        nodes.map((n, i) => `### ${i + 1}. ${n.displayName} (\`${n.name}\`)\n- **Category**: ${n.category}\n- **Inputs**: ${n.inputs.map(inp => `\`${inp.name}\``).join(', ')}\n- **Outputs**: ${n.outputs.map(out => `\`${out.name}\``).join(', ')}\n`).join('\n') +
        `\n## 🔗 Edge Route Mappings\n` +
        edges.map(e => `- \`${e.fromNodeId}:${e.fromPortId}\` ➔ \`${e.toNodeId}:${e.toPortId}\``).join('\n');
    }

    return JSON.stringify({ title: dagTitle, nodes, edges }, null, 2);
  }, [exportFormat, nodes, edges, selectedTemplateId]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(exportedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadCode = () => {
    const ext = exportFormat === 'json' ? 'json' : exportFormat === 'markdown' ? 'md' : 'py';
    const blob = new Blob([exportedCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agent-dag-swarm.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full sm:w-11/12 md:w-full space-y-3 sm:space-y-4">
      {/* 1. Header & Controls Bar */}
      <div className="w-full p-2.5 sm:p-3 bg-slate-900 border-2 border-slate-800 rounded-2xl text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div className="flex items-center space-x-2 rtl:space-x-reverse min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center shrink-0">
            <Workflow className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
              <h2 className="text-xs sm:text-sm font-black tracking-tight text-white truncate">
                {isAr ? 'مصمم مسارات الوكلاء (Agent DAG)' : 'Agent DAG Workflow'}
              </h2>
              <span className="px-1 py-0.2 text-[8px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded">
                SWARM
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-400 truncate max-w-md hidden sm:block">
              {isAr
                ? 'اربط مخرجات ومدخلات المهارات لبناء خط معالجة وكلاء مستقل ومحاكاته.'
                : 'Connect skill nodes into directed pipelines with instant test simulation.'}
            </p>
          </div>
        </div>

        {/* Action Buttons with Short Labels */}
        <div className="flex items-center space-x-1 rtl:space-x-reverse flex-wrap gap-y-1 justify-end">
          {/* Template Selector */}
          <select
            value={selectedTemplateId}
            onChange={(e) => handleLoadTemplate(e.target.value)}
            className="px-2 py-1 bg-slate-800 text-slate-200 border border-slate-700 rounded-lg text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 max-w-[130px] sm:max-w-[160px] truncate"
          >
            {WORKFLOW_TEMPLATES.map(tmpl => (
              <option key={tmpl.id} value={tmpl.id}>
                {isAr ? tmpl.nameAr : tmpl.nameEn}
              </option>
            ))}
          </select>

          {/* Toggle Sidebar Palette */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`px-2 py-1 rounded-lg text-xs font-bold border transition flex items-center space-x-1 rtl:space-x-reverse ${
              sidebarOpen 
                ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/40' 
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
            title="Toggle Skill Palette"
          >
            <Plus className="w-3 h-3" />
            <span>{isAr ? 'المكتبة' : 'Library'}</span>
          </button>

          {/* Run Simulator Button */}
          <button
            onClick={handleRunPipeline}
            disabled={isRunning || nodes.length === 0}
            className={`px-2.5 py-1 rounded-lg text-xs font-black transition flex items-center space-x-1 rtl:space-x-reverse shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${
              isRunning 
                ? 'bg-amber-600 text-white cursor-wait' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400/40'
            }`}
          >
            {isRunning ? (
              <RefreshCw className="w-3 h-3 animate-spin" />
            ) : (
              <Play className="w-3 h-3 fill-current" />
            )}
            <span>{isRunning ? (isAr ? 'تشغيل...' : 'Running...') : (isAr ? 'تشغيل' : 'Run')}</span>
          </button>

          {/* Export Code Modal */}
          <button
            onClick={() => setExportModalOpen(true)}
            className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-bold transition flex items-center space-x-1 rtl:space-x-reverse"
          >
            <Download className="w-3 h-3" />
            <span>{isAr ? 'تصدير' : 'Export'}</span>
          </button>
        </div>
      </div>

      {/* 2. Main Canvas Grid with Collapsible Sidebar */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3 min-h-[50vh] sm:min-h-[60vh] h-[60vh] max-h-[750px] relative">
        {/* Left Side Palette: Open-Source Skills Library */}
        {sidebarOpen && (
          <div className="w-full lg:col-span-3 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl p-2.5 sm:p-3 flex flex-col shadow-sm h-full overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  {isAr ? 'المهارات الجاهزة (20)' : '20 Available Skills'}
                </span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                {filteredPaletteSkills.length} items
              </span>
            </div>

            {/* Search Input */}
            <div className="relative mb-2">
              <Search className="w-3 h-3 text-slate-400 absolute left-2.5 rtl:left-auto rtl:right-2.5 top-2.5" />
              <input
                type="text"
                placeholder={isAr ? 'ابحث في المهارات...' : 'Search skills...'}
                value={paletteSearch}
                onChange={(e) => setPaletteSearch(e.target.value)}
                className="w-full pl-7 pr-3 rtl:pl-3 rtl:pr-7 py-1 text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center space-x-1 rtl:space-x-reverse overflow-x-auto pb-1 mb-2 scrollbar-none text-[10px]">
              <button
                onClick={() => setPaletteCategory('all')}
                className={`px-2 py-0.5 rounded-md font-bold whitespace-nowrap ${
                  paletteCategory === 'all' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {isAr ? 'الكل' : 'All'}
              </button>
              <button
                onClick={() => setPaletteCategory('search-web')}
                className={`px-2 py-0.5 rounded-md font-bold whitespace-nowrap ${
                  paletteCategory === 'search-web' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                Web
              </button>
              <button
                onClick={() => setPaletteCategory('security-cleanroom')}
                className={`px-2 py-0.5 rounded-md font-bold whitespace-nowrap ${
                  paletteCategory === 'security-cleanroom' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                Security
              </button>
              <button
                onClick={() => setPaletteCategory('database-sql')}
                className={`px-2 py-0.5 rounded-md font-bold whitespace-nowrap ${
                  paletteCategory === 'database-sql' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                SQL
              </button>
            </div>

            {/* Skills Scroll List */}
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {filteredPaletteSkills.map(skill => (
                <div
                  key={skill.id}
                  onClick={() => handleAddSkillNode(skill)}
                  className="p-2 bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200 dark:border-slate-700/80 rounded-xl cursor-pointer transition group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                      {skill.displayName}
                    </span>
                    <Plus className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition shrink-0" />
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {isAr ? skill.description.ar : skill.description.en}
                  </p>
                  <div className="flex items-center space-x-1 rtl:space-x-reverse mt-1">
                    <span className="text-[9px] px-1 py-0.2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded font-mono">
                      {skill.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Center / Right Canvas Area */}
        <div className={`${sidebarOpen ? 'w-full lg:col-span-9' : 'w-full lg:col-span-12'} bg-slate-950 border-2 border-slate-800 rounded-2xl relative overflow-hidden shadow-inner flex flex-col h-full`}>
          {/* Canvas Mini Top Bar & Zoom Controls */}
          <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-20 flex items-center space-x-1.5 rtl:space-x-reverse bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded-xl border border-slate-700 shadow-md">
            <button
              onClick={() => setZoomLevel(prev => Math.max(0.6, prev - 0.1))}
              className="px-2 py-0.5 text-xs text-slate-300 hover:text-white font-mono"
              title="Zoom Out"
            >
              -
            </button>
            <span className="text-[10px] font-mono text-slate-400 font-bold px-1">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel(prev => Math.min(1.4, prev + 0.1))}
              className="px-2 py-0.5 text-xs text-slate-300 hover:text-white font-mono"
              title="Zoom In"
            >
              +
            </button>
            <button
              onClick={() => { setZoomLevel(1); setCanvasOffset({ x: 20, y: 20 }); }}
              className="px-2 py-0.5 text-[10px] text-slate-400 hover:text-white font-mono border-l border-slate-700 pl-2"
              title="Reset View"
            >
              Reset
            </button>
          </div>

          {/* Interactive SVG / HTML Canvas Surface */}
          <div
            ref={canvasRef}
            onMouseDown={handleCanvasMouseDown}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            className="w-full h-full flex-1 relative overflow-hidden cursor-crosshair select-none"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              backgroundColor: '#090d16'
            }}
          >
            {/* SVG Connecting Edges Layer */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              style={{
                transform: `translate(${canvasOffset.x}px, ${canvasOffset.y}px) scale(${zoomLevel})`,
                transformOrigin: '0 0'
              }}
            >
              <defs>
                <marker
                  id="dag-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" />
                </marker>
                <marker
                  id="dag-arrow-active"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                </marker>
              </defs>

              {/* Render Directed Bezier Curves */}
              {edges.map(edge => {
                const fromNode = nodes.find(n => n.id === edge.fromNodeId);
                const toNode = nodes.find(n => n.id === edge.toNodeId);
                if (!fromNode || !toNode) return null;

                const startX = fromNode.x + 220; // right edge of card
                const startY = fromNode.y + 50;
                const endX = toNode.x; // left edge of card
                const endY = toNode.y + 50;

                const dx = Math.abs(endX - startX) * 0.5;
                const pathData = `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;
                const isActive = fromNode.status === 'completed' || toNode.status === 'running';

                return (
                  <g key={edge.id} className="pointer-events-auto group">
                    {/* Hover hit area */}
                    <path
                      d={pathData}
                      fill="none"
                      stroke="transparent"
                      strokeWidth="16"
                      onClick={() => handleDeleteEdge(edge.id)}
                      className="cursor-pointer"
                    />
                    {/* Visible line */}
                    <path
                      d={pathData}
                      fill="none"
                      stroke={isActive ? '#10b981' : '#6366f1'}
                      strokeWidth={isActive ? '3' : '2'}
                      strokeDasharray={isActive ? 'none' : '4 3'}
                      markerEnd={isActive ? 'url(#dag-arrow-active)' : 'url(#dag-arrow)'}
                      className="transition-colors"
                    />
                  </g>
                );
              })}

              {/* Active Drag Connection preview */}
              {connectingSource && (
                <text x="30" y="30" fill="#94a3b8" fontSize="12" fontFamily="monospace">
                  🔗 Click any input port on another node to connect...
                </text>
              )}
            </svg>

            {/* HTML Drag-and-Drop Nodes Layer */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                transform: `translate(${canvasOffset.x}px, ${canvasOffset.y}px) scale(${zoomLevel})`,
                transformOrigin: '0 0'
              }}
            >
              {nodes.map(node => {
                const isSelected = selectedNodeId === node.id;
                const isRunningNode = node.status === 'running';
                const isDone = node.status === 'completed';

                return (
                  <div
                    key={node.id}
                    onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                    style={{
                      left: `${node.x}px`,
                      top: `${node.y}px`,
                      width: '220px'
                    }}
                    className={`absolute pointer-events-auto rounded-xl p-3 transition-shadow select-none cursor-move ${
                      isSelected 
                        ? 'ring-2 ring-indigo-500 shadow-2xl z-10' 
                        : 'shadow-lg z-0'
                    } ${
                      isRunningNode
                        ? 'bg-slate-900 border-2 border-amber-500/80 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                        : isDone
                        ? 'bg-slate-900 border-2 border-emerald-500/80 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                        : 'bg-slate-900/95 border border-slate-700/80'
                    }`}
                  >
                    {/* Node Header */}
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2">
                      <div className="flex items-center space-x-1.5 rtl:space-x-reverse min-w-0">
                        <div className={`w-2 h-2 rounded-full ${
                          isRunningNode ? 'bg-amber-400 animate-ping' : isDone ? 'bg-emerald-400' : 'bg-indigo-400'
                        }`} />
                        <span className="text-xs font-bold text-white truncate" title={node.displayName}>
                          {node.displayName}
                        </span>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDeleteNode(node.id); }}
                        className="text-slate-500 hover:text-red-400 transition p-0.5"
                        title="Delete Node"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Node Subtitle / Category */}
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2 font-mono">
                      <span className="bg-slate-800 px-1.5 py-0.2 rounded text-slate-300">
                        {node.category}
                      </span>
                      {node.executionTimeMs && (
                        <span className="text-emerald-400 font-bold">
                          {node.executionTimeMs}ms
                        </span>
                      )}
                    </div>

                    {/* Ports: Inputs (Left) and Outputs (Right) */}
                    <div className="space-y-1 text-[10px] font-mono">
                      {/* Input Ports */}
                      <div className="space-y-1">
                        {node.inputs.map(inp => (
                          <div 
                            key={inp.id}
                            onClick={(e) => { e.stopPropagation(); handlePortClick(node.id, inp.id, false); }}
                            className="flex items-center space-x-1 rtl:space-x-reverse cursor-pointer group hover:text-indigo-300 text-slate-300"
                            title={`Input Port: ${inp.name} (${inp.type})`}
                          >
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-700 border border-indigo-400 group-hover:bg-indigo-400 -ml-4 rtl:-ml-0 rtl:-mr-4 shrink-0 transition" />
                            <span className="truncate">in: {inp.name}</span>
                          </div>
                        ))}
                      </div>

                      {/* Output Ports */}
                      <div className="space-y-1 pt-1">
                        {node.outputs.map(out => (
                          <div 
                            key={out.id}
                            onClick={(e) => { e.stopPropagation(); handlePortClick(node.id, out.id, true); }}
                            className="flex items-center justify-end space-x-1 rtl:space-x-reverse cursor-pointer group hover:text-indigo-300 text-slate-300 text-end"
                            title={`Output Port: ${out.name} (${out.type})`}
                          >
                            <span className="truncate">out: {out.name}</span>
                            <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 border border-white group-hover:scale-125 -mr-4 rtl:-mr-0 rtl:-ml-4 shrink-0 transition" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Execution Console Logs */}
          {executionLogs.length > 0 && (
            <div className="p-2.5 bg-slate-900 border-t border-slate-800 text-[11px] font-mono text-slate-300 flex items-center justify-between">
              <div className="flex items-center space-x-2 rtl:space-x-reverse truncate">
                <Terminal className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span className="text-slate-400">Log:</span>
                <span className="text-emerald-400 font-semibold truncate">
                  {executionLogs[executionLogs.length - 1].message}
                </span>
              </div>
              <span className="text-[10px] text-slate-500 shrink-0">
                {executionLogs.length} events
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 3. Export Code Modal */}
      <AnimatePresence>
        {exportModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border-2 border-slate-800 rounded-2xl w-full max-w-2xl sm:max-w-3xl overflow-hidden shadow-2xl text-white"
            >
              {/* Modal Header */}
              <div className="p-3 sm:p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Download className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-xs sm:text-sm font-black text-white">
                    {isAr ? 'تصدير كود تدفق الوكلاء (Agent DAG)' : 'Export Agent DAG Swarm'}
                  </h3>
                </div>
                <button
                  onClick={() => setExportModalOpen(false)}
                  className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1 rounded-lg"
                >
                  ✕
                </button>
              </div>

              {/* Framework Selector Tabs */}
              <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-1.5 rtl:space-x-reverse flex-wrap gap-y-1.5">
                  <button
                    onClick={() => setExportFormat('crewai')}
                    className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold transition ${
                      exportFormat === 'crewai' 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    CrewAI
                  </button>
                  <button
                    onClick={() => setExportFormat('langchain')}
                    className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold transition ${
                      exportFormat === 'langchain' 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    LangChain
                  </button>
                  <button
                    onClick={() => setExportFormat('autogen')}
                    className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold transition ${
                      exportFormat === 'autogen' 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    AutoGen
                  </button>
                  <button
                    onClick={() => setExportFormat('markdown')}
                    className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold transition ${
                      exportFormat === 'markdown' 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    SKILL.md
                  </button>
                  <button
                    onClick={() => setExportFormat('json')}
                    className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold transition ${
                      exportFormat === 'json' 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    JSON
                  </button>
                </div>

                {/* Code Preview Block */}
                <div className="relative">
                  <pre className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-indigo-300 max-h-64 sm:max-h-72 overflow-y-auto leading-relaxed">
                    {exportedCode}
                  </pre>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end space-x-2 rtl:space-x-reverse pt-1">
                  <button
                    onClick={handleCopyCode}
                    className="px-3 py-1.5 sm:px-4 sm:py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center space-x-1.5 rtl:space-x-reverse"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? 'نسخ' : 'Copy')}</span>
                  </button>
                  <button
                    onClick={handleDownloadCode}
                    className="px-3 py-1.5 sm:px-4 sm:py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold text-xs border border-slate-700 transition flex items-center space-x-1 rtl:space-x-reverse"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تنزيل' : 'Download'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
});

AgentWorkflowCanvas.displayName = 'AgentWorkflowCanvas';
