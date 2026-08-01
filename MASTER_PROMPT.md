# Master Setup Prompt

Use this prompt with Codex on a new Mac after the basic apps are installed.

```text
You are helping me set up a beginner-friendly AI-assisted development stack on macOS.

Goal:
Create a clean, replayable development workflow using VS Code, GitHub, Node.js, Codex, Notion MCP, Context7 MCP, and a small starter project.

My preferred stack:
1. Homebrew for installing command-line tools
2. Git for version control
3. GitHub CLI for GitHub account/repo workflows
4. Node.js with npm/npx for JavaScript projects and MCP tooling
5. VS Code as the code editor
6. Codex / ChatGPT desktop Codex as the coding agent
7. GitHub SSH authentication for Git push/pull
8. Notion MCP for Notion workspace access
9. Context7 MCP for current library/framework documentation
10. A small starter repo with README, .env.example, .gitignore, package.json, and scripts/doctor.mjs

Rules:
- Do not copy any private machine state from another computer.
- Do not copy ~/.codex, ~/.ssh, .env files, API keys, tokens, or auth files.
- Explain what each tool does in beginner-friendly language.
- Prefer simple checks before complex debugging.
- After each major setup step, run a command that verifies it worked.
- Keep all secrets in .env or the app's auth flow.
- Keep setup notes in the repo so the workflow can be replayed later.

First survey the machine:
- macOS version
- whether Homebrew is installed
- whether git, gh, node, npm, npx, pnpm, code, and codex are available
- current Git identity
- GitHub auth status
- existing MCP servers
- whether VS Code can open the project

Then propose the smallest next steps to complete the setup.
```

