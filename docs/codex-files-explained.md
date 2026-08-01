# Codex Files Explained

Codex uses a mix of project files, global config files, and temporary files.

## Project Files

These live inside a project folder and are safe to commit when they do not contain secrets.

```text
README.md
AGENTS.md
.gitignore
.env.example
package.json
scripts/doctor.mjs
.vscode/mcp.json
.cursor/mcp.json
```

Use `.env.example` to show required environment variables without real values.

Never commit `.env`.

## Global Codex Files

These live in the user's home folder:

```text
~/.codex/config.toml
~/.codex/skills/
~/.codex/plugins/
~/.codex/sessions/
~/.codex/attachments/
~/.codex/visualizations/
~/.codex/auth.json
```

Beginner explanation:

- `config.toml`: global Codex settings and MCP server registrations.
- `skills/`: reusable instructions.
- `plugins/`: installed capability bundles.
- `sessions/`: past Codex task logs.
- `attachments/`: pasted files and text.
- `visualizations/`: generated visual artifacts.
- `auth.json`: authentication state. Do not share this.

## Temporary Files

Codex and other tools can create temporary files in:

```text
$TMPDIR
/private/tmp
~/.codex/.tmp
~/.codex/tmp
```

These are usually runtime scratch files. They are not a project source of truth.

## Hidden Folders

On macOS, hidden folders often start with a dot:

```text
.git
.codex
.claude
.cursor
.vscode
.env
```

In Finder, press:

```text
Cmd + Shift + .
```

to show or hide dotfiles.

