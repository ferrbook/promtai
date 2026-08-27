# promtai-cli ⚡

> **The zero-dependency CLI tool for Clean-Room Reverse Engineering & AI Prompt Architecture.**  
> Instantly converts any local codebase directory into a production-grade `promtai-blueprint.md` ready for **Cursor AI**, **Claude 3.5 Sonnet**, **GitHub Copilot**, **Windsurf**, and **Bolt.new**.

---

## 🚀 Quick Start

### 1. Global Installation (Recommended)
```bash
npm install -g promtai-cli
```

### 2. Run in Any Project Directory
Open your terminal in any project and run:
```bash
promtai .
```

That's it! In less than a second, `promtai-blueprint.md` will be generated right inside your project root.

---

## ⚡ Or Run with NPX (No Install Required)

```bash
npx promtai-cli .
```

---

## 🛠️ CLI Options

| Command / Option | Description |
| :--- | :--- |
| `promtai .` | Scan current folder and generate `promtai-blueprint.md` |
| `promtai ./src` | Scan a specific sub-directory |
| `promtai . -o my-blueprint.md` | Specify custom output file path |
| `promtai . --rules` | Also generates `.cursorrules`, `CLAUDE.md`, and `AGENTS.md` |
| `promtai --help` | Show CLI help manual |
| `promtai --version` | Output current version |

---

## 📄 What does `promtai-blueprint.md` include?

1. **Executive Architecture Overview**: Detected frameworks, languages, runtime, and key dependencies.
2. **ASCII Directory Map**: Filtered structural tree ignoring noise (`node_modules`, `.git`, `dist`, etc.).
3. **Clean-Room Invariants**: Explicit rules preventing AI hallucinations and ensuring clean-room copyright safety.
4. **Editor Configs**: Pre-configured blocks for `.cursorrules`, `CLAUDE.md`, and `AGENTS.md`.
5. **Domain TypeScript Schema**: Starter contracts for models, endpoints, and application state.

---

## 🌐 Web App & Online Engine
For online URL analysis and GitHub repository reverse engineering, visit:  
👉 **[https://promtai.com](https://promtai.com)**

## 📜 License
MIT License. 100% Free & Open Source.
