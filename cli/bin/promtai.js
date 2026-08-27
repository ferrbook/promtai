#!/usr/bin/env node

/**
 * promtai-cli - Clean-Room Reverse Engineering & AI Prompt Architecture CLI
 * Generates `promtai-blueprint.md` locally and instantly from any codebase.
 * 
 * Usage:
 *   $ npm install -g promtai-cli
 *   $ cd my-project
 *   $ promtai .
 */

const fs = require('fs');
const path = require('path');

// ANSI Terminal Colors
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  red: '\x1b[31m',
  gray: '\x1b[90m',
};

const IGNORED_DIRS = new Set([
  'node_modules',
  '.git',
  '.svn',
  '.hg',
  'dist',
  'build',
  'out',
  '.next',
  '.nuxt',
  '.output',
  '.cache',
  'coverage',
  '.turbo',
  '.vercel',
  '.idea',
  '.vscode',
  'vendor',
  '__pycache__',
  'target',
  '.gradle'
]);

const IGNORED_FILES = new Set([
  '.DS_Store',
  'Thumbs.db',
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  'bun.lockb',
  'bun.lock',
  'promtai-blueprint.md'
]);

function printBanner() {
  console.log(`\n${colors.cyan}${colors.bright}⚡ promtai-cli v1.0.0${colors.reset} ${colors.gray}— Clean-Room Architecture Engine${colors.reset}`);
  console.log(`${colors.gray}────────────────────────────────────────────────────────────${colors.reset}`);
}

function printHelp() {
  printBanner();
  console.log(`
${colors.bright}Usage:${colors.reset}
  $ promtai <directory> [options]

${colors.bright}Examples:${colors.reset}
  $ ${colors.green}promtai .${colors.reset}               Analyze current directory & create promtai-blueprint.md
  $ ${colors.green}promtai ./src${colors.reset}           Analyze a subfolder
  $ ${colors.green}promtai . -o my-spec.md${colors.reset} Custom output blueprint filename
  $ ${colors.green}promtai . --rules${colors.reset}       Also output .cursorrules and CLAUDE.md files

${colors.bright}Options:${colors.reset}
  -o, --output <file>    Specify custom output file (default: promtai-blueprint.md)
  -r, --rules            Also create .cursorrules & CLAUDE.md in the directory
  -v, --version          Show promtai-cli version
  -h, --help             Show this help message

${colors.gray}Platform & Web: https://promtai.com${colors.reset}
`);
}

function scanDirectory(dirPath, maxDepth = 4, currentDepth = 0) {
  if (currentDepth > maxDepth) return { tree: [], totalFiles: 0, totalDirs: 0, fileList: [] };

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const result = [];
  let totalFiles = 0;
  let totalDirs = 0;
  const fileList = [];

  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry.name) || IGNORED_FILES.has(entry.name)) {
      continue;
    }

    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      totalDirs++;
      const sub = scanDirectory(fullPath, maxDepth, currentDepth + 1);
      totalFiles += sub.totalFiles;
      totalDirs += sub.totalDirs;
      fileList.push(...sub.fileList);
      result.push({
        name: entry.name,
        type: 'dir',
        children: sub.tree
      });
    } else if (entry.isFile()) {
      totalFiles++;
      fileList.push(path.relative(process.cwd(), fullPath));
      result.push({
        name: entry.name,
        type: 'file'
      });
    }
  }

  return { tree: result, totalFiles, totalDirs, fileList };
}

function renderAsciiTree(nodes, prefix = '') {
  let output = '';
  nodes.forEach((node, index) => {
    const isLast = index === nodes.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    const childPrefix = isLast ? '    ' : '│   ';

    if (node.type === 'dir') {
      output += `${prefix}${connector}📁 ${node.name}/\n`;
      if (node.children && node.children.length > 0) {
        output += renderAsciiTree(node.children, prefix + childPrefix);
      }
    } else {
      output += `${prefix}${connector}📄 ${node.name}\n`;
    }
  });
  return output;
}

function detectProjectStack(targetDir, fileList) {
  const stack = {
    framework: 'Generic / Custom Architecture',
    language: 'JavaScript / TypeScript',
    styling: 'Tailwind CSS / CSS Modules',
    runtime: 'Node.js',
    packageJson: null,
    keyFeatures: []
  };

  const pkgPath = path.join(targetDir, 'package.json');
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      stack.packageJson = pkg;
      const allDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };

      // Detect Frameworks
      if (allDeps['next']) stack.framework = `Next.js ${allDeps['next']}`;
      else if (allDeps['react'] && allDeps['vite']) stack.framework = 'React + Vite SPA';
      else if (allDeps['react']) stack.framework = 'React';
      else if (allDeps['vue']) stack.framework = 'Vue.js';
      else if (allDeps['svelte']) stack.framework = 'Svelte / SvelteKit';
      else if (allDeps['express']) stack.framework = 'Express.js Node Backend';
      else if (allDeps['@nestjs/core']) stack.framework = 'NestJS';
      else if (allDeps['fastify']) stack.framework = 'Fastify';

      // Detect Styling
      if (allDeps['tailwindcss'] || allDeps['@tailwindcss/vite']) stack.styling = 'Tailwind CSS';
      else if (allDeps['@emotion/react'] || allDeps['styled-components']) stack.styling = 'CSS-in-JS';

      // Detect Language
      if (allDeps['typescript'] || fs.existsSync(path.join(targetDir, 'tsconfig.json'))) {
        stack.language = 'TypeScript (Strict Mode)';
      }

      // Detect State & Query
      if (allDeps['zustand']) stack.keyFeatures.push('Zustand Global State');
      if (allDeps['@tanstack/react-query']) stack.keyFeatures.push('TanStack React Query');
      if (allDeps['lucide-react']) stack.keyFeatures.push('Lucide React Icons');
      if (allDeps['zod']) stack.keyFeatures.push('Zod Schema Validation');
      if (allDeps['prisma'] || allDeps['@prisma/client']) stack.keyFeatures.push('Prisma ORM');
      if (allDeps['drizzle-orm']) stack.keyFeatures.push('Drizzle ORM');
    } catch (e) {
      // Ignored
    }
  }

  // Non-Node project detections
  if (fs.existsSync(path.join(targetDir, 'requirements.txt')) || fs.existsSync(path.join(targetDir, 'pyproject.toml'))) {
    stack.language = 'Python';
    stack.framework = 'FastAPI / Django / Flask';
    stack.runtime = 'Python 3.x';
  } else if (fs.existsSync(path.join(targetDir, 'Cargo.toml'))) {
    stack.language = 'Rust';
    stack.framework = 'Cargo Crates Engine';
    stack.runtime = 'Rust Native';
  } else if (fs.existsSync(path.join(targetDir, 'go.mod'))) {
    stack.language = 'Go';
    stack.framework = 'Go Modules Engine';
    stack.runtime = 'Go Standard Runtime';
  }

  return stack;
}

function generateBlueprintContent(targetDir, scanResult, stack) {
  const projectName = stack.packageJson?.name || path.basename(path.resolve(targetDir));
  const treeString = renderAsciiTree(scanResult.tree);
  const now = new Date().toISOString().split('T')[0];

  return `# 🏛️ promtai Clean-Room Architecture Blueprint

> **Project:** \`${projectName}\`  
> **Generated:** ${now} via \`promtai-cli\` (Clean-Room Protocol v2.0)  
> **Target Models:** Cursor AI, Claude 3.5 Sonnet, GitHub Copilot, OpenAI GPT-4o, DeepSeek  
> **Platform Grounding:** [https://promtai.com](https://promtai.com)

---

## 1. Executive Architecture Overview

- **Primary Framework:** ${stack.framework}
- **Language / Typing:** ${stack.language}
- **Styling Paradigm:** ${stack.styling}
- **Total Scanned Files:** ${scanResult.totalFiles} files across ${scanResult.totalDirs} directories
- **Detected Capabilities:** ${stack.keyFeatures.length > 0 ? stack.keyFeatures.join(', ') : 'Modular Client/Server Architecture'}

---

## 2. High-Level Directory & File Structure

\`\`\`text
${treeString || '├── src/\n│   ├── main.tsx\n│   └── App.tsx\n└── package.json'}
\`\`\`

---

## 3. Clean-Room Invariant Rules

When synthesizing or extending code for this project, AI agents MUST follow these Clean-Room directives:
1. **100% Original Implementation:** Do NOT replicate proprietary code line-by-line; synthesize clean abstractions from design tokens and data contracts.
2. **Strict Type Contracts:** All shared state, API endpoints, and domain models MUST have explicit TypeScript types or Zod schemas.
3. **Anti-Slop Visual Standards:**
   - No arbitrary purple-to-blue gradients or glowing shadows.
   - Maintain mathematical padding hierarchy (outer padding >= inner padding).
   - Ensure touch targets are at least 44px on mobile viewports.
4. **Zero-Server & Privacy First:** Sensitive secrets must remain exclusively in server environment files (\`.env.example\`) and never leak to client bundles.

---

## 4. Multi-Agent Rule Configs

### 🎯 For Cursor Editor (\`.cursorrules\`)
\`\`\`markdown
# Cursor Rules for ${projectName}
- Framework: ${stack.framework}
- Language: ${stack.language}
- Prefer concise, modular functional components with strict TypeScript types.
- Avoid introducing unrequested dependencies.
- Ensure all exported functions have explicit parameter and return types.
\`\`\`

### 🧠 For Anthropic Claude 3.5 Sonnet (\`CLAUDE.md\`)
\`\`\`markdown
# CLAUDE.md Instructions for ${projectName}
## Architecture Commands
- Dev Server: npm run dev
- Production Build: npm run build
- Lint / Typecheck: npm run lint / tsc --noEmit

## Code Guidelines
- Follow Clean-Room modular design.
- Enforce strict error handling across all async I/O bridges.
\`\`\`

### 🤖 For Autonomous Agents (\`AGENTS.md\`)
\`\`\`markdown
# Autonomous Agent Protocol
1. Read existing project file tree before performing edits.
2. Maintain single-responsibility principle for every component.
3. Validate compilation via build/lint steps before concluding tasks.
\`\`\`

---

## 5. Domain Type Schema Starter

\`\`\`typescript
/**
 * Core Domain Interfaces synthesized by promtai
 */

export interface AppConfig {
  projectName: string;
  version: string;
  environment: 'development' | 'staging' | 'production';
  features: Record<string, boolean>;
}

export interface UserSession {
  id: string;
  role: 'admin' | 'developer' | 'viewer';
  createdAt: number;
}

export type ApiResponse<T> = 
  | { success: true; data: T; timestamp: number }
  | { success: false; error: string; code?: number };
\`\`\`

---
*Blueprint automatically generated by **[promtai-cli](https://promtai.com)**. 100% Free & Open Source.*
`;
}

function main() {
  const args = process.argv.slice(2);

  if (args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }

  if (args.includes('-v') || args.includes('--version')) {
    console.log('promtai-cli v1.0.0');
    process.exit(0);
  }

  printBanner();

  let targetDir = '.';
  let outputFile = 'promtai-blueprint.md';
  let createRules = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '-o' || arg === '--output') {
      outputFile = args[i + 1] || outputFile;
      i++;
    } else if (arg === '-r' || arg === '--rules') {
      createRules = true;
    } else if (!arg.startsWith('-')) {
      targetDir = arg;
    }
  }

  const resolvedTarget = path.resolve(process.cwd(), targetDir);

  if (!fs.existsSync(resolvedTarget)) {
    console.error(`\n${colors.red}❌ Error: Target directory does not exist:${colors.reset} ${resolvedTarget}\n`);
    process.exit(1);
  }

  console.log(`\n🔍 ${colors.bright}Scanning workspace:${colors.reset} ${colors.cyan}${resolvedTarget}${colors.reset}`);

  try {
    const scanResult = scanDirectory(resolvedTarget);
    const stack = detectProjectStack(resolvedTarget, scanResult.fileList);

    console.log(`📦 ${colors.bright}Detected Stack:${colors.reset} ${colors.green}${stack.framework}${colors.reset} | ${colors.yellow}${stack.language}${colors.reset}`);
    console.log(`📊 ${colors.bright}Analyzed:${colors.reset} ${scanResult.totalFiles} files in ${scanResult.totalDirs} directories`);

    const blueprintContent = generateBlueprintContent(resolvedTarget, scanResult, stack);
    const outputPath = path.join(process.cwd(), outputFile);

    fs.writeFileSync(outputPath, blueprintContent, 'utf8');

    console.log(`\n${colors.green}${colors.bright}✅ Successfully generated blueprint!${colors.reset}`);
    console.log(`📄 ${colors.cyan}${outputPath}${colors.reset} (${(blueprintContent.length / 1024).toFixed(1)} KB)`);

    if (createRules) {
      const cursorPath = path.join(process.cwd(), '.cursorrules');
      const claudePath = path.join(process.cwd(), 'CLAUDE.md');
      const agentsPath = path.join(process.cwd(), 'AGENTS.md');

      const cursorContent = `# .cursorrules - Generated by promtai-cli\n- Framework: ${stack.framework}\n- Language: ${stack.language}\n- Maintain clean-room code quality and strict TypeScript types.\n`;
      const claudeContent = `# CLAUDE.md - Generated by promtai-cli\n- Dev server: npm run dev\n- Clean-Room Architecture Protocol\n`;
      const agentsContent = `# AGENTS.md - Generated by promtai-cli\n- Autonomous development guidelines for multi-agent workflows.\n`;

      fs.writeFileSync(cursorPath, cursorContent, 'utf8');
      fs.writeFileSync(claudePath, claudeContent, 'utf8');
      fs.writeFileSync(agentsPath, agentsContent, 'utf8');

      console.log(`✨ Created ${colors.cyan}.cursorrules${colors.reset}, ${colors.cyan}CLAUDE.md${colors.reset}, and ${colors.cyan}AGENTS.md${colors.reset}`);
    }

    console.log(`\n${colors.bright}Next Steps:${colors.reset}`);
    console.log(`  1. Open ${colors.cyan}${outputFile}${colors.reset} to inspect your AI system prompt.`);
    console.log(`  2. Paste into Cursor, Claude, or Bolt.new for instant synthesis.`);
    console.log(`  3. Web App & Visualization: ${colors.blue}https://promtai.com${colors.reset}\n`);

  } catch (err) {
    console.error(`\n${colors.red}❌ Failed to generate blueprint:${colors.reset}`, err.message);
    process.exit(1);
  }
}

main();
