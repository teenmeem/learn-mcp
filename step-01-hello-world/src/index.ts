import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

/**
 * Factory that builds a fresh MCP server for every request.
 * The handler calls this per request so nothing request-specific lives at module scope.
 */
function createServer() {
  const server = new McpServer({
    name: "learn-mcp-step-01",
    version: "0.0.1",
  });

  server.registerTool(
    "greet",
    {
      description:
        "Return a friendly greeting for a person by name. Use this when the user asks to be greeted or to say hello to someone.",
      inputSchema: z.object({
        name: z.string().min(1).describe("The name of the person to greet."),
      }),
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
    },
    async ({ name }) => {
      const text = `Hello, ${name}! Welcome to the Stockroom MCP server.`;
      return {
        content: [{ type: "text", text }],
        structuredContent: { greeting: text, name },
      };
    },
  );

  server.registerTool(
    "get_time",
    {
      description:
        "Return the current date and time. Use this when the user asks what time it is, optionally in a specific IANA timezone such as 'Asia/Karachi' or 'UTC'.",
      inputSchema: z.object({
        timezone: z
          .string()
          .min(1)
          .optional()
          .describe(
            "Optional IANA timezone name, e.g. 'Asia/Karachi', 'America/New_York', or 'UTC'. Defaults to UTC.",
          ),
      }),
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
    },
    async ({ timezone }) => {
      const tz = timezone ?? "UTC";
      let formatted: string;
      try {
        formatted = new Intl.DateTimeFormat("en-US", {
          dateStyle: "full",
          timeStyle: "long",
          timeZone: tz,
        }).format(new Date());
      } catch {
        return {
          content: [
            {
              type: "text",
              text: `Invalid timezone: "${tz}". Use an IANA timezone like "Asia/Karachi" or "UTC".`,
            },
          ],
          isError: true,
        };
      }

      const iso = new Date().toISOString();
      const text = `Current time in ${tz}: ${formatted}`;
      return {
        content: [{ type: "text", text }],
        structuredContent: { timezone: tz, iso, formatted },
      };
    },
  );

  return server;
}

// Created once at module level. The factory above runs per request so each request
// gets a fresh McpServer and no request-specific state is shared.
const handler = createMcpHandler(createServer);

export default {
  fetch(request: Request, env: unknown, ctx: ExecutionContext) {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler;
