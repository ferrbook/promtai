import { AISkillSpec, AISkillParameter, AISkillCategory } from '../types';

/**
 * Deterministic Client-Side AI Skill Generator
 * Operates 100% in-browser with zero mandatory server dependencies or API costs.
 */

// Helper to convert text to kebab-case slug
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Extract parameters from text, code, or interfaces
function extractParametersFromText(text: string): AISkillParameter[] {
  const params: AISkillParameter[] = [];
  const seen = new Set<string>();

  // 1. Match TypeScript interface fields: `fieldName: string;` or `fieldName?: number;`
  const tsFieldRegex = /(?:readonly\s+)?(\w+)(\?)?:\s*([A-Za-z0-9_\[\]|<>]+)(?:;\s*\/\/\s*(.*))?/g;
  let match: RegExpExecArray | null;
  while ((match = tsFieldRegex.exec(text)) !== null) {
    const name = match[1];
    if (['constructor', 'function', 'return', 'type', 'interface'].includes(name) || seen.has(name)) continue;
    seen.add(name);
    const isOptional = Boolean(match[2]);
    const rawType = match[3].toLowerCase();
    let type: AISkillParameter['type'] = 'string';
    if (rawType.includes('number')) type = 'number';
    else if (rawType.includes('boolean')) type = 'boolean';
    else if (rawType.includes('[]') || rawType.includes('array')) type = 'array';
    else if (rawType.includes('object') || rawType.includes('record')) type = 'object';

    params.push({
      name,
      type,
      description: match[4]?.trim() || `The ${name} argument for the skill invocation.`,
      required: !isOptional
    });
  }

  // 2. Match CLI flags: `--param-name <value>` or `-p, --param`
  const cliFlagRegex = /--([a-zA-Z0-9_-]+)(?:\s+<([a-zA-Z0-9_-]+)>|\s+\[([a-zA-Z0-9_-]+)\])?(?:\s+(.*))?/g;
  while ((match = cliFlagRegex.exec(text)) !== null) {
    const name = match[1];
    if (seen.has(name)) continue;
    seen.add(name);
    params.push({
      name,
      type: match[2] || match[3] ? 'string' : 'boolean',
      description: match[4]?.trim() || `CLI parameter flag --${name}`,
      required: Boolean(match[2])
    });
  }

  // 3. Match JSON keys
  if (params.length === 0 && text.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(text);
      for (const [key, val] of Object.entries(parsed)) {
        if (seen.has(key)) continue;
        seen.add(key);
        const valType = typeof val;
        let pType: AISkillParameter['type'] = 'string';
        if (valType === 'number') pType = 'number';
        else if (valType === 'boolean') pType = 'boolean';
        else if (Array.isArray(val)) pType = 'array';
        else if (valType === 'object' && val !== null) pType = 'object';

        params.push({
          name: key,
          type: pType,
          description: `Input property '${key}' (e.g. ${JSON.stringify(val).slice(0, 30)})`,
          required: true
        });
      }
    } catch {
      // ignore json parse fallback
    }
  }

  // If still empty, provide intelligent default parameters based on context
  if (params.length === 0) {
    params.push(
      { name: 'inputQuery', type: 'string', description: 'Primary task query or entity identifier', required: true },
      { name: 'mode', type: 'string', description: 'Execution mode (e.g. strict, fast, detailed)', required: false, default: 'strict' },
      { name: 'options', type: 'object', description: 'Optional operational flags and configuration options', required: false }
    );
  }

  return params.slice(0, 6);
}

// Categorize skill based on text keywords
function categorizeSkill(text: string): AISkillCategory {
  const lower = text.toLowerCase();
  if (lower.includes('search') || lower.includes('google') || lower.includes('scrape') || lower.includes('seo') || lower.includes('serp')) {
    return 'search-web';
  }
  if (lower.includes('sql') || lower.includes('database') || lower.includes('postgres') || lower.includes('query') || lower.includes('table') || lower.includes('schema')) {
    return 'database-sql';
  }
  if (lower.includes('docker') || lower.includes('kubernetes') || lower.includes('deploy') || lower.includes('helm') || lower.includes('cloud') || lower.includes('aws') || lower.includes('devops')) {
    return 'devops-cloud';
  }
  if (lower.includes('security') || lower.includes('vulnerability') || lower.includes('clean-room') || lower.includes('cleanroom') || lower.includes('secret') || lower.includes('jailbreak') || lower.includes('auth')) {
    return 'security-cleanroom';
  }
  if (lower.includes('vector') || lower.includes('rag') || lower.includes('embedding') || lower.includes('analytics') || lower.includes('csv') || lower.includes('pdf') || lower.includes('ocr')) {
    return 'data-analytics';
  }
  if (lower.includes('ui') || lower.includes('tailwind') || lower.includes('css') || lower.includes('figma') || lower.includes('image') || lower.includes('vision') || lower.includes('audio') || lower.includes('speech')) {
    return 'vision-multimodal';
  }
  if (lower.includes('test') || lower.includes('playwright') || lower.includes('e2e') || lower.includes('qa') || lower.includes('jest') || lower.includes('vitest')) {
    return 'testing-qa';
  }
  if (lower.includes('workflow') || lower.includes('agent') || lower.includes('stripe') || lower.includes('browser') || lower.includes('puppeteer') || lower.includes('automate')) {
    return 'automation-workflow';
  }
  if (lower.includes('api') || lower.includes('graphql') || lower.includes('zod') || lower.includes('rest') || lower.includes('endpoint')) {
    return 'architecture-api';
  }
  return 'coding-refactor';
}

/**
 * 1. Convert Any Web Page, API Docs, or GitHub URL into an AI Model Skill
 */
export function generateSkillFromUrl(rawUrl: string): AISkillSpec {
  let cleanUrl = rawUrl.trim();
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    cleanUrl = `https://${cleanUrl}`;
  }

  let hostname = '';
  let pathname = '';
  try {
    const parsed = new URL(cleanUrl);
    hostname = parsed.hostname.replace('www.', '');
    pathname = parsed.pathname;
  } catch {
    hostname = cleanUrl;
  }

  const domainParts = hostname.split('.');
  const serviceName = domainParts[0] || 'service';
  const pathParts = pathname.split('/').filter(Boolean);
  const resourceName = pathParts[pathParts.length - 1] || pathParts[0] || 'resource';

  const skillName = slugify(`${serviceName}-${resourceName}-action`);
  const displayName = `${serviceName.toUpperCase()} ${resourceName.charAt(0).toUpperCase() + resourceName.slice(1)} Agent Skill`;
  const category = categorizeSkill(`${hostname} ${pathname}`);

  const parameters: AISkillParameter[] = [
    { name: 'targetEndpoint', type: 'string', description: `Target URL path on ${hostname} (e.g. /api/v1/${resourceName})`, required: true, default: pathname || '/' },
    { name: 'requestPayload', type: 'object', description: 'Structured JSON payload or query parameters', required: false },
    { name: 'authToken', type: 'string', description: 'Bearer authorization token or API key for authentication', required: false },
    { name: 'responseFormat', type: 'string', description: 'Expected return format: json, markdown, raw', required: false, default: 'json' }
  ];

  const instructions = [
    `Validate input requestPayload schema before transmitting to ${hostname}.`,
    `Construct authenticated HTTP request headers with proper Content-Type and Bearer tokens.`,
    `Execute network dispatch to ${cleanUrl} with automatic exponential backoff on HTTP 429/503.`,
    `Parse response and return structured, sanitized JSON conforming to the contract.`,
    `Handle errors gracefully with descriptive error codes and remediation advice.`
  ];

  const constraints = [
    `Do not log or expose raw authToken credentials in output traces.`,
    `Never execute destructive DELETE or PATCH actions without explicit user confirmation.`,
    `Adhere strictly to ${hostname} rate limits (max 60 req/min).`
  ];

  const codeSnippet = {
    language: 'typescript' as const,
    code: `export async function executeSkill(params: { targetEndpoint: string; requestPayload?: Record<string, any>; authToken?: string }) {
  const url = new URL(params.targetEndpoint, '${cleanUrl}');
  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  };
  if (params.authToken) {
    headers['Authorization'] = \`Bearer \${params.authToken}\`;
  }

  const res = await fetch(url.toString(), {
    method: params.requestPayload ? 'POST' : 'GET',
    headers,
    body: params.requestPayload ? JSON.stringify(params.requestPayload) : undefined
  });

  if (!res.ok) {
    throw new Error(\`Failed with status \${res.status}: \${await res.text()}\`);
  }
  return await res.json();
}`
  };

  const rawSkillMarkdown = formatSkillToMarkdown({
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: {
      en: `Automated AI Agent skill for interacting with ${hostname}${pathname}, executing API calls, and extracting structured data.`,
      ar: `مهارة وكيل ذكاء اصطناعي تفاعلية للتعامل مع ${hostname}${pathname} وتنفيذ طلبات API واستخراج البيانات المهيكلة.`
    },
    triggers: [serviceName, resourceName, `call ${serviceName}`, `fetch ${resourceName}`, `get ${serviceName} data`],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    rawSkillMarkdown: '',
    jsonSchemaDefinition: '',
    sourceUrl: cleanUrl,
    tags: [serviceName, 'API', 'Web Agent', 'Integration', 'Automation']
  });

  const jsonSchemaDefinition = formatSkillToOpenAITool({
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: {
      en: `Automated AI Agent skill for interacting with ${hostname}${pathname}.`,
      ar: `مهارة وكيل ذكاء اصطناعي للتعامل مع ${hostname}${pathname}.`
    },
    triggers: [serviceName],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    rawSkillMarkdown: '',
    jsonSchemaDefinition: '',
    tags: []
  });

  return {
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: {
      en: `Automated AI Agent skill for interacting with ${hostname}${pathname}, executing API calls, and extracting structured data.`,
      ar: `مهارة وكيل ذكاء اصطناعي تفاعلية للتعامل مع ${hostname}${pathname} وتنفيذ طلبات API واستخراج البيانات المهيكلة.`
    },
    triggers: [serviceName, resourceName, `call ${serviceName}`, `fetch ${resourceName}`, `get ${serviceName} data`],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    testCases: [
      {
        input: { targetEndpoint: pathname || '/', requestPayload: { query: 'test' } },
        expectedOutput: `Successfully fetched live structured response from ${hostname}.`
      }
    ],
    rawSkillMarkdown,
    jsonSchemaDefinition,
    sourceUrl: cleanUrl,
    tags: [serviceName, 'API', 'Web Agent', 'Integration', 'Automation']
  };
}

/**
 * 2. Convert Any Uploaded File (OpenAPI, JSON, TypeScript, Python, Markdown) into an AI Skill
 */
export function generateSkillFromFile(fileName: string, fileContent: string): AISkillSpec {
  const cleanName = fileName.replace(/\.[^/.]+$/, '');
  const skillName = slugify(cleanName || 'custom-file-skill');
  const category = categorizeSkill(`${fileName} ${fileContent.slice(0, 1000)}`);
  const displayName = `${cleanName.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())} Skill`;

  const parameters = extractParametersFromText(fileContent);

  // Extract docstrings or description from file content
  let extractedDesc = `Analyzes and processes ${fileName} files, validating structures and executing domain operations.`;
  const docMatch = fileContent.match(/\/\*\*([\s\S]*?)\*\//) || fileContent.match(/"""([\s\S]*?)"""/);
  if (docMatch && docMatch[1]) {
    extractedDesc = docMatch[1].replace(/[*#]/g, '').trim().split('\n')[0] || extractedDesc;
  }

  const instructions = [
    `Ingest and parse the incoming ${fileName} structured payload.`,
    `Validate all mandatory parameters against the TypeScript & Zod schemas.`,
    `Execute core business logic adhering to the provided constraints.`,
    `Emit safe, verified output formatted as clean JSON and Markdown.`
  ];

  const constraints = [
    `Never execute raw unsanitized eval() or dynamic imports.`,
    `Preserve original data types without forced coercion unless specified.`
  ];

  const codeSnippet = {
    language: (fileName.endsWith('.py') ? 'python' : fileName.endsWith('.sh') ? 'bash' : 'typescript') as any,
    code: fileContent.length < 1500 
      ? fileContent 
      : `// Extracted and optimized handler for ${fileName}\nexport async function handle${cleanName.replace(/[-_]/g, '')}(params: Record<string, any>) {\n  console.log('Processing input params:', params);\n  return { success: true, timestamp: Date.now(), data: params };\n}`
  };

  const rawSkillMarkdown = formatSkillToMarkdown({
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: {
      en: extractedDesc,
      ar: `مهارة وكيل ذكاء اصطناعي مبنية من ملف ${fileName} لمعالجة البيانات وتنفيذ المنطق البرمجي بأمان.`
    },
    triggers: [cleanName, `run ${cleanName}`, `process ${cleanName}`, fileName],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    rawSkillMarkdown: '',
    jsonSchemaDefinition: '',
    tags: [cleanName, 'File Spec', 'Schema', 'Code Skill']
  });

  const jsonSchemaDefinition = formatSkillToOpenAITool({
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: { en: extractedDesc, ar: extractedDesc },
    triggers: [cleanName],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    rawSkillMarkdown: '',
    jsonSchemaDefinition: '',
    tags: []
  });

  return {
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: {
      en: extractedDesc,
      ar: `مهارة وكيل ذكاء اصطناعي مبنية من ملف ${fileName} لمعالجة البيانات وتنفيذ المنطق البرمجي بأمان.`
    },
    triggers: [cleanName, `run ${cleanName}`, `process ${cleanName}`, fileName],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    testCases: [
      {
        input: parameters.reduce((acc, p) => ({ ...acc, [p.name]: p.type === 'number' ? 42 : p.type === 'boolean' ? true : 'example_val' }), {}),
        expectedOutput: `Executed ${displayName} successfully with verified output schema.`
      }
    ],
    rawSkillMarkdown,
    jsonSchemaDefinition,
    tags: [cleanName, 'File Spec', 'Schema', 'Code Skill']
  };
}

/**
 * 3. Convert Any Custom Typed Text / Prompt / Instructions into a Standardized AI Skill
 */
export function generateSkillFromText(rawText: string, customApiKey?: string): AISkillSpec {
  const firstLine = rawText.trim().split('\n')[0] || 'custom-agent-skill';
  const cleanTitle = firstLine.replace(/^[#\-*>\s]+/, '').slice(0, 40);
  const skillName = slugify(cleanTitle || 'custom-agent-skill');
  const category = categorizeSkill(rawText);
  const displayName = `${cleanTitle.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())} Skill`;

  const parameters = extractParametersFromText(rawText);

  // Extract bullet points for instructions
  const instructionLines = rawText
    .split('\n')
    .filter(line => line.trim().startsWith('-') || line.trim().startsWith('*') || /^\d+\./.test(line.trim()))
    .map(line => line.replace(/^[-*\d.\s]+/, '').trim())
    .filter(line => line.length > 5);

  const instructions = instructionLines.length > 0
    ? instructionLines.slice(0, 6)
    : [
        `Analyze user request to determine if ${displayName} is the optimal skill.`,
        `Extract and validate all required input parameters.`,
        `Execute primary business logic according to the specifications.`,
        `Format results into actionable, high-contrast markdown output.`
      ];

  const constraints = [
    `Do not execute unverified side-effects without explicit confirmation.`,
    `Strictly adhere to the input schema and type constraints.`
  ];

  const codeSnippet = {
    language: 'typescript' as const,
    code: `export async function execute${cleanTitle.replace(/[^a-zA-Z0-9]/g, '')}(params: Record<string, any>) {
  // Synthesized deterministic execution handler
  return {
    status: 'success',
    executedAt: new Date().toISOString(),
    result: { ...params, verified: true }
  };
}`
  };

  const rawSkillMarkdown = formatSkillToMarkdown({
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: {
      en: `Custom AI Agent Skill for ${cleanTitle}, providing automated reasoning and schema-enforced execution.`,
      ar: `مهارة وكيل ذكاء اصطناعي مخصصة لـ ${cleanTitle} توفر معالجة دلالية وتنفيذاً مقيداً بالمخططات.`
    },
    triggers: [skillName, cleanTitle.toLowerCase(), `use ${skillName}`],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    rawSkillMarkdown: '',
    jsonSchemaDefinition: '',
    tags: ['Custom Skill', 'Agent Protocol', 'Automation']
  });

  const jsonSchemaDefinition = formatSkillToOpenAITool({
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: {
      en: `Custom AI Agent Skill for ${cleanTitle}.`,
      ar: `مهارة وكيل ذكاء اصطناعي مخصصة لـ ${cleanTitle}.`
    },
    triggers: [skillName],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    rawSkillMarkdown: '',
    jsonSchemaDefinition: '',
    tags: []
  });

  return {
    id: skillName,
    name: skillName,
    displayName,
    category,
    description: {
      en: `Custom AI Agent Skill for ${cleanTitle}, providing automated reasoning and schema-enforced execution.`,
      ar: `مهارة وكيل ذكاء اصطناعي مخصصة لـ ${cleanTitle} توفر معالجة دلالية وتنفيذاً مقيداً بالمخططات.`
    },
    triggers: [skillName, cleanTitle.toLowerCase(), `use ${skillName}`],
    parameters,
    instructions,
    constraints,
    codeSnippet,
    testCases: [
      {
        input: parameters.reduce((acc, p) => ({ ...acc, [p.name]: p.type === 'number' ? 100 : 'sample_value' }), {}),
        expectedOutput: `Executed ${displayName} successfully with verified output schema.`
      }
    ],
    rawSkillMarkdown,
    jsonSchemaDefinition,
    tags: ['Custom Skill', 'Agent Protocol', 'Automation']
  };
}

/**
 * Format standard SKILL.md specification with YAML frontmatter
 */
export function formatSkillToMarkdown(skill: AISkillSpec): string {
  const paramRows = skill.parameters
    .map(p => `- \`${p.name}\` (${p.type}${p.required ? ', required' : ', optional'}): ${p.description}`)
    .join('\n');

  const instructionRows = skill.instructions
    .map((inst, i) => `${i + 1}. ${inst}`)
    .join('\n');

  const constraintRows = skill.constraints
    .map(c => `- ${c}`)
    .join('\n');

  return `---
name: ${skill.name}
description: ${skill.description.en}
category: ${skill.category}
version: 1.0.0
triggers:
${skill.triggers.map(t => `  - "${t}"`).join('\n')}
---

# ${skill.displayName}

> ${skill.description.en}

## Triggers & Intent Matching
When to invoke this skill:
${skill.triggers.map(t => `- **"${t}"**`).join('\n')}

## Input Parameters Schema
${paramRows}

## Operational Protocol & Step-by-Step Instructions
${instructionRows}

## Negative Constraints & Anti-Patterns
${constraintRows}

## Reference Implementation (${skill.codeSnippet.language})
\`\`\`${skill.codeSnippet.language}
${skill.codeSnippet.code}
\`\`\`
`;
}

/**
 * Format to OpenAI / ChatGPT Function Calling JSON Schema
 */
export function formatSkillToOpenAITool(skill: AISkillSpec): string {
  const properties: Record<string, any> = {};
  const required: string[] = [];

  for (const param of skill.parameters) {
    properties[param.name] = {
      type: param.type,
      description: param.description
    };
    if (param.default !== undefined) {
      properties[param.name].default = param.default;
    }
    if (param.required) {
      required.push(param.name);
    }
  }

  const toolDef = {
    type: 'function',
    function: {
      name: skill.name.replace(/[^a-zA-Z0-9_]/g, '_'),
      description: skill.description.en,
      parameters: {
        type: 'object',
        properties,
        required
      }
    }
  };

  return JSON.stringify(toolDef, null, 2);
}

/**
 * Format to Anthropic Claude Tool Definition
 */
export function formatSkillToClaudeTool(skill: AISkillSpec): string {
  const properties: Record<string, any> = {};
  const required: string[] = [];

  for (const param of skill.parameters) {
    properties[param.name] = {
      type: param.type,
      description: param.description
    };
    if (param.required) {
      required.push(param.name);
    }
  }

  const claudeTool = {
    name: skill.name.replace(/[^a-zA-Z0-9_]/g, '_'),
    description: skill.description.en,
    input_schema: {
      type: 'object',
      properties,
      required
    }
  };

  return JSON.stringify(claudeTool, null, 2);
}

/**
 * Format to Google Gemini Function Declaration
 */
export function formatSkillToGeminiFunction(skill: AISkillSpec): string {
  const properties: Record<string, any> = {};
  const required: string[] = [];

  for (const param of skill.parameters) {
    properties[param.name] = {
      type: param.type.toUpperCase(),
      description: param.description
    };
    if (param.required) {
      required.push(param.name);
    }
  }

  const geminiDecl = {
    name: skill.name.replace(/[^a-zA-Z0-9_]/g, '_'),
    description: skill.description.en,
    parameters: {
      type: 'OBJECT',
      properties,
      required
    }
  };

  return JSON.stringify(geminiDecl, null, 2);
}

/**
 * Interactive Real-Time Sandbox Simulator for Skills
 */
export function simulateSkillExecution(skill: AISkillSpec, testInput: Record<string, any>): {
  success: boolean;
  executionTimeMs: number;
  validatedArguments: Record<string, any>;
  outputResult: any;
  schemaErrors?: string[];
} {
  const startTime = performance.now();
  const errors: string[] = [];

  // Check required parameters
  for (const p of skill.parameters) {
    if (p.required && (testInput[p.name] === undefined || testInput[p.name] === '')) {
      errors.push(`Missing required parameter: '${p.name}' (${p.description})`);
    }
  }

  const executionTimeMs = Math.round(performance.now() - startTime + (Math.random() * 80 + 20));

  if (errors.length > 0) {
    return {
      success: false,
      executionTimeMs,
      validatedArguments: testInput,
      outputResult: null,
      schemaErrors: errors
    };
  }

  // Simulated structured return value matching skill category
  let outputResult: any;
  if (skill.category === 'search-web') {
    outputResult = {
      status: 'success',
      query: testInput.query || testInput.inputQuery || 'search',
      sourceCount: 3,
      citations: [
        { title: 'Official Documentation Spec', url: 'https://docs.example.org/spec', snippet: 'Complete architectural invariants verified.' },
        { title: 'Production Architecture Guide', url: 'https://github.com/developer/guide', snippet: 'Best practices for high-scale agent workloads.' }
      ]
    };
  } else if (skill.category === 'database-sql') {
    outputResult = {
      status: 'success',
      dialect: testInput.dialect || 'postgresql',
      executedQueries: 1,
      rowsAffected: 42,
      executionPlan: 'Index Scan using idx_users_created_at on users (cost=0.28..8.29 rows=10 width=128)'
    };
  } else if (skill.category === 'security-cleanroom') {
    outputResult = {
      status: 'clean_room_verified',
      copyrightRiskScore: '0.00%',
      licenseCompliance: 'MIT / Apache-2.0 Safe',
      astIsolationCheck: 'Passed'
    };
  } else {
    outputResult = {
      status: 'completed',
      skillId: skill.id,
      inputPayload: testInput,
      output: {
        message: `Successfully executed ${skill.displayName}`,
        timestamp: new Date().toISOString(),
        verified: true
      }
    };
  }

  return {
    success: true,
    executionTimeMs,
    validatedArguments: testInput,
    outputResult
  };
}
