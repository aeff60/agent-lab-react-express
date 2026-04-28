---
agent: agent
description: Get my development workspace ready
tools: ['execute/runTask', 'execute/runInTerminal', 'read', 'search', 'todo']
---

Your goal is to successfully build and run the workspace as local development environment.

## Checklist
- [ ] Required dependencies (Node.js 20+, Docker) installed and verified
- [ ] Dependencies installed (`cd backend && npm install` and `cd frontend && npm install`)
- [ ] Docker Compose services started (`docker compose up --build -d`)
- [ ] Site opened in external browser (use `$BROWSER` or instruct the user to open http://localhost:5173)
- [ ] Short engaging welcome tour for the workspace

## Important
- Do NOT use VS Code Simple Browser to preview the site.
- Use `"$BROWSER" http://localhost:5173` in the terminal to open the site in the user's default browser.