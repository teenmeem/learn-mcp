# Step 01 — Hello World Notes

Live MCP URL: `https://learn-mcp-step-01.teenmeem.workers.dev/mcp`

## How to run

```bash
cd step-01-hello-world
npm install
npm run dev          # local Worker (cf dev), MCP endpoint at http://localhost:8787/mcp
```

## How to test

```bash
npm run typecheck    # cf workers types && tsc
npm test             # vitest run (Workers runtime via @cloudflare/vitest-plugin)
```

Manual check with MCP Inspector:

```bash
# terminal 1
npm run dev
# terminal 2
npx @modelcontextprotocol/inspector
# connect to http://127.0.0.1:8787/mcp (Streamable HTTP), then List Tools and call greet/get_time
```

## How to deploy

```bash
npx cf auth login    # sign in in the browser (you run this yourself)
npm run deploy       # cf deploy -> publishes learn-mcp-step-01
```

## Tools

- `greet` (required `name`) — returns a friendly greeting. Read-only/idempotent.
- `get_time` (optional IANA `timezone`, default UTC) — returns current date/time; invalid timezone returns a clear error.

## CLAUDE
![alt text](image-claude.png)

## CHATGPT
![alt text](image-gpt.png)

## Reflection

<!-- Edit these three lines in your own words before committing. -->

## **What I learned:** 

1\. First, understand what MCP (Model Context Protocol) is, why it is used, and how it works.

2\. Learn how MCP tools work, including tool names, descriptions, input schemas, and returned results.

3\. Learn the TypeScript basics needed for MCP development, including functions, objects, types, asynchronous operations, and project structure.

4\. Understand how Cloudflare Workers run serverless code and expose HTTP endpoints.

5\. Learn how to use MCP Inspector to connect directly to your MCP server and test its tools.

6\. Learn how to deploy an MCP server remotely and verify that it is working correctly.