export type ModeType = 'codebase' | 'website' | 'gallery' | 'screenshot' | 'compare' | 'community' | 'skills' | 'canvas';

export type AISkillCategory = 
  | 'search-web' 
  | 'coding-refactor' 
  | 'devops-cloud' 
  | 'database-sql' 
  | 'security-cleanroom' 
  | 'data-analytics' 
  | 'architecture-api' 
  | 'testing-qa' 
  | 'automation-workflow' 
  | 'vision-multimodal';

export interface AISkillParameter {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'array' | 'object';
  description: string;
  required: boolean;
  default?: any;
}

export interface AISkillSpec {
  id: string;
  name: string; // e.g. "web-search-grounding"
  displayName: string;
  category: AISkillCategory;
  description: {
    en: string;
    ar: string;
  };
  triggers: string[];
  parameters: AISkillParameter[];
  instructions: string[];
  constraints: string[];
  codeSnippet: {
    language: 'typescript' | 'python' | 'bash' | 'json';
    code: string;
  };
  testCases?: Array<{
    input: Record<string, any>;
    expectedOutput: string;
  }>;
  rawSkillMarkdown: string;
  jsonSchemaDefinition: string;
  sourceUrl?: string;
  tags: string[];
}

export type LanguageType = 'en' | 'ar';

export type ThemeType = 'light' | 'dark' | 'system';

export type DeviceType = 'phone' | 'tablet' | 'desktop';

export type PromptVerbosityLevel = 'concise' | 'balanced' | 'detailed' | 'exhaustive';

export type TargetAIPlatform = 'Cursor' | 'Claude-3.5' | 'v0' | 'Copilot' | 'Windsurf';

export interface PromptBoilerplate {
  id: string; // Unique slug for URL (e.g., 'nextjs-15-tailwind-shadcn-v0')
  title: string; // SEO Optimized Title
  targetAI: TargetAIPlatform;
  sourceStack: {
    framework: string; // e.g., Next.js 15, Laravel, Flutter
    uiLibrary?: string; // e.g., Tailwind, Material UI, Shadcn
    stateManagement?: string; // e.g., Zustand, Redux, Context
  };
  author: {
    username: string;
    githubUrl?: string;
  };
  metrics: {
    views: number;
    copies: number;
    stars: number;
  };
  generatedArchitectureMarkdown: string; // The structural system prompt
  seoMetadata: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  createdAt: string;
}

export type TargetStackPreset = 
  | 'original' 
  | 'react19-tailwind' 
  | 'nextjs-approuter' 
  | 'vite-spa' 
  | 'fullstack-node';

export type RuleTabType = 
  | 'cursor' 
  | 'claude' 
  | 'copilot' 
  | 'agents' 
  | 'chunks'
  | 'agentplan'
  | 'diagram'
  | 'types'
  | 'health'
  | 'refine'
  | 'gpt' 
  | 'inspector' 
  | 'cleanroom' 
  | 'markdown';

export type LegalModalType = 
  | 'about' 
  | 'privacy' 
  | 'terms' 
  | 'disclaimer' 
  | 'license' 
  | 'cleanroom'
  | 'faq' 
  | 'sitemap'
  | 'guide'
  | 'hostinger' 
  | 'bolt'
  | 'features'
  | 'history'
  | 'extension'
  | 'sandbox'
  | 'install-app'
  | 'run-local'
  | 'quick-settings'
  | null;

export interface SampleRepo {
  id: string;
  name: string;
  url: string;
  tagline: string;
  description: {
    en: string;
    ar: string;
  };
  stars: string;
  language: string;
  category: 'saas' | 'framework' | 'ai' | 'developer' | 'fullstack';
  badge?: string;
  license: string;
  designHighlights: string[];
  presetPrompt?: {
    techStack: string[];
    structureSummary: string;
    systemPrompt: string;
  };
}

export interface DesignTokenInfo {
  name: string;
  value: string;
  type: 'color' | 'font' | 'radius' | 'spacing';
  contrastRatio?: string;
  wcagStatus?: 'AAA' | 'AA' | 'Pass';
}

export interface HealthAuditItem {
  package: string;
  status: 'critical' | 'warning' | 'optimal';
  reason: string;
  suggestion: string;
  savingsEstimate?: string;
}

export interface HealthAuditReport {
  score: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  items: HealthAuditItem[];
  bundleEstimateKb: number;
  modernizedSavingsPercent: number;
}

export interface AgentPhaseStep {
  id: string;
  phaseName: string;
  goal: string;
  tasks: string[];
  acceptanceCriteria: string[];
}

export interface ArchitectureDiagramNode {
  id: string;
  label: string;
  category: 'client' | 'routing' | 'state' | 'service' | 'db';
  details: string;
}

export interface ArchitectureDiagramEdge {
  from: string;
  to: string;
  label: string;
}

export interface ArchitectureDiagramData {
  nodes: ArchitectureDiagramNode[];
  edges: ArchitectureDiagramEdge[];
  mermaidCode: string;
}

export interface TypescriptSchemaExport {
  domainInterfaces: string;
  zodSchemas: string;
  apiEndpoints: string;
  rawTypeScript: string;
}

export interface MicroContextChunk {
  id: string;
  stepNumber: number;
  totalSteps: number;
  phaseKey: 'core' | 'contracts' | 'state' | 'features' | 'harness';
  phaseTitle: {
    en: string;
    ar: string;
  };
  phaseSubtitle: {
    en: string;
    ar: string;
  };
  purpose: {
    en: string;
    ar: string;
  };
  estimatedTokens: number;
  targetModule?: string;
  submodules?: string[];
  prompt: string;
}

export interface MonorepoStructure {
  isMonorepo: boolean;
  monorepoTool?: 'Turborepo' | 'Nx' | 'pnpm Workspaces' | 'Lerna' | 'Multi-Package';
  packages: Array<{ name: string; path: string; role: string }>;
  apps: Array<{ name: string; path: string; role: string }>;
}

export interface ArchitectureInspection {
  designTokens: DesignTokenInfo[];
  componentTree: string[];
  apiRoutes: string[];
  accessibilityScore: number;
  wcagNotes: string[];
  cleanRoomVerified: boolean;
  licenseSummary: {
    name: string;
    isPermissive: boolean;
    recommendation: string;
  };
  healthAudit: HealthAuditReport;
  agentPlan: AgentPhaseStep[];
  diagramData: ArchitectureDiagramData;
  schemaExport: TypescriptSchemaExport;
  microChunks?: MicroContextChunk[];
  monorepoInfo?: MonorepoStructure;
}

export interface ExtractedRepoData {
  owner: string;
  repo: string;
  branch: string;
  description: string;
  starsCount?: number;
  forksCount?: number;
  openIssues?: number;
  defaultBranch?: string;
  license?: string;
  topics?: string[];
  treeFiles: string[];
  packageJson?: {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
    scripts?: Record<string, string>;
    name?: string;
    version?: string;
  };
  readmeContent?: string;
  detectedStack: string[];
  targetStack: TargetStackPreset;
  masterPrompt: string;
  systemPromptForCursor: string;
  systemPromptForClaude: string;
  systemPromptForCopilot: string;
  systemPromptForAgents: string;
  systemPromptForChatGPT: string;
  formattedMarkdown: string;
  inspection: ArchitectureInspection;
}

export interface ExtractedWebsiteData {
  url: string;
  domain: string;
  detectedFrameworks: string[];
  colorsAndTokens: string[];
  componentStructure: string[];
  targetStack: TargetStackPreset;
  masterPrompt: string;
  systemPromptForCursor: string;
  systemPromptForClaude: string;
  systemPromptForCopilot: string;
  systemPromptForAgents: string;
  systemPromptForChatGPT: string;
  formattedMarkdown: string;
  inspection: ArchitectureInspection;
}

export interface SavedHistoryItem {
  id: string;
  url: string;
  title: string;
  mode: ModeType;
  timestamp: number;
  stack: string[];
  license?: string;
}

export interface ComparisonResult {
  sourceA: {
    title: string;
    url: string;
    stack: string[];
    strengths: string[];
    weaknesses: string[];
    bundleWeight: string;
    architectureType: string;
  };
  sourceB: {
    title: string;
    url: string;
    stack: string[];
    strengths: string[];
    weaknesses: string[];
    bundleWeight: string;
    architectureType: string;
  };
  hybridRecommendation: {
    recommendedStack: string[];
    summary: string;
    whyThisHybrid: string;
  };
  hybridPrompt: string;
}

export interface WorkflowPort {
  id: string;
  name: string;
  type: 'text' | 'code' | 'schema' | 'json' | 'embeddings' | 'sql' | 'ast' | 'token';
  description?: string;
}

export interface AgentWorkflowNode {
  id: string;
  skillId: string;
  name: string;
  displayName: string;
  category: AISkillCategory;
  x: number;
  y: number;
  inputs: WorkflowPort[];
  outputs: WorkflowPort[];
  config?: Record<string, any>;
  status?: 'idle' | 'running' | 'completed' | 'error';
  executionOutput?: string;
  executionTimeMs?: number;
}

export interface AgentWorkflowEdge {
  id: string;
  fromNodeId: string;
  fromPortId: string;
  toNodeId: string;
  toPortId: string;
  label?: string;
}

export interface AgentWorkflowDAG {
  id: string;
  title: string;
  description: string;
  nodes: AgentWorkflowNode[];
  edges: AgentWorkflowEdge[];
  targetFramework: 'crewai' | 'langchain' | 'autogen' | 'openai-swarm' | 'skill-markdown';
}
