# Step 00 — Readiness Check Notes

- **Fork:** https://github.com/teenmeem/learn-mcp
- **Date:** 2026-12-13
- **Workflow:** this bootcamp is being taken in OpenCode instead of a Claude project. `AGENTS.md` is loaded as the repo's instructions, the agent never commits or pushes, and I run the Git commands myself.

## Tool versions

| Tool | Version |
| --- | --- |
| Node.js | v24.24.0 (installed with `nvm`; `nvm alias default 24.24.0`) |
| npm | 11.21.3 |
| git | 2.53.0 |
| Cloudflare CLI (`npx cf --version`) | 1.1.0 |

## The seven checks

| Check | Passed? | What I read / notes |
| --- | --- | --- |
| 1. Git and GitHub | Yes | Forked and cloned `teenmeem/learn-mcp`, then fast-forwarded 7 commits to `32826f0` with `git pull --ff-only`. The commit, tag `step-00-done` and push at the end of this step are the rest of the test. |
| 2. The terminal | Yes | Ran `node --version`, `npm --version`, `git --version` and `npx cf --version`. Set `STOCKROOM_ENV=dev` and read it back; a new terminal printed nothing because an environment variable lives only in the shell process where it was set, not in a config file. |
| 3. Reading TypeScript | Yes, after review | Questions 1 and 3 correct. Question 2 was the weak spot: `fetch` returns a Promise, and `await` waits for it before the next line uses the `Response`. Without `await`, `res` is a Promise and `res.ok` is `undefined`. Re-read book 14.8 (Async and await) before Step 01. |
| 4. HTTP, JSON and APIs | Yes | `curl -i` on the bootcamp repo returned `HTTP/2 200`, `content-type: application/json; charset=utf-8` and `"default_branch": "main"`. A missing repo returns `404`. An `Authorization: Bearer <token>` header carries the credential the server checks before allowing the request. |
| 5. SQL basics | Yes | Predicted one row: `Karachi Foods \| 500`. `WHERE o.total > 100` removes order 12 (50) before grouping, so Lahore Traders has no rows left and does not appear. |
| 6. Keeping secrets safe | Yes | `.dev.vars` locally (git-ignored; commit `.dev.vars.example` instead), and `cf workers secrets update <NAME>` in production. If a real key reaches a public fork: **rotate/revoke it first**, then remove it from history. Deleting the commit alone is not enough, because the fork is public and the key may already have been copied. |
| 7. Working with Claude in a project | Yes, adapted | Adapted to OpenCode: the repo's `AGENTS.md` instructions are loaded, the agent plans and asks before acting, it never commits or pushes, and I review and commit with the `git` CLI. |

## Reflection

### **What I learned:** 

1\. **Git and GitHub Basics** (How to fork and clone a repository, create branches, commit changes, create tags, and push code to GitHub.)

2\. **Terminal and Development Environment** (Basic terminal commands like `cd`, working with environment variables, and understanding Node.js, npm, and npx.)

3\. **Wrangler CLI Basics** (How to use Wrangler to build, test, and deploy Cloudflare Workers.)

4\. **TypeScript Fundamentals** (Understanding functions, objects, async/await, promises, and other basic concepts.)

5\. **HTTP, JSON, and REST APIs** (Understanding HTTP headers, status codes, JSON structure, and the basics of REST APIs.)

6\. **SQL and Relational Database Basics** (Understanding tables, primary keys, foreign keys, SELECT statements, WHERE conditions, JOINs, GROUP BY, and aggregate functions.)

7\. **API Secrets and Security Basics** (Understanding API keys, protecting secrets, using `.gitignore`, and knowing what to do if an API key is exposed.)

8\. **Working with Claude Projects** (How to work with local project folders and GitHub repositories, manage permissions and approvals, and use Claude Skills.)

## **What I will learn next on my own:**
Build and deploy the minimal remote MCP server in Step 01, and connect it to Claude and ChatGPT.
