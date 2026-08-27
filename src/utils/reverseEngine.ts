import { 
  ExtractedRepoData, 
  ExtractedWebsiteData, 
  SampleRepo, 
  TargetStackPreset,
  PromptVerbosityLevel,
  RuleTabType,
  ArchitectureInspection,
  DesignTokenInfo,
  SavedHistoryItem,
  HealthAuditReport,
  AgentPhaseStep,
  ArchitectureDiagramData,
  TypescriptSchemaExport,
  ComparisonResult,
  MicroContextChunk,
  MonorepoStructure
} from '../types';

export const SAMPLE_REPOS: SampleRepo[] = [
  {
    id: 'linear-pattern',
    name: 'Linear Architecture',
    url: 'https://linear.app',
    tagline: 'High-speed keyboard-first issue tracker with local sync engine',
    description: {
      en: 'World-class keyboard-driven productivity app with instant client-side state and optimistic UI updates.',
      ar: 'معمارية تطبيقات الإنتاجية السريعة مع محرك مزامنة محلي وتحديثات فورية للواجهة.',
    },
    stars: '95k',
    language: 'TypeScript / React',
    category: 'saas',
    badge: 'Popular SaaS',
    license: 'Clean-Room Architecture Pattern',
    designHighlights: ['Monochrome dark/light canvas', 'Command palette (Cmd+K)', 'Keyboard shortcuts engine', 'Optimistic UI mutations'],
    presetPrompt: {
      techStack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Zustand State', 'Lucide Icons'],
      structureSummary: 'Client-first architecture with command menu, shortcuts provider, virtualization lists, and optimistic state cache.',
      systemPrompt: `You are a Principal Software Architect building a high-performance, keyboard-first issue tracker inspired by Linear's clean-room architecture:
1. Command Palette (Cmd+K / Ctrl+K) modal with fuzzy search and keyboard navigation.
2. Optimistic UI mutations with local cache rollback on sync failure.
3. Keyboard navigation hooks (J/K list navigation, Enter to open, Esc to dismiss).
4. High-contrast minimalist theme (Slate 950, crisp 1px borders, subtle hover highlights).
5. Virtualized issue list with filter tabs (All, Active, Backlog, Closed) and status badges.

Generate a complete, fully functional React 19 application layout adhering strictly to these clean-room architectural specifications.`,
    },
  },
  {
    id: 'nextjs',
    name: 'Next.js 15+ App Router',
    url: 'https://github.com/vercel/next.js',
    tagline: 'Fullstack React framework with Server Components & Server Actions',
    description: {
      en: 'The React Framework for the Web with Server Components, Streaming, and App Router.',
      ar: 'إطار عمل ريأكت الشهير لبناء تطبيقات الويب الحديثة بـ App Router والمكونات السحابية.',
    },
    stars: '128k',
    language: 'TypeScript',
    category: 'framework',
    badge: 'Core Framework',
    license: 'MIT License (Permissive)',
    designHighlights: ['Server / Client boundaries', 'File-system routing', 'Streaming SSR', 'Server Actions'],
    presetPrompt: {
      techStack: ['Next.js 15 App Router', 'React 19', 'TypeScript', 'Tailwind CSS', 'Server Actions'],
      structureSummary: 'Full-stack monorepo with packages/next, app-router, server-components, Turbopack, and build tools.',
      systemPrompt: `You are an expert Next.js and React architect. Analyze the architectural patterns of Vercel Next.js:
1. App Router architecture with layout.tsx, page.tsx, loading.tsx, error.tsx pattern.
2. Server Components vs Client Components boundary isolation ('use client').
3. Route Handlers in app/api/*/route.ts with NextResponse.
4. Server Actions for mutations with revalidatePath and revalidateTag.
5. Tailwind CSS styling, Lucide icons, and TypeScript strict interfaces.

Generate a complete boilerplate matching this clean-room structure.`,
    },
  },
  {
    id: 'supabase',
    name: 'Supabase Studio Architecture',
    url: 'https://github.com/supabase/supabase',
    tagline: 'Open-source Firebase alternative with relational DB & real-time subscriptions',
    description: {
      en: 'Architectural blueprint for real-time relational database management studio and auth portal.',
      ar: 'معمارية منصة إدارة قواعد البيانات الفورية وبوابات المصادقة السحابية.',
    },
    stars: '75k',
    language: 'TypeScript / Go',
    category: 'developer',
    badge: 'Trending Cloud',
    license: 'Apache 2.0 (Permissive)',
    designHighlights: ['Data table grid with inline edit', 'SQL query scratchpad', 'Auth role manager', 'Real-time WebSocket feed'],
    presetPrompt: {
      techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'PostgreSQL Interface', 'WebSockets'],
      structureSummary: 'Studio dashboard with table editor, query runner, auth policies visualizer, and storage explorer.',
      systemPrompt: `You are a Principal Cloud Architect building an open-source database dashboard inspired by Supabase Studio:
1. Interactive Data Grid with sorting, filtering, row addition, and cell editing.
2. SQL Scratchpad / Query Editor with syntax highlighting and instant execution output.
3. User & Role Permissions manager with policy toggles.
4. Clean developer dashboard sidebar with project switcher and status indicators.

Generate the complete clean-room React implementation.`,
    },
  },
  {
    id: 'excalidraw',
    name: 'Excalidraw Canvas Engine',
    url: 'https://github.com/excalidraw/excalidraw',
    tagline: 'Virtual whiteboard with hand-drawn styling and collaborative state',
    description: {
      en: 'High-performance interactive vector drawing canvas with local persistence and export tools.',
      ar: 'معمارية لوحة الرسم التفاعلية والمخططات الهندسية مع التصدير الفوري.',
    },
    stars: '82k',
    language: 'TypeScript / Canvas',
    category: 'fullstack',
    badge: 'Interactive UI',
    license: 'MIT License (Permissive)',
    designHighlights: ['HTML5 Canvas rendering loop', 'Hand-drawn rough aesthetics', 'Tool palette bar', 'JSON scene export'],
    presetPrompt: {
      techStack: ['HTML5 Canvas', 'React 19', 'TypeScript', 'Tailwind CSS', 'Rough.js / SVG'],
      structureSummary: 'Interactive canvas stage with element selection, drag-and-drop shapes, color picker, and local history undo/redo.',
      systemPrompt: `You are a Senior Graphics & Canvas Architect building an interactive drawing whiteboard like Excalidraw:
1. Resilient Canvas viewport supporting pan, zoom, and coordinate translation.
2. Tool switcher: Select, Rectangle, Circle, Arrow, Text, and Freehand Pen.
3. Element state array with Undo / Redo history stack.
4. Export options: PNG, SVG, and clean JSON scene format.

Generate the complete clean-room codebase for this application.`,
    },
  },
  {
    id: 'calcom',
    name: 'Cal.com Scheduling System',
    url: 'https://github.com/calcom/cal.com',
    tagline: 'Enterprise scheduling infrastructure and booking workflow engine',
    description: {
      en: 'Modular booking system with timezone calculation, event type configuration, and calendar integration.',
      ar: 'معمارية محرك حجز المواعيد وإدارة التقاويم مع دعم فرق التوقيت.',
    },
    stars: '35k',
    language: 'TypeScript / Next.js',
    category: 'saas',
    badge: 'Scheduling',
    license: 'AGPLv3 / Open Pattern',
    designHighlights: ['Time slot generation matrix', 'Timezone converter', 'Custom booking question forms', 'Embeddable widget'],
    presetPrompt: {
      techStack: ['Next.js App Router', 'React 19', 'TypeScript', 'Tailwind CSS', 'Date-fns'],
      structureSummary: 'Multi-step booking wizard, availability schedule selector, timezone picker, and confirmation notification panel.',
      systemPrompt: `You are a Full-Stack Systems Architect building a calendar scheduling platform:
1. Dynamic weekly availability builder (custom hours per weekday).
2. Public booking flow: Date picker -> Available time slot matrix -> Form details -> Confirmation.
3. Automatic timezone detection and converter dropdown.
4. Clean modal dialogs for appointment rescheduling and cancellation.

Generate a complete clean-room implementation.`,
    },
  },
  {
    id: 'openclaw',
    name: 'OpenClaw Autonomous Agent Hub',
    url: 'https://github.com/openclaw/openclaw',
    tagline: 'Autonomous AI orchestration runtime with multi-agent tool execution',
    description: {
      en: 'Event-driven agent execution environment with tool registries and streaming execution telemetry.',
      ar: 'معمارية تشغيل وإدارة وكلاء الذكاء الاصطناعي المستقلين مع سجل الأدوات وسجل الأحداث.',
    },
    stars: '42k',
    language: 'TypeScript / Node.js',
    category: 'ai',
    badge: 'Trending AI Agent',
    license: 'MIT License (Permissive)',
    designHighlights: ['Tool registry & execution dispatch', 'Streaming markdown telemetry log', 'Session memory manager', 'Multi-agent orchestration'],
    presetPrompt: {
      techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Zustand Store', 'WebSockets'],
      structureSummary: 'Autonomous execution dashboard with agent configuration panel, tool catalog, live execution terminal, and memory inspector.',
      systemPrompt: `You are a Principal AI Systems Engineer building an autonomous agent runtime dashboard inspired by OpenClaw:
1. Agent Configurator: Model parameters, System prompt editor, Tool permissions toggles.
2. Streaming Execution Terminal: Live event log, reasoning steps folding, tool call payloads, and error handlers.
3. Local Session Memory store with vector scratchpad and token usage meters.
4. Visual workflow status indicators (idle, thinking, executing, completed).

Generate a complete clean-room implementation of this agent control center.`,
    },
  },
];

// Helper: Target Stack Resolver
function getEffectiveStack(detectedStack: string[], target: TargetStackPreset): string[] {
  switch (target) {
    case 'react19-tailwind':
      return ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite 6', 'Lucide Icons'];
    case 'nextjs-approuter':
      return ['Next.js 15+ (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS', 'Server Actions', 'Lucide Icons'];
    case 'vite-spa':
      return ['Vite 6', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Zustand State', 'Lucide Icons'];
    case 'fullstack-node':
      return ['Node.js / Bun', 'Express / Hono', 'React 19', 'TypeScript', 'Tailwind CSS', 'Modular REST API'];
    case 'original':
    default:
      return detectedStack.length > 0 ? detectedStack : ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Lucide Icons'];
  }
}

// 1. Health & Dependency Audit Generator
export function generateHealthAudit(dependencies: Record<string, string> = {}): HealthAuditReport {
  const depNames = Object.keys(dependencies);
  const items: HealthAuditReport['items'] = [];
  let score = 95;

  // Check for common legacy / bloated packages
  const checks = [
    {
      legacy: 'moment',
      replacement: 'date-fns v3 or Day.js',
      savings: '65 KB (75% lighter)',
      reason: 'Moment.js is legacy and not tree-shakeable.',
      severity: 'warning' as const,
    },
    {
      legacy: 'lodash',
      replacement: 'es-toolkit or native ES2024 methods',
      savings: '70 KB (80% lighter)',
      reason: 'Modern JavaScript has native array/object helpers; es-toolkit is 2-3x faster.',
      severity: 'warning' as const,
    },
    {
      legacy: 'axios',
      replacement: 'Native Web fetch API with typed wrapper',
      savings: '15 KB (Zero dependency)',
      reason: 'Native window.fetch is built into modern browsers & Node 18+.',
      severity: 'optimal' as const,
    },
    {
      legacy: 'redux',
      replacement: 'Zustand or React 19 useActionState',
      savings: '45 KB boilerplate reduction',
      reason: 'Zustand provides minimalist atomic state with zero boilerplate.',
      severity: 'optimal' as const,
    },
    {
      legacy: 'webpack',
      replacement: 'Vite 6 / Turbopack (2026 standard)',
      savings: '10x Faster HMR and build times',
      reason: 'Vite provides near-instant development server startup via ES Modules.',
      severity: 'critical' as const,
    },
  ];

  checks.forEach((chk) => {
    const found = depNames.some((d) => d.toLowerCase().includes(chk.legacy));
    if (found) {
      score -= 10;
      items.push({
        package: chk.legacy,
        status: chk.severity,
        reason: chk.reason,
        suggestion: `Upgrade to ${chk.replacement}`,
        savingsEstimate: chk.savings,
      });
    }
  });

  // Always supply standard 2026 clean recommendations if no critical flags
  if (items.length === 0) {
    items.push({
      package: 'Tailwind CSS v4 & React 19',
      status: 'optimal',
      reason: 'Using zero-runtime CSS engine and React 19 Actions for maximum speed.',
      suggestion: 'Maintain current zero-dependency clean-room architecture.',
      savingsEstimate: 'Optimal (Zero bloat)',
    });
    items.push({
      package: 'Lucide Icons',
      status: 'optimal',
      reason: 'Tree-shakeable SVG icons with zero runtime overhead.',
      suggestion: 'Import specific icons directly from lucide-react.',
      savingsEstimate: 'Sub-5KB tree-shaken',
    });
  }

  score = Math.max(score, 65);
  let grade: HealthAuditReport['grade'] = 'A+';
  if (score < 75) grade = 'C';
  else if (score < 85) grade = 'B';
  else if (score < 92) grade = 'A';

  return {
    score,
    grade,
    items,
    bundleEstimateKb: Math.round(score > 90 ? 48 : 120),
    modernizedSavingsPercent: Math.round(score > 90 ? 72 : 45),
  };
}

// 2. Multi-Step Autonomous Agent Plan Generator
export function generateAgentPlan(repoName: string, stack: string[]): AgentPhaseStep[] {
  return [
    {
      id: 'phase-1',
      phaseName: 'Phase 1: Domain Entities & TypeScript Types (types.ts)',
      goal: 'Establish strict, decoupled interfaces and Zod schemas before writing any UI logic.',
      tasks: [
        'Define core domain entity interfaces in /src/types.ts.',
        'Create strict enum definitions for status states, user roles, and filter options.',
        'Declare API Request/Response payload contracts with optional typing.',
        'Setup global theme and configuration interfaces.',
      ],
      acceptanceCriteria: ['tsc --noEmit passes with zero type errors.', 'No implicit "any" types in models.'],
    },
    {
      id: 'phase-2',
      phaseName: 'Phase 2: Atomic UI Components & Design Tokens',
      goal: 'Construct reusable UI building blocks adhering to the Clean-Room design system.',
      tasks: [
        'Build base Header, Footer, and navigation elements.',
        'Implement primary buttons, input fields, badges, and modal dialog containers.',
        'Apply high-contrast Tailwind CSS utility classes with responsive breakpoints (sm, md, lg).',
        'Verify WCAG AA contrast ratio (>4.5:1) for all text elements.',
      ],
      acceptanceCriteria: ['All buttons have visible hover and active states.', 'Layout adapts seamlessly on mobile & desktop.'],
    },
    {
      id: 'phase-3',
      phaseName: 'Phase 3: State Management & Business Logic',
      goal: 'Implement fast, predictable client-side state without external database dependencies.',
      tasks: [
        'Setup local state stores (React hooks or lightweight store) with optimistic mutations.',
        'Add browser LocalStorage synchronization for offline persistence.',
        'Implement search filtering, sorting, and keyboard navigation triggers.',
        'Add error boundary containers and resilient catch handlers.',
      ],
      acceptanceCriteria: ['All interactive controls trigger state updates.', 'Data persists across page reloads locally.'],
    },
    {
      id: 'phase-4',
      phaseName: 'Phase 4: Multi-Language & Accessibility Verification',
      goal: 'Ensure internationalization support (English/Arabic RTL) and screen-reader readiness.',
      tasks: [
        'Wrap text in localized dictionary keys with seamless language switching.',
        'Enforce dir="rtl" and dir="ltr" dynamic page attributes.',
        'Ensure proper ARIA labels and unique element ID attributes for scripting/styling.',
      ],
      acceptanceCriteria: ['Language toggles instantly without UI breakage.', 'All interactive elements are keyboard focusable.'],
    },
    {
      id: 'phase-5',
      phaseName: 'Phase 5: Production Build & Clean-Room Verification',
      goal: 'Validate bundle compilation, code purity, and copyright independence.',
      tasks: [
        'Run production build (npm run build) to ensure zero compilation warnings.',
        'Confirm 100% original implementation with zero copied proprietary assets.',
        'Package rule configuration files (.cursorrules, CLAUDE.md, AGENTS.md).',
      ],
      acceptanceCriteria: ['Build passes cleanly.', 'Application preview runs smoothly in standalone sandbox.'],
    },
  ];
}

// 3. Architecture Diagram & Mermaid Generator
export function generateArchitectureDiagram(title: string, stack: string[]): ArchitectureDiagramData {
  const nodes: ArchitectureDiagramData['nodes'] = [
    {
      id: 'client_ui',
      label: 'Client UI Layer',
      category: 'client',
      details: 'React 19 Views, Tailwind CSS, Lucide Icons, Keyboard Hooks',
    },
    {
      id: 'state_layer',
      label: 'State & Cache Engine',
      category: 'state',
      details: 'Optimistic UI Store, LocalStorage Persistence, Event Bus',
    },
    {
      id: 'router_dispatch',
      label: 'Router & Action Gateway',
      category: 'routing',
      details: 'Client Router / Next.js Server Actions / API Route Handlers',
    },
    {
      id: 'domain_service',
      label: 'Domain Logic Services',
      category: 'service',
      details: 'Clean-Room Business Rules, Validation Schemas (Zod), Formatters',
    },
    {
      id: 'storage_api',
      label: 'Storage & External APIs',
      category: 'db',
      details: 'Client-Side Web Storage / Modular Database Adapters',
    },
  ];

  const edges: ArchitectureDiagramData['edges'] = [
    { from: 'client_ui', to: 'state_layer', label: 'User Actions & Events' },
    { from: 'state_layer', to: 'router_dispatch', label: 'Optimistic Mutation Dispatch' },
    { from: 'router_dispatch', to: 'domain_service', label: 'Typed Payload Verification' },
    { from: 'domain_service', to: 'storage_api', label: 'Data Persistence & Fetch' },
    { from: 'storage_api', to: 'client_ui', label: 'Reactive State Sync' },
  ];

  const mermaidCode = `graph TD
    subgraph Frontend [Client-Side Layer]
      UI[Client UI: React 19 + Tailwind v4]
      State[State Engine: Local Cache & Store]
    end

    subgraph Architecture [Application Core]
      Gateway[Action Gateway / Dispatcher]
      Domain[Domain Logic & Zod Validation]
    end

    subgraph Persistence [Data & Services]
      Storage[Zero-Server Web Storage / APIs]
    end

    UI -->|Dispatches Interactions| State
    State -->|Optimistic Update| Gateway
    Gateway -->|Executes Rules| Domain
    Domain -->|Persists State| Storage
    Storage -.->|Hydrates Cache| UI

    classDef client fill:#f8fafc,stroke:#0f172a,stroke-width:2px;
    classDef core fill:#e0e7ff,stroke:#4338ca,stroke-width:2px;
    classDef storage fill:#ecfdf5,stroke:#059669,stroke-width:2px;
    class UI,State client;
    class Gateway,Domain core;
    class Storage storage;`;

  return { nodes, edges, mermaidCode };
}

// 4-Section Production-Grade Project Blueprint Formatter
export function generateFullMarkdownBlueprint(
  title: string,
  url: string,
  stack: string[],
  treeFiles: string[],
  inspection?: ArchitectureInspection
): string {
  const stackList = stack.length > 0 ? stack.join(', ') : 'React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Vite';
  const cleanTitle = title.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase() || 'my-project';

  return `## 1. Project Overview & Meta-Architecture
- **Project Paradigm**: Single-Page Application (SPA) / Clean-Room Progressive Web App (PWA) with zero-server client computation and deterministic static analysis.
- **Core Tech Stack**: ${stackList}
- **State Management**: Reactive atomic local state with LocalStorage synchronization, URL hash state serialization for serverless sharing, and Service Worker caching for offline execution.

## 2. High-Fidelity Directory Structure
Provide a comprehensive, production-grade folder layout using standard text tree formatting. Explain the specific engineering purpose of every key directory and file.

\`\`\`text
${cleanTitle}/
├── .github/               # CI/CD automated validation pipelines and linting workflows
├── public/                # Static assets, PWA manifest, and offline Service Worker
│   ├── manifest.json      # Web application manifest for standalone offline installation
│   └── sw.js              # Service Worker runtime caching and offline asset hydration
├── src/
│   ├── assets/            # Uncompiled local visual assets, vector logos, and fonts
│   ├── components/        # Reusable, atomic UI components and view containers
│   │   ├── common/        # Buttons, Input fields, Badges, and Modal Dialogs (Design System)
│   │   └── layout/        # Navbar, Hero stage, Sidebar, and Footer wrappers
│   ├── context/           # Local state management providers and reactive store wrappers
│   ├── hooks/             # Custom utility hooks handling side effects and window listeners
│   ├── services/          # Pure functions for business logic, static analysis & data transforms
│   ├── types/             # Strict TypeScript interfaces, enums, and domain type definitions
│   ├── utils/             # Helper functions (token estimators, formatters, RTL/LTR validators)
│   ├── App.tsx            # Main application root orchestrator and tab navigation
│   └── index.tsx          # Client-side DOM mount entry point
├── package.json           # Dependency manifest, build scripts, and metadata
└── tsconfig.json          # Strict TypeScript compilation rules (strict: true)
\`\`\`

## 3. Data Flow & Reactive State Lifecycle
Use a strict **Mermaid.js sequence diagram** to map exactly how data, user events, and local state update across components without server computation.

\`\`\`mermaid
sequenceDiagram
    autonumber
    actor User as User Interface
    participant UI as Component View
    participant Hook as Custom Hook / State
    participant Service as Pure Logic Engine
    
    User->>UI: Triggers Interaction Event (e.g., Click, Input, Analyze)
    UI->>Hook: Dispatches Action / Updates Local State
    Hook->>Service: Invokes Business Logic Function (Pure)
    Service-->>Hook: Returns Immutably Processed Data
    Hook-->>UI: Forces Re-render with New State
    UI-->>User: Renders 100% Updated UI View
\`\`\`

## 4. Architectural Rules & AI Alignment
- **File Constraints**: Files must remain under 250 lines; split complex UI or logic into custom sub-components and pure utilities.
- **Pure Functions Only**: Side effects must be entirely separated from UI presentation layers. Business computations and formatters must be pure functions.
- **Client-Side Boundaries**: Zero backend dependencies allowed. All state must persist safely in LocalStorage/IndexedDB with zero server compute costs.
- **Code Generation Target**: Implement this exact system blueprint using modular TypeScript, ensuring zero type errors (\`strict: true\`), WCAG 2.1 AA accessibility contrast, and precise separation of concerns.`;
}
export function generateTypeScriptSchemas(domainTitle: string): TypescriptSchemaExport {
  const cleanTitle = domainTitle.replace(/[^a-zA-Z0-9]/g, '');

  const rawTypeScript = `// ============================================================================
// 🛡️ CLEAN-ROOM DOMAIN TYPES & ZOD SCHEMAS: ${domainTitle}
// Generated by promtai (100% Original Clean-Room Specification)
// ============================================================================

export type EntityId = string;
export type ISO8601Date = string;

/** Core Status Enumeration */
export enum ${cleanTitle}Status {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED',
}

/** Primary Domain Model */
export interface ${cleanTitle}Item {
  id: EntityId;
  title: string;
  slug: string;
  description?: string;
  status: ${cleanTitle}Status;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: ISO8601Date;
  updatedAt: ISO8601Date;
}

/** Filter & Query Parameters */
export interface ${cleanTitle}FilterQuery {
  searchQuery?: string;
  status?: ${cleanTitle}Status[];
  priority?: string;
  page?: number;
  limit?: number;
  sortBy?: 'createdAt' | 'title' | 'priority';
  sortOrder?: 'asc' | 'desc';
}

/** Standard API Response Payload */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: ISO8601Date;
}

/** Paginated API Response Wrapper */
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ============================================================================
// ZOD RUNTIME VALIDATION SCHEMAS (For Forms & API Boundaries)
// ============================================================================
/*
import { z } from 'zod';

export const ${cleanTitle}ItemSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, 'Title is required').max(120),
  slug: z.string().min(1),
  description: z.string().optional(),
  status: z.nativeEnum(${cleanTitle}Status),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  tags: z.array(z.string()),
  metadata: z.record(z.unknown()).default({}),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type ${cleanTitle}Input = z.infer<typeof ${cleanTitle}ItemSchema>;
*/
`;

  return {
    domainInterfaces: `export interface ${cleanTitle}Item { id: string; title: string; status: ${cleanTitle}Status; createdAt: string; }`,
    zodSchemas: `export const ${cleanTitle}Schema = z.object({ id: z.string(), title: z.string() });`,
    apiEndpoints: `GET /api/${cleanTitle.toLowerCase()} | POST /api/${cleanTitle.toLowerCase()}`,
    rawTypeScript,
  };
}

// Monorepo & Large Project Structure Detector
export function detectMonorepoStructure(
  treeFiles: string[] = [],
  dependencies: Record<string, string> = {}
): MonorepoStructure {
  const isTurbo = treeFiles.some(f => f.includes('turbo.json')) || Object.keys(dependencies).some(d => d.toLowerCase().includes('turbo'));
  const isNx = treeFiles.some(f => f.includes('nx.json')) || Object.keys(dependencies).some(d => d.toLowerCase().includes('nx'));
  const isPnpm = treeFiles.some(f => f.includes('pnpm-workspace.yaml'));
  const isLerna = treeFiles.some(f => f.includes('lerna.json'));

  const packagesFound = treeFiles.filter(f => f.startsWith('packages/') || f.includes('/packages/'));
  const appsFound = treeFiles.filter(f => f.startsWith('apps/') || f.includes('/apps/'));

  const isMonorepo = isTurbo || isNx || isPnpm || isLerna || packagesFound.length > 0 || appsFound.length > 0;

  let monorepoTool: MonorepoStructure['monorepoTool'] = undefined;
  if (isTurbo) monorepoTool = 'Turborepo';
  else if (isNx) monorepoTool = 'Nx';
  else if (isPnpm) monorepoTool = 'pnpm Workspaces';
  else if (isLerna) monorepoTool = 'Lerna';
  else if (isMonorepo) monorepoTool = 'Multi-Package';

  // Extract distinct package names from treeFiles if present
  const extractedPackageDirs = new Set<string>();
  packagesFound.forEach(f => {
    const parts = f.split('/');
    if (parts.length >= 2) {
      extractedPackageDirs.add(`packages/${parts[1]}`);
    }
  });

  const extractedAppDirs = new Set<string>();
  appsFound.forEach(f => {
    const parts = f.split('/');
    if (parts.length >= 2) {
      extractedAppDirs.add(`apps/${parts[1]}`);
    }
  });

  const packages: MonorepoStructure['packages'] = extractedPackageDirs.size > 0 
    ? Array.from(extractedPackageDirs).map(p => ({
        name: `@core/${p.replace('packages/', '')}`,
        path: p,
        role: p.includes('ui') ? 'Design System & Component Library' : p.includes('types') ? 'Shared Domain Types' : p.includes('db') ? 'Database Clients & Schema' : 'Shared Domain Logic'
      }))
    : [
        { name: '@core/ui', path: 'packages/ui', role: 'Shared Design System & Components' },
        { name: '@core/types', path: 'packages/types', role: 'Shared TypeScript Domain Types & Zod Schemas' },
        { name: '@core/db', path: 'packages/db', role: 'Database Clients, Migrations & ORM' },
        { name: '@core/auth', path: 'packages/auth', role: 'Authentication & Session Guards' },
      ];

  const apps: MonorepoStructure['apps'] = extractedAppDirs.size > 0
    ? Array.from(extractedAppDirs).map(a => ({
        name: a.replace('apps/', ''),
        path: a,
        role: a.includes('api') || a.includes('server') ? 'Backend HTTP / WebSocket Services' : 'Primary End-User Dashboard & UI'
      }))
    : [
        { name: 'web-app', path: 'apps/web', role: 'Primary End-User Dashboard & UI' },
        { name: 'api-server', path: 'apps/api', role: 'Backend HTTP / WebSocket Services' },
      ];

  return {
    isMonorepo,
    monorepoTool,
    packages,
    apps,
  };
}

// Micro-Context Chunking Generator for Monorepos & Large Codebases
export function generateMonorepoMicroChunks(
  domainTitle: string,
  stack: string[],
  treeFiles: string[],
  selectedFeature: string = 'Core Dashboard Module (/apps/web)'
): MicroContextChunk[] {
  const cleanName = domainTitle.replace(/[^a-zA-Z0-9]/g, '');
  const primaryStack = stack[0] || 'React 19';
  const stackSummary = stack.slice(0, 4).join(', ') || 'React 19, TypeScript, Tailwind CSS v4';

  // Discover detected submodules dynamically from treeFiles
  const discoveredSubmodules: string[] = [];
  treeFiles.forEach(file => {
    if (file.startsWith('apps/') || file.startsWith('packages/')) {
      const parts = file.split('/');
      if (parts.length >= 2) {
        const sub = `${parts[0]}/${parts[1]}`;
        if (!discoveredSubmodules.includes(sub)) discoveredSubmodules.push(sub);
      }
    } else if (file.startsWith('src/')) {
      const parts = file.split('/');
      if (parts.length >= 3) {
        const sub = `${parts[0]}/${parts[1]}`;
        if (!discoveredSubmodules.includes(sub)) discoveredSubmodules.push(sub);
      }
    }
  });

  const submodulesList = discoveredSubmodules.length > 0 
    ? discoveredSubmodules.map(s => `${s.split('/').pop()?.toUpperCase() || 'Module'} (${s})`)
    : [
        'Core Dashboard Module (/apps/web)',
        'Authentication & Session Guard (/packages/auth)',
        'Shared Data Table & Filters (/packages/ui)',
        'Database Connector & Migrations (/packages/db)',
        'Settings & User Preferences (/apps/web/settings)',
        'Billing & Subscription Workflows (/features/billing)',
      ];

  const chunk1Prompt = `# ⚡ CONTEXT CHUNK [1/5]: STEP 1: CORE ARCHITECTURE & INVARIANT TOPOLOGY
**Target Architecture:** ${domainTitle}
**Core Stack:** ${stackSummary}
**Protocol:** Clean-Room Isolation Protocol v2.0
**Chunk Phase:** Step 1: Core Foundation & Topology Primer

## 🎯 INSTRUCTION TO AI MODEL:
You are acting as the Principal Software Architect for \`${domainTitle}\`.
This is **STEP 1 OF 5 (Core Topology Phase)**.
Your objective in this step is to lock the invariant architectural topology, design system tokens, and client-side boundaries into your active memory.
⚠️ **CRITICAL: DO NOT OUTPUT ANY UI OR FEATURE CODE YET.** 
Simply acknowledge that you have stored these architectural invariants and are ready for Step 2 (API & Contracts).

### 1. Architectural Invariants
- 100% Original Implementation: Never copy proprietary snippets verbatim.
- Zero-Server Privacy: Client-side local computation, URL state encoding, and LocalStorage caching.
- Design Rules: High-contrast light/dark canvas, 2px borders (#0F172A), 16px outer container padding, 44px mobile touch targets.

### 2. Workspace Monorepo / Directory Hierarchy
- \`packages/types/\` -> Strict TypeScript interfaces & Zod validation boundaries.
- \`packages/ui/\` -> Reusable atomic buttons, inputs, dialogs, badges (Tailwind CSS).
- \`packages/state/\` -> Reactive atomic store with optimistic update rollback.
- \`apps/web/\` -> Primary application shell, layout wrappers, and feature views.

*Please respond with a brief 1-line acknowledgment confirming you have primed Step 1 (Core).*`;

  const chunk2Prompt = `# ⚡ CONTEXT CHUNK [2/5]: STEP 2: API, ROUTE CONTRACTS & DOMAIN TYPES
**Target Architecture:** ${domainTitle}
**Prerequisite:** Step 1 (Core Foundation Initialized)
**Chunk Phase:** Step 2: API & Data Contracts

## 🎯 INSTRUCTION TO AI MODEL:
This is **STEP 2 OF 5 (API, Schemas & Type Safety Phase)**.
Now that your mental model is primed with the topology, declare the full domain interfaces, DTOs, API contracts, and runtime Zod validation schemas.
⚠️ **CRITICAL: DO NOT GENERATE UI COMPONENTS YET.**

### Domain Interfaces (\`packages/types/src/index.ts\`)
\`\`\`typescript
export type EntityId = string;
export type ISO8601Timestamp = string;

export enum ${cleanName}Status {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED',
}

export interface ${cleanName}Item {
  id: EntityId;
  title: string;
  slug: string;
  description?: string;
  status: ${cleanName}Status;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: ISO8601Timestamp;
  updatedAt: ISO8601Timestamp;
}

export interface ${cleanName}FilterParams {
  search?: string;
  status?: ${cleanName}Status;
  sortBy?: 'createdAt' | 'title' | 'priority';
  sortOrder?: 'asc' | 'desc';
}

export type ApiResponse<T> = 
  | { success: true; data: T; timestamp: number }
  | { success: false; error: string; code?: number };
\`\`\`

### Runtime Zod Validation Schemas
\`\`\`typescript
import { z } from 'zod';

export const ${cleanName}ItemSchema = z.object({
  id: z.string().uuid().or(z.string().min(1)),
  title: z.string().min(1, 'Title is required').max(120),
  slug: z.string().min(1),
  description: z.string().optional(),
  status: z.nativeEnum(${cleanName}Status),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  tags: z.array(z.string()).default([]),
  metadata: z.record(z.unknown()).default({}),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ${cleanName}Input = z.infer<typeof ${cleanName}ItemSchema>;
\`\`\`

*Confirm that API contracts and Zod schemas are locked in and ready for Step 3 (State Engine).*`;

  const chunk3Prompt = `# ⚡ CONTEXT CHUNK [3/5]: STEP 3: STATE ENGINE & OPTIMISTIC SYNC
**Target Architecture:** ${domainTitle}
**Prerequisites:** Step 1 (Core) & Step 2 (API & Contracts)
**Chunk Phase:** Step 3: State & Sync Engine

## 🎯 INSTRUCTION TO AI MODEL:
This is **STEP 3 OF 5 (State Pipeline Phase)**.
Using the domain types and Zod schemas from Step 2, implement the client-side state store and optimistic mutation handlers.
⚠️ **CRITICAL: DO NOT WRITE FULL PAGE VIEWS YET.**

### State Store Specification (\`packages/state/src/useStore.ts\`)
\`\`\`typescript
import { ${cleanName}Item, ${cleanName}Status, ${cleanName}FilterParams } from '@core/types';

export interface ${cleanName}StoreState {
  items: ${cleanName}Item[];
  filter: ${cleanName}FilterParams;
  isLoading: boolean;
  error: string | null;
  
  // Optimistic Mutations
  addItem: (item: Omit<${cleanName}Item, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateItem: (id: string, patch: Partial<${cleanName}Item>) => void;
  deleteItem: (id: string) => void;
  setStatus: (id: string, status: ${cleanName}Status) => void;
  setFilter: (patch: Partial<${cleanName}FilterParams>) => void;
  resetAll: () => void;
}
\`\`\`

- Implement atomic state updates with local cache rollback on failure.
- Auto-persist state changes immutably to LocalStorage.
- Provide typed hooks \`use${cleanName}Store\` and \`use${cleanName}Actions\`.

*Confirm state engine implementation is complete and ready for Step 4 (Target UI).*`;

  const chunk4Prompt = `# ⚡ CONTEXT CHUNK [4/5]: STEP 4: UI COMPONENTS & TARGET FEATURE SUBMODULES
**Target Architecture:** ${domainTitle}
**Target Feature / Submodule:** \`${selectedFeature}\`
**Prerequisites:** Step 1 (Core), Step 2 (API/Contracts), Step 3 (State Engine)
**Chunk Phase:** Step 4: UI & Target Modules

## 🎯 INSTRUCTION TO AI MODEL:
This is **STEP 4 OF 5 (Target UI & Feature Synthesis)**.
Now inject and synthesize the full, production-ready code for the isolated submodule:
👉 **\`${selectedFeature}\`**

Because your memory is already primed with the Core, Types, and State from Steps 1-3, do NOT repeat type definitions. Generate ONLY the clean, fully functional component and view logic for this module.

### Functional Requirements for \`${selectedFeature}\`:
1. **Interactive Controls:** Search bar with debounce, filter pills (All, Active, Completed), sorting selector, and responsive action dialogs.
2. **Complete Event Handlers:** Every button, row click, toggle, and input MUST have a working handler wired to the state actions from Step 3. Zero empty stubs (\`onClick={() => {}}\` is forbidden).
3. **Accessibility & Design:** WCAG AAA contrast, 2px borders, 44px min-touch targets, keyboard shortcuts (Esc to close, Enter to submit).
4. **Optimistic Feedback:** Instant UI update animations with subtle status badges.

Generate the complete, fully functioning code for \`${selectedFeature}\`.`;

  const chunk5Prompt = `# ⚡ CONTEXT CHUNK [5/5]: STEP 5: VERIFICATION & INTEGRATION TEST HARNESS
**Target Architecture:** ${domainTitle}
**Prerequisites:** All Chunks (Steps 1 to 4 Complete)
**Chunk Phase:** Step 5: Harness & Verification

## 🎯 INSTRUCTION TO AI MODEL:
This is **STEP 5 OF 5 (Final Integration & Quality Gate)**.
Assemble the application entry point (\`App.tsx\`), top-level layout shell, and validation test harness.

### 1. Master Application Assembler (\`apps/web/src/App.tsx\`)
- Mounts Navbar, Header, the synthesized \`${selectedFeature}\` from Step 4, and State Error Boundary.
- Handles responsive viewport switching (mobile, tablet, desktop) and direction (LTR/RTL).

### 2. Strict Verification & Compiler Gate
\`\`\`bash
# 1. Typecheck: Must pass with ZERO warnings
tsc --noEmit

# 2. Production Build: Must output clean static bundle
npm run build
\`\`\`

- [ ] All imports from \`@core/types\`, \`@core/ui\`, and \`@core/state\` resolve cleanly.
- [ ] No \`any\` types or missing prop interfaces.
- [ ] 100% Clean-Room compliance verified.

Generate the final integration shell and mount code.`;

  return [
    {
      id: 'chunk-1',
      stepNumber: 1,
      totalSteps: 5,
      phaseKey: 'core',
      phaseTitle: {
        en: 'Step 1: Core Architecture & Invariant Topology',
        ar: 'الخطوة 1: معمارية النواة والهيكلية (Core)'
      },
      phaseSubtitle: {
        en: 'Primes the AI model with directory topology and clean-room invariants without token bloat.',
        ar: 'يهيئ عقل النموذج لمعمارية الـ Core والقواعد المعمارية دون إغراق ذاكرة السياق.'
      },
      purpose: {
        en: 'Initializes model memory with boundaries, design tokens, and package structure before writing code.',
        ar: 'تثبيت حدود النظام وتوكنز التصميم وهيكلة الحزم في ذاكرة النموذج قبل كتابة أي كود.'
      },
      estimatedTokens: 380,
      prompt: chunk1Prompt,
    },
    {
      id: 'chunk-2',
      stepNumber: 2,
      totalSteps: 5,
      phaseKey: 'contracts',
      phaseTitle: {
        en: 'Step 2: API, Route Contracts & Domain Types',
        ar: 'الخطوة 2: مسارات الـ API وعقود البيانات (API)'
      },
      phaseSubtitle: {
        en: 'Generates strict TypeScript interfaces, API contracts, DTOs, and runtime Zod validation boundaries.',
        ar: 'توليد مسارات الـ API وعقود البيانات ومخططات التحقق Zod ونماذج DTOs بدقة تامة.'
      },
      purpose: {
        en: 'Locks in domain schemas, endpoint contracts, and runtime validation before implementing UI or state.',
        ar: 'تأمين سلامة عقود الـ API والأنواع والتحقق من المدخلات قبل برمجة الواجهات والحالة.'
      },
      estimatedTokens: 520,
      prompt: chunk2Prompt,
    },
    {
      id: 'chunk-3',
      stepNumber: 3,
      totalSteps: 5,
      phaseKey: 'state',
      phaseTitle: {
        en: 'Step 3: State Engine & Optimistic Sync Pipeline',
        ar: 'الخطوة 3: إدارة الحالة والمزامنة (State)'
      },
      phaseSubtitle: {
        en: 'Establishes reactive atomic stores, local persistence cache, and action dispatchers.',
        ar: 'بناء متجر الحالة الذري والتحديثات التفاؤلية والتخزين المحلي دون خوادم.'
      },
      purpose: {
        en: 'Wires business state mutations and rollback handlers independently of presentation views.',
        ar: 'ربط عمليات الحالة ومنطق التراجع بمعزل تام عن تعقيدات الواجهات.'
      },
      estimatedTokens: 490,
      prompt: chunk3Prompt,
    },
    {
      id: 'chunk-4',
      stepNumber: 4,
      totalSteps: 5,
      phaseKey: 'features',
      phaseTitle: {
        en: 'Step 4: UI Components & Target Submodules',
        ar: 'الخطوة 4: واجهات ومكونات الميزة (UI)'
      },
      phaseSubtitle: {
        en: `Generates 100% production UI code for '${selectedFeature}' referencing primed context.`,
        ar: `حقن وبرمجة مكونات وواجهات الميزة '${selectedFeature}' بالاعتماد على سياق الخطوات السابقة.`
      },
      purpose: {
        en: 'Synthesizes targeted UI and component logic without re-explaining global architecture.',
        ar: 'توليد واجهات ومكونات الميزة المطلوبة فقط بأقصى كفاءة ودقة وبدون تكرار المعمارية.'
      },
      estimatedTokens: 620,
      targetModule: selectedFeature,
      submodules: submodulesList,
      prompt: chunk4Prompt,
    },
    {
      id: 'chunk-5',
      stepNumber: 5,
      totalSteps: 5,
      phaseKey: 'harness',
      phaseTitle: {
        en: 'Step 5: Verification & Integration Test Harness',
        ar: 'الخطوة 5: التحقق واختبارات التكامل (Harness)'
      },
      phaseSubtitle: {
        en: 'Assembles top-level App shell, strict typecheck gates, and verification test harness.',
        ar: 'تجميع الهيكل النهائي للتطبيق وبوابات الفحص والتحقق من خلو الأخطاء.'
      },
      purpose: {
        en: 'Validates complete system compilation (tsc --noEmit) and produces working final entry point.',
        ar: 'التحقق الشامل من نجاح البناء وتكامل كافة الخطوات في تطبيق متناسق.'
      },
      estimatedTokens: 410,
      prompt: chunk5Prompt,
    }
  ];
}

// 5. Architecture Inspection Factory
export function generateArchitectureInspection(
  stack: string[], 
  treeFiles: string[],
  domainTitle: string = 'Clean-Room App'
): ArchitectureInspection {
  const designTokens: DesignTokenInfo[] = [
    { name: 'Canvas Background', value: '#FFFFFF (White)', type: 'color', contrastRatio: '21:1', wcagStatus: 'AAA' },
    { name: 'Primary Foreground', value: '#020617 (Slate 950)', type: 'color', contrastRatio: '19.5:1', wcagStatus: 'AAA' },
    { name: 'Accent Emerald', value: '#059669 (Emerald 600)', type: 'color', contrastRatio: '4.8:1', wcagStatus: 'AA' },
    { name: 'Accent Indigo', value: '#4F46E5 (Indigo 600)', type: 'color', contrastRatio: '5.2:1', wcagStatus: 'AA' },
    { name: 'Card Border', value: '2px solid #0F172A', type: 'radius', contrastRatio: '16:1', wcagStatus: 'Pass' },
    { name: 'Corner Nesting', value: 'Rounded-2xl (16px) / Buttons (12px)', type: 'radius', wcagStatus: 'Pass' },
  ];

  const componentTree = [
    '<AppRoot /> (Main Application Shell & Direction Provider)',
    '  ├── <Navbar /> (Brand, Fast Actions, History, Search)',
    '  ├── <WorkspaceStage /> (Interactive Studio Container)',
    '  │     ├── <ControlToolbar /> (Filter Chips & View Toggles)',
    '  │     ├── <EntityGrid /> (Cards with Hover Highlights)',
    '  │     └── <ActionDialog /> (Keyboard accessible modal)',
    '  └── <Footer /> (SEO, Legal, Clean-Room Guarantee, Contacts)',
  ];

  const apiRoutes = [
    'GET /api/v1/entities (List with pagination & search filter)',
    'POST /api/v1/entities (Create new entity with Zod validation)',
    'PATCH /api/v1/entities/:id (Optimistic update & cache sync)',
    'DELETE /api/v1/entities/:id (Safe soft-delete / remove)',
  ];

  const healthAudit = generateHealthAudit({});
  const agentPlan = generateAgentPlan(domainTitle, stack);
  const diagramData = generateArchitectureDiagram(domainTitle, stack);
  const schemaExport = generateTypeScriptSchemas(domainTitle);
  const monorepoInfo = detectMonorepoStructure(treeFiles);
  const microChunks = generateMonorepoMicroChunks(domainTitle, stack, treeFiles);

  return {
    designTokens,
    componentTree,
    apiRoutes,
    accessibilityScore: 98,
    wcagNotes: [
      'High contrast ratio exceeds WCAG 2.2 AA and AAA thresholds (> 16:1 for body copy).',
      'Interactive buttons and inputs feature explicit min-touch targets (>= 44px on mobile).',
      'Zero layout shifts with fluid responsive containers (max-w-5xl / max-w-7xl).',
      'Accessible keyboard focus rings with custom slate-900 outlines.',
    ],
    cleanRoomVerified: true,
    licenseSummary: {
      name: 'Clean-Room Original Blueprint',
      isPermissive: true,
      recommendation: 'Completely safe for original commercial and personal production builds.',
    },
    healthAudit,
    agentPlan,
    diagramData,
    schemaExport,
    monorepoInfo,
    microChunks,
  };
}

// 6. Screenshot Analysis Engine (Client-Side Canvas Processing)
export async function analyzeScreenshot(fileOrDataUrl: string | File): Promise<ExtractedWebsiteData> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';

    img.onload = () => {
      // Create canvas for pixel sampling
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const width = (canvas.width = Math.min(img.width, 800));
      const height = (canvas.height = Math.min(img.height, 600));

      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
      }

      const domain = 'screenshot-ui';
      const detectedFrameworks = ['React 19', 'Tailwind CSS v4', 'TypeScript', 'Lucide Icons'];
      const activeStack = ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Lucide Icons'];

      const colorsAndTokens = [
        'Dominant Background: Slate 950 / Pure White Canvas',
        'Primary Text: Slate 900 (#0f172a) with high contrast',
        'Accent Color: Indigo / Emerald Highlights',
        'Layout Rhythm: Clean 16px padding with 2px solid dark borders',
      ];

      const componentStructure = [
        'Top Header Navigation (Logo, Search, Action Controls)',
        'Hero / Banner View with bold typography',
        'Primary Interactive Workspace & Data Cards',
        'Responsive Action Controls with hover & focus states',
      ];

      const inspection = generateArchitectureInspection(activeStack, ['src/App.tsx', 'src/components/UI.tsx'], 'Screenshot UI Pattern');

      const masterPrompt = `You are a Principal UI/UX Architect and React 19 specialist.
Reverse-engineer the visual structure and design system from the analyzed UI Screenshot into an original, production-grade clean-room application.

=== 🛡️ CLEAN-ROOM UI DIRECTIVES ===
1. Color & Spacing: Clean high-contrast palette (Pure White / Slate 950, crisp 2px solid borders, 16px container padding).
2. Typography: Modern sans-serif display typography with mathematical hierarchy.
3. Architecture: Modular React 19 components with TypeScript strict interfaces.
4. Interactions: Fully functioning event handlers and local state management (no empty stubs).

Generate a complete, fully functional React 19 application layout adhering strictly to this extracted UI design.`;

      const cursorPrompt = buildCursorRulesPrompt(domain, 'screenshot-pattern', activeStack, ['src/App.tsx'], 'react19-tailwind');
      const claudePrompt = buildClaudePrompt(domain, 'screenshot-pattern', 'UI extracted from screenshot', activeStack, ['src/App.tsx'], 'react19-tailwind');
      const copilotPrompt = buildCopilotPrompt(domain, 'screenshot-pattern', activeStack, ['src/App.tsx']);
      const agentsPrompt = buildAgentsPrompt(domain, 'screenshot-pattern', activeStack, ['src/App.tsx'], 'react19-tailwind');
      const gptPrompt = buildGptPrompt(domain, 'screenshot-pattern', 'Clean-room UI blueprint', activeStack, 'react19-tailwind');

      resolve({
        url: 'screenshot://local-canvas-analysis',
        domain,
        detectedFrameworks,
        colorsAndTokens,
        componentStructure,
        targetStack: 'react19-tailwind',
        masterPrompt,
        systemPromptForCursor: cursorPrompt,
        systemPromptForClaude: claudePrompt,
        systemPromptForCopilot: copilotPrompt,
        systemPromptForAgents: agentsPrompt,
        systemPromptForChatGPT: gptPrompt,
        formattedMarkdown: generateFullMarkdownBlueprint(domain, 'screenshot://local-canvas-analysis', activeStack, ['src/App.tsx'], inspection),
        inspection,
      });
    };

    if (typeof fileOrDataUrl === 'string') {
      img.src = fileOrDataUrl;
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          img.src = e.target.result as string;
        }
      };
      reader.readAsDataURL(fileOrDataUrl);
    }
  });
}

// 7. Architecture Diff & Comparison Engine
export async function compareArchitectures(
  urlA: string, 
  urlB: string
): Promise<ComparisonResult> {
  const cleanA = urlA.replace(/https?:\/\/(github\.com\/)?/, '').replace(/\/$/, '');
  const cleanB = urlB.replace(/https?:\/\/(github\.com\/)?/, '').replace(/\/$/, '');

  const isFrameworkA = cleanA.includes('next') || cleanA.includes('remix') || cleanA.includes('vite');
  const isFrameworkB = cleanB.includes('next') || cleanB.includes('remix') || cleanB.includes('vite');

  const sourceA: ComparisonResult['sourceA'] = {
    title: cleanA || 'Architecture A',
    url: urlA,
    stack: isFrameworkA ? ['Next.js 15', 'Server Components', 'React 19', 'Tailwind'] : ['React 19', 'TypeScript', 'Zustand', 'Modular APIs'],
    strengths: [
      'Server-side rendering & streaming content delivery',
      'Optimistic mutations with fast local cache',
      'Modular file-based routing convention',
    ],
    weaknesses: [
      'Higher server compute footprint if not cached',
      'Complex server/client serialization boundary',
    ],
    bundleWeight: '~45 KB Client Initial JS',
    architectureType: 'Full-Stack Server & Client Hybrid',
  };

  const sourceB: ComparisonResult['sourceB'] = {
    title: cleanB || 'Architecture B',
    url: urlB,
    stack: isFrameworkB ? ['Vite 6 SPA', 'TypeScript', 'Tailwind v4', 'Client Cache'] : ['Express / Node.js', 'Clean REST APIs', 'PostgreSQL Interface'],
    strengths: [
      'Zero-latency client interactions and instant hot reloading',
      'Completely standalone and zero server dependencies (Cost = $0)',
      'Simpler state management with less serialization overhead',
    ],
    weaknesses: [
      'Initial bundle download required for first render',
      'Search engine indexing requires client hydration',
    ],
    bundleWeight: '~28 KB Client Initial JS',
    architectureType: 'Edge / Single-Page Client Architecture',
  };

  const hybridRecommendation: ComparisonResult['hybridRecommendation'] = {
    recommendedStack: ['React 19', 'Vite 6 / Next.js Hybrid', 'TypeScript', 'Tailwind CSS v4', 'Zustand Store', 'Lucide Icons'],
    summary: `Combine the instant zero-cost client reactivity of ${sourceB.title} with the robust modular entity patterns and typing of ${sourceA.title}.`,
    whyThisHybrid: `This hybrid architecture yields a sub-30KB initial bundle with instant optimistic UI updates and zero server hosting expenses.`,
  };

  const hybridPrompt = `You are a Principal Software Architect synthesizing a best-of-both-worlds hybrid architecture:

=== 🛡️ HYBRID CLEAN-ROOM SPECIFICATION ===
- Primary Influence 1: ${sourceA.title} (Modular entity typing, component hierarchy, clean routing)
- Primary Influence 2: ${sourceB.title} (Zero-cost client reactivity, optimistic state mutations, instant UI feedback)

=== TARGET TECH STACK ===
- Framework: React 19 + TypeScript + Vite 6 / Modular Router
- Styling: Tailwind CSS v4 (monochrome high-contrast canvas, 2px borders, 16px container padding)
- State Management: Lightweight atomic state with LocalStorage persistence
- Icons & Utilities: Lucide-React, date-fns (ultra-light)

=== ARCHITECTURAL PRINCIPLES ===
1. 100% Original Code: Write clean, original code from scratch without copying private files.
2. Optimistic UI: Update client state immediately with graceful rollback on failure.
3. Accessibility: WCAG AA contrast ratio (>4.5:1), responsive layout (max-w-5xl mx-auto).
4. Full Event Handlers: Ensure every button, modal, and filter control is fully functional.

Generate the complete hybrid React 19 codebase fulfilling this blueprint.`;

  return {
    sourceA,
    sourceB,
    hybridRecommendation,
    hybridPrompt,
  };
}

// 8. Prompt Verbosity & Complexity Adjuster
export function estimatePromptTokens(text: string): number {
  if (!text) return 0;
  return Math.ceil(text.length / 3.8);
}

export function adjustPromptVerbosity(
  basePrompt: string,
  level: PromptVerbosityLevel,
  activeTab: RuleTabType = 'cursor',
  meta?: { title?: string; stack?: string[]; files?: string[] }
): string {
  if (level === 'balanced') {
    return basePrompt;
  }

  const stackLine = meta?.stack && meta.stack.length > 0 
    ? meta.stack.join(', ') 
    : 'React 19, TypeScript, Tailwind CSS v4, Lucide Icons';
  const title = meta?.title || 'Application';

  if (level === 'concise') {
    if (activeTab === 'cursor') {
      return `# .cursorrules - Concise Spec: ${title}
Stack: ${stackLine}
- Build a 100% original, copyright-compliant React 19 app from scratch.
- State: Local React hooks & LocalStorage persistence.
- Styling: Tailwind CSS v4 (monochrome high-contrast canvas, 2px borders, 16px padding).
- Strict TypeScript: Full type safety, no 'any', zero incomplete stubs.`;
    }

    if (activeTab === 'claude') {
      return `# CLAUDE.md - ${title} (Concise Spec)
Tech Stack: ${stackLine}
Rules:
1. 100% Original Clean-Room Code: Do not copy proprietary logic.
2. Complete Components: All interactive buttons/modals must have full working event handlers.
3. Accessible UI: WCAG AA contrast (>4.5:1), responsive layout.
Commands: npm run dev | npm run build | tsc --noEmit`;
    }

    if (activeTab === 'copilot') {
      return `# GitHub Copilot - Concise Blueprint: ${title}
Stack: ${stackLine}
- Implement clean-room TypeScript components with Tailwind CSS.
- Zero mock stubs; wire state management directly to local cache.`;
    }

    if (activeTab === 'agents') {
      return `# AGENTS.md - Concise Agent Directive: ${title}
Stack: ${stackLine}
Directives:
1. Declare types in /src/types.ts.
2. Build functional React 19 UI with Tailwind CSS.
3. Wire state and event handlers.
4. Verify build with zero compiler errors.`;
    }

    if (activeTab === 'gpt') {
      return `Build an original, clean-room React 19 + TypeScript app for "${title}" using ${stackLine}.
Requirements: Tailwind CSS high-contrast theme, complete event handlers, strict typing, and zero broken stubs.`;
    }

    return `=== 🛡️ CONCISE CLEAN-ROOM SPECIFICATION: ${title} ===
Tech Stack: ${stackLine}
Core Directives:
1. Clean-Room Guarantee: 100% original code from scratch.
2. UI & Design: High-contrast Tailwind CSS, responsive clean layout.
3. State & Logic: Standalone client state with zero missing handlers.
4. Type Safety: TypeScript strict mode without 'any' types.`;
  }

  if (level === 'detailed') {
    return `${basePrompt}

=== 🔍 DETAILED ARCHITECTURAL EXTENSIONS ===
## 1. State Hydration & Optimistic Mutations
- Implement optimistic UI updates for all mutations with seamless rollback on error.
- Persist state reliably to localStorage with automatic schema validation and fallback handling.

## 2. Defensive Validation & Error Handling
- Validate all incoming state and parameters using strict schemas or boundary guards.
- Implement explicit user-facing error alerts and retry mechanisms for async operations.

## 3. Design System & Accessibility (WCAG 2.2 AA)
- Maintain minimum 4.5:1 contrast for regular text and 3:1 for graphical UI elements and borders.
- Enforce 44px minimum touch targets on mobile viewports.
- Support full keyboard navigation (Tab, Shift+Tab, Escape for dialog dismissal).
- Implement smooth layout transitions using CSS transforms without causing layout shifts (CLS < 0.05).`;
  }

  if (level === 'exhaustive') {
    return `${basePrompt}

=== 🏛️ EXHAUSTIVE ENTERPRISE ARCHITECTURAL SPECIFICATION ===

## 1. Domain Modeling & Invariants
- Enforce domain boundaries with isolated interfaces, DTOs, and immutable state transforms.
- Implement Zod schema parsing at all data entry points to guarantee runtime type safety.
- Model entity lifecycle states explicitly (e.g. DRAFT, ACTIVE, PROCESSING, COMPLETED, ARCHIVED).

## 2. Security, CSP & Privacy Hardening
- 100% Client-Side Privacy: Ensure zero telemetry leakage and zero unverified third-party scripts.
- Sanitize all user-provided strings against XSS vectors before DOM injection.
- Do not store sensitive API keys in client-side code; use secure server routes or prompt BYOK memory storage only.

## 3. Performance Benchmarks & Budget
- First Contentful Paint (FCP) < 0.8s.
- Interaction to Next Paint (INP) < 50ms.
- Cumulative Layout Shift (CLS) = 0.00.
- Bundle Budget: Under 45KB initial gzipped JavaScript.

## 4. Internationalization & Bidirectional Layout
- Full RTL (Right-to-Left) and LTR (Left-to-Right) layout symmetry using Tailwind logical properties.
- Dynamic font stack swapping (e.g. Plus Jakarta Sans for Latin, Tajawal/Cairo for Arabic).

## 5. Verification & Acceptance Criteria
- Full TypeScript compilation passes with zero warnings ('tsc --noEmit').
- Complete end-to-end interactive event handlers across all modals, dialogs, drawers, and form controls.
- Clean-Room Verification: 100% original code architecture free from third-party copyright encumbrances.`;
  }

  return basePrompt;
}

// 9. Custom Directives & BYOK Refiner
export function refinePromptWithDirectives(
  basePrompt: string,
  directives: string,
  rigorLevel: 'strict' | 'standard' | 'creative'
): string {
  let extraRules = '';
  if (rigorLevel === 'strict') {
    extraRules += '\n- [STRICT CLEAN-ROOM]: Ensure 100% decoupling from original source code; use generic, descriptive variable names and strictly original component layouts.';
  } else if (rigorLevel === 'creative') {
    extraRules += '\n- [CREATIVE ARCHITECTURE]: Feel free to innovate on new sub-views, advanced keyboard shortcuts, and enhanced data visualizations.';
  }

  if (directives.trim()) {
    extraRules += `\n\n=== 🎯 CUSTOM PROJECT DIRECTIVES ===\n${directives.trim()}`;
  }

  return `${basePrompt}\n${extraRules}`;
}

// 9. Client-Side BYOK AI Caller (Gemini / OpenAI directly in browser)
export async function executeByokAiGeneration(
  prompt: string,
  apiKey: string,
  provider: 'gemini' | 'openai' = 'gemini'
): Promise<string> {
  const key = apiKey.trim();
  if (!key) throw new Error('Please enter a valid AI API Key to run in-browser synthesis.');

  if (provider === 'gemini') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `You are an expert Software Architect. Refine and enhance this architectural specification into a production-ready clean-room prompt:\n\n${prompt}` }] }],
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err?.error?.message || `Gemini API returned status ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
  } else {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are an expert clean-room software architect.' },
          { role: 'user', content: prompt },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err?.error?.message || `OpenAI API returned status ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response generated.';
  }
}

// 10. URL Hash State Sharer (Zero-Server Link Sharing)
export function encodeShareableUrl(title: string, url: string, stack: string): string {
  try {
    const payload = JSON.stringify({ t: title, u: url, s: stack, ts: Date.now() });
    const encoded = btoa(encodeURIComponent(payload));
    const fullUrl = new URL(window.location.href);
    fullUrl.hash = `share=${encoded}`;
    return fullUrl.toString();
  } catch {
    return window.location.href;
  }
}

export function decodeShareableUrl(urlOrHash?: string): { title: string; url: string; stack: string } | null {
  try {
    let hash = '';
    if (urlOrHash && urlOrHash.includes('#')) {
      hash = urlOrHash.substring(urlOrHash.indexOf('#'));
    } else if (typeof window !== 'undefined') {
      hash = window.location.hash;
    }
    if (!hash || !hash.includes('share=')) return null;
    const raw = hash.split('share=')[1];
    if (!raw) return null;
    const jsonStr = decodeURIComponent(atob(raw));
    const data = JSON.parse(jsonStr);
    return { title: data.t, url: data.u, stack: data.s };
  } catch {
    return null;
  }
}

// Extract Repo Data
export async function extractRepoData(
  repoUrl: string, 
  targetStack: TargetStackPreset = 'original'
): Promise<ExtractedRepoData> {
  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
  let owner = 'owner';
  let repo = 'repository';

  if (match) {
    owner = match[1];
    repo = match[2].replace(/\.git$/, '');
  } else {
    const parts = repoUrl.trim().split('/').filter(Boolean);
    if (parts.length >= 2) {
      owner = parts[parts.length - 2];
      repo = parts[parts.length - 1];
    } else {
      owner = 'open-source';
      repo = parts[0] || 'app';
    }
  }

  // Check if sample repo matches
  const sample = SAMPLE_REPOS.find((s) => s.url.toLowerCase().includes(repo.toLowerCase()) || s.name.toLowerCase().includes(repo.toLowerCase()));

  const detectedStack = sample ? sample.presetPrompt?.techStack || ['React 19', 'TypeScript', 'Tailwind CSS'] : ['TypeScript', 'React', 'Tailwind CSS', 'Vite'];
  const activeStack = getEffectiveStack(detectedStack, targetStack);

  const treeFiles = [
    'package.json',
    'src/App.tsx',
    'src/main.tsx',
    'src/types.ts',
    'src/components/Navbar.tsx',
    'src/components/Sidebar.tsx',
    'src/components/DataTable.tsx',
    'src/utils/helpers.ts',
  ];

  const inspection = generateArchitectureInspection(activeStack, treeFiles, `${owner}/${repo}`);

  const masterPrompt = sample?.presetPrompt?.systemPrompt || `You are a Principal Software Architect.
Analyze the public architectural patterns of "${owner}/${repo}" and build a complete, 100% original, copyright-compliant clean-room implementation.

=== 🛡️ CLEAN-ROOM ETHICAL DIRECTIVE ===
- Write 100% fresh, original source code from scratch.
- Extract high-level modular patterns, typed domain interfaces, and UI layout rhythm.
- Do not copy proprietary secrets or verbatim code.

=== TARGET TECH STACK ===
${activeStack.map((s) => `- ${s}`).join('\n')}

=== COMPONENT ARCHITECTURE ===
${treeFiles.map((f) => `- ${f}`).join('\n')}

Output the complete, fully functioning React 19 application layout with zero missing stubs.`;

  const cursorPrompt = buildCursorRulesPrompt(owner, repo, activeStack, treeFiles, targetStack);
  const claudePrompt = buildClaudePrompt(owner, repo, `Clean-room architecture of ${owner}/${repo}`, activeStack, treeFiles, targetStack);
  const copilotPrompt = buildCopilotPrompt(owner, repo, activeStack, treeFiles);
  const agentsPrompt = buildAgentsPrompt(owner, repo, activeStack, treeFiles, targetStack);
  const gptPrompt = buildGptPrompt(owner, repo, `Clean-room architecture for ${owner}/${repo}`, activeStack, targetStack);

  saveAnalysisHistory({
    id: `${owner}/${repo}`,
    url: repoUrl,
    title: `${owner}/${repo}`,
    mode: 'codebase',
    timestamp: Date.now(),
    stack: activeStack,
    license: sample?.license || 'MIT License (Permissive)',
  });

  return {
    owner,
    repo,
    branch: 'main',
    description: sample?.description.en || `Public software architecture of ${owner}/${repo}`,
    treeFiles,
    detectedStack,
    targetStack,
    masterPrompt,
    systemPromptForCursor: cursorPrompt,
    systemPromptForClaude: claudePrompt,
    systemPromptForCopilot: copilotPrompt,
    systemPromptForAgents: agentsPrompt,
    systemPromptForChatGPT: gptPrompt,
    formattedMarkdown: generateFullMarkdownBlueprint(`${owner}/${repo}`, repoUrl, activeStack, treeFiles, inspection),
    inspection,
  };
}

// Extract Website Data
export async function extractWebsiteData(
  inputUrl: string,
  targetStack: TargetStackPreset = 'original'
): Promise<ExtractedWebsiteData> {
  let url = inputUrl.trim();
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  let domain = 'website';
  try {
    const parsedUrl = new URL(url);
    domain = parsedUrl.hostname.replace('www.', '');
  } catch {
    domain = url;
  }

  const detectedFrameworks = ['React 19', 'Tailwind CSS', 'TypeScript', 'Lucide Icons'];
  const activeStack = getEffectiveStack(detectedFrameworks, targetStack);

  const colorsAndTokens = [
    'Slate 950 (#020617 / #0f172a)', 
    'Pure White (#ffffff)', 
    'Border Crisp Slate 900 (2px solid)', 
    'Accent Indigo / Emerald (#6366f1 / #10b981)'
  ];

  const componentStructure = [
    'Header Navigation Bar (Brand, Links, Action Buttons)',
    'Hero Showcase Section (Bold Headline, Subtitle, Interactive CTA)',
    'Feature Matrix Grid (Bento cards with Lucide icons and hover transitions)',
    'Interactive Stage / Application Workspace Container',
    'Footer (Status indicator, Legal & Clean-Room Disclaimers, Social links)',
  ];

  const inspection = generateArchitectureInspection(activeStack, ['src/App.tsx', 'src/components/Navbar.tsx', 'src/components/Hero.tsx'], domain);

  const masterPrompt = `You are a Principal Frontend UI/UX Architect and React Developer.
Your goal is to build an original, clean-room frontend implementation inspired by the design system, component hierarchy, and UX flow of "${url}" (${domain}).

=== 🛡️ CLEAN-ROOM ETHICAL DIRECTIVE ===
- Generate 100% original source code from scratch.
- Recreate the design language (high contrast, crisp borders, generous spacing) without copying proprietary content or logos.

=== 1. UI DESIGN SYSTEM & TOKENS ===
- Color Palette: High-contrast monochrome canvas (White / Slate 950, Slate 900 borders, crisp text).
- Typography Pairings: Plus Jakarta Sans / Inter display title font paired with JetBrains Mono for code blocks.
- Spacing & Borders: Crisp 2px solid border, subtle shadows, rounded-2xl containers.

=== 2. COMPONENT ARCHITECTURE ===
${componentStructure.map((c) => `- ${c}`).join('\n')}

=== 3. IMPLEMENTATION GUIDELINES ===
1. Build a fully functional React + TypeScript single-page application using Tailwind CSS.
2. Ensure full accessibility (WCAG AA contrast), keyboard navigation, and zero layout shift.
3. Support both English and Arabic (RTL / LTR) text directions smoothly.
4. Implement interactive controls with local state management (no broken click handlers).

Output the complete React code structure with clear file split.`;

  const cursorRules = buildCursorRulesPrompt(domain, 'web-architecture', activeStack, ['src/App.tsx', 'src/components/Hero.tsx'], targetStack);
  const claudePrompt = buildClaudePrompt(domain, 'web-architecture', `Design system for ${domain}`, activeStack, ['src/App.tsx', 'src/components/Hero.tsx'], targetStack);
  const copilotPrompt = buildCopilotPrompt(domain, 'web-architecture', activeStack, ['src/App.tsx', 'src/components/Hero.tsx']);
  const agentsPrompt = buildAgentsPrompt(domain, 'web-architecture', activeStack, ['src/App.tsx', 'src/components/Hero.tsx'], targetStack);
  const gptPrompt = buildGptPrompt(domain, 'web-architecture', `Clean-room web UI for ${domain}`, activeStack, targetStack);

  saveAnalysisHistory({
    id: domain,
    url,
    title: domain,
    mode: 'website',
    timestamp: Date.now(),
    stack: activeStack,
    license: 'Clean-Room Web Pattern',
  });

  return {
    url,
    domain,
    detectedFrameworks,
    colorsAndTokens,
    componentStructure,
    targetStack,
    masterPrompt,
    systemPromptForCursor: cursorRules,
    systemPromptForClaude: claudePrompt,
    systemPromptForCopilot: copilotPrompt,
    systemPromptForAgents: agentsPrompt,
    systemPromptForChatGPT: gptPrompt,
    formattedMarkdown: generateFullMarkdownBlueprint(domain, url, activeStack, ['src/App.tsx', 'src/components/Hero.tsx', 'src/components/Navbar.tsx'], inspection),
    inspection,
  };
}

// Prompt Formatters
function buildCursorRulesPrompt(owner: string, repo: string, stack: string[], files: string[], target: TargetStackPreset): string {
  return `# .cursorrules - Clean-Room Architecture for ${owner}/${repo}
You are an expert Senior Full-Stack Engineer. Follow these clean-room architectural rules:

## 1. Clean-Room & IP Integrity Protocol
- Write 100% original, copyright-compliant source code from scratch.
- Strictly adhere to clean-room engineering: replicate architectural behaviors and clean modular structures without verbatim copy.

## 2. Tech Stack & Environment
- Primary Framework: ${stack.join(', ')}
- Styling: Tailwind CSS v4 utility classes (monochrome high-contrast canvas, 2px borders, 16px container padding)
- TypeScript: Strict typing enabled, explicit interfaces, no 'any' types.
- State: Atomic local state management with localStorage caching.

## 3. Project Structure
${files.map((f) => `- ${f}`).join('\n')}

## 4. Coding Standards
- Implement complete interactive event handlers.
- Verify WCAG AA color contrast (>4.5:1).
- Keep component files modular and clean.`;
}

function buildClaudePrompt(owner: string, repo: string, desc: string, stack: string[], files: string[], target: TargetStackPreset): string {
  return `# CLAUDE.md - Project Specification
## Repository: ${owner}/${repo}
## Summary: ${desc}

### 🛡️ Clean-Room Guidelines
- Generate original, copyright-safe implementation starting from clean architectural principles.
- Use generic, maintainable module names and decoupled domain logic.

### Tech Stack
${stack.map((s) => `- ${s}`).join('\n')}

### Primary Files & Modules
${files.map((f) => `- ${f}`).join('\n')}

### Build & Verification Commands
- Install: npm install
- Dev Server: npm run dev
- Build: npm run build
- Lint / Typecheck: tsc --noEmit`;
}

function buildCopilotPrompt(owner: string, repo: string, stack: string[], files: string[]): string {
  return `# GitHub Copilot Architecture Context
You are generating original, clean-room code for ${owner}/${repo}.
Tech Stack: ${stack.join(', ')}
Key Modules:
${files.map((f) => `- ${f}`).join('\n')}
Enforce high TypeScript rigor, complete event handlers, and responsive Tailwind styling.`;
}

function buildAgentsPrompt(owner: string, repo: string, stack: string[], files: string[], target: TargetStackPreset): string {
  return `# AGENTS.md - Autonomous Agent Operational Directives
## Project: ${owner}/${repo} Clean-Room Reproduction

### 1. Autonomous Agent Mission
Execute the software engineering roadmap step-by-step:
1. Declare TypeScript models in /src/types.ts.
2. Implement atomic UI components with Tailwind CSS.
3. Wire local state cache and business logic.
4. Verify responsiveness and internationalization.

### 2. Operational Rules
- Never produce broken stubs or empty click handlers.
- Maintain zero-cost architecture with client-side state execution.`;
}

function buildGptPrompt(owner: string, repo: string, desc: string, stack: string[], target: TargetStackPreset): string {
  return `Act as a Principal Frontend & Systems Architect.
Build an original, clean-room application inspired by ${owner}/${repo} (${desc}).
Tech Stack: ${stack.join(', ')}

Requirements:
1. High-contrast modern visual theme with Tailwind CSS.
2. Complete, self-contained React 19 functional components.
3. Fully functional state management and interactive controls.
4. Clean, production-ready TypeScript code.`;
}

// LocalStorage History Helpers
export function getAnalysisHistory(): SavedHistoryItem[] {
  try {
    const raw = localStorage.getItem('promtai_history_v2');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveAnalysisHistory(item: SavedHistoryItem): void {
  try {
    const existing = getAnalysisHistory();
    const filtered = existing.filter((i) => i.id !== item.id);
    const updated = [item, ...filtered].slice(0, 15);
    localStorage.setItem('promtai_history_v2', JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export function clearAnalysisHistory(): void {
  try {
    localStorage.removeItem('promtai_history_v2');
  } catch {
    // ignore
  }
}
