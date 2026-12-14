import { describe, expect, it } from "vitest";
import { env, SELF } from "cloudflare:test";

const MCP_ACCEPT = "application/json, text/event-stream";

function parseSseJson(text: string): unknown {
  // Streamable HTTP responses may come back as SSE (event: message / data: ...).
  const dataLines = text
    .split("\n")
    .filter((line) => line.startsWith("data: "))
    .map((line) => line.slice("data: ".length));

  if (dataLines.length === 0) {
    return JSON.parse(text);
  }
  // The last data payload is the JSON-RPC response for a single request.
  return JSON.parse(dataLines[dataLines.length - 1] as string);
}

async function mcpPost(body: unknown): Promise<{ status: number; json: any }> {
  const res = await SELF.fetch("https://example.test/mcp", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: MCP_ACCEPT,
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  return { status: res.status, json: parseSseJson(text) as any };
}

describe("step-01 MCP server", () => {
  it("lists the two tools", async () => {
    const { status, json } = await mcpPost({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/list",
      params: {},
    });

    expect(status).toBe(200);
    const names = (json.result.tools as Array<{ name: string }>).map((t) => t.name).sort();
    expect(names).toEqual(["get_time", "greet"]);
  });

  it("keeps concurrent greet calls isolated (no shared state)", async () => {
    // Proves the per-request factory: 20 concurrent calls with different names must
    // each return their own name. A shared/mutated server would mix them up.
    const names = Array.from({ length: 20 }, (_, i) => `User-${i}`);

    const results = await Promise.all(
      names.map((name, i) =>
        mcpPost({
          jsonrpc: "2.0",
          id: i + 100,
          method: "tools/call",
          params: { name: "greet", arguments: { name } },
        }),
      ),
    );

    results.forEach((res, i) => {
      expect(res.status).toBe(200);
      const text = res.json.result.content[0].text as string;
      expect(text).toContain(`Hello, ${names[i]}!`);
      expect(res.json.result.structuredContent.name).toBe(names[i]);
    });
  });

  it("returns the current time for a valid timezone", async () => {
    const { status, json } = await mcpPost({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: { name: "get_time", arguments: { timezone: "UTC" } },
    });

    expect(status).toBe(200);
    expect(json.result.structuredContent.timezone).toBe("UTC");
    expect(json.result.content[0].text).toContain("UTC");
  });

  it("returns a clear error for an invalid timezone", async () => {
    const { status, json } = await mcpPost({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "get_time", arguments: { timezone: "Not/AZone" } },
    });

    expect(status).toBe(200);
    expect(json.result.isError).toBe(true);
    expect(json.result.content[0].text).toContain("Invalid timezone");
  });
});
