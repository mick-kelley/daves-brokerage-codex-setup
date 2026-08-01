# Install Checklist

## 1. Homebrew

Homebrew is the package manager for macOS developer tools.

Check:

```zsh
brew --version
```

Install if missing:

```zsh
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

## 2. Git and GitHub CLI

Git tracks local code changes. GitHub CLI helps create repos, check auth, and open pull requests.

```zsh
brew install git gh
git --version
gh --version
```

## 3. Node.js, npm, and npx

Node runs JavaScript tooling. `npm` installs packages. `npx` runs package commands without permanently installing them.

```zsh
brew install node
node --version
npm --version
npx --version
```

## 4. VS Code

VS Code is the editor. It is useful for reading Markdown, browsing project files, and seeing hidden folders.

Install from:

```text
https://code.visualstudio.com/
```

Check the terminal command:

```zsh
code --version
```

## 5. Codex / ChatGPT Desktop

Install ChatGPT desktop / Codex and sign in.

Check:

```zsh
codex --version
codex mcp list
```

## 6. GitHub Authentication

For Git operations, prefer SSH.

Check for an existing key:

```zsh
ls -la ~/.ssh
```

Test GitHub SSH:

```zsh
ssh -T git@github.com
```

If needed, authenticate GitHub CLI:

```zsh
gh auth login -h github.com
gh auth status
```

## 7. Notion MCP

Notion MCP lets Codex work with Notion through an authenticated connection.

Expected server:

```text
https://mcp.notion.com/mcp
```

Check:

```zsh
codex mcp list
```

## 8. Context7 MCP

Context7 gives the coding agent current documentation for libraries and frameworks.

Expected server:

```text
https://mcp.context7.com/mcp
```

Check:

```zsh
codex mcp list
```

## 9. Skills

Skills are reusable instruction folders. Add only useful skills at first.

Good starter examples:

```text
notion-task-creator
notion-task-updater
```

Do not install many skills before you know what problem they solve.

## 10. Starter Project

Create a small project with:

```text
README.md
.env.example
.gitignore
package.json
scripts/doctor.mjs
```

Run:

```zsh
npm run doctor
```

