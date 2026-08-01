# Stack Map

```mermaid
flowchart TD
  A["macOS"] --> B["Homebrew"]
  A --> C["VS Code"]
  A --> D["Codex / ChatGPT Desktop"]

  B --> E["Git"]
  B --> F["GitHub CLI"]
  B --> G["Node.js"]

  G --> H["npm"]
  G --> I["npx"]
  G --> J["pnpm, optional"]

  E --> K["Local repositories"]
  F --> L["GitHub account and repo operations"]

  D --> M["Project files"]
  D --> N["MCP servers"]
  D --> O["Skills"]
  D --> P["Session state"]

  N --> Q["Notion MCP"]
  N --> R["Context7 MCP"]
  N --> S["GitHub MCP"]

  O --> T["notion-task-creator"]
  O --> U["notion-task-updater"]
```

## Beginner Translation

macOS is the computer.

Homebrew installs developer tools.

Git saves versions of your work.

GitHub stores and shares repositories online.

Node/npm/npx run JavaScript tools and web app workflows.

VS Code is the editor.

Codex is the coding agent.

MCP servers are bridges from Codex to outside systems like Notion, GitHub, and documentation.

Skills are reusable instructions that tell Codex how to do a specific workflow.

