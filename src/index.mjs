#!/usr/bin/env node
import readline from "node:readline";
import { TOOLS } from "./tools.mjs";

const SERVER_INFO = {
  name: "webcae-mcp",
  version: "1.0.0",
};

const SUPPORTED_PROTOCOL_VERSION = "2024-11-05";

function send(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function sendResult(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message, data) {
  const error = data === undefined ? { code, message } : { code, message, data };
  send({ jsonrpc: "2.0", id, error });
}

async function handleToolCall(params) {
  const name = params?.name;
  const args = params?.arguments ?? {};
  const tool = TOOLS.find((t) => t.name === name);
  if (!tool) {
    return {
      isError: true,
      content: [{ type: "text", text: `Unknown WebCAE MCP tool: ${String(name)}` }],
    };
  }

  const bridgeUrl = process.env.WEBCAE_BRIDGE_URL?.trim();
  if (bridgeUrl) {
    try {
      const res = await fetch(`${bridgeUrl.replace(/\/$/, "")}/tools/${encodeURIComponent(name)}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(args),
      });
      const text = await res.text();
      return {
        isError: !res.ok,
        content: [{ type: "text", text }],
      };
    } catch (err) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Failed to reach WEBCAE_BRIDGE_URL (${bridgeUrl}): ${err instanceof Error ? err.message : String(err)}`,
          },
        ],
      };
    }
  }

  return {
    isError: false,
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            status: "bridge_not_configured",
            tool: name,
            message:
              "WebCAE MCP adapter is running. Set WEBCAE_BRIDGE_URL to connect to your local WebCAE Desktop / MCP bridge instance.",
            docs: "https://www.webcae.com/en/docs/mcp",
            webApp: "https://app.webcae.com",
          },
          null,
          2,
        ),
      },
    ],
  };
}

async function handleRequest(msg) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    if (msg && msg.id !== undefined) {
      sendError(msg.id, -32600, "Invalid JSON-RPC request");
    }
    return;
  }

  const { id, method, params } = msg;

  // Notifications have no id and must not receive a response.
  if (id === undefined) {
    return;
  }

  switch (method) {
    case "initialize": {
      const requested = typeof params?.protocolVersion === "string" ? params.protocolVersion : SUPPORTED_PROTOCOL_VERSION;
      sendResult(id, {
        protocolVersion: requested,
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
      });
      return;
    }
    case "ping": {
      sendResult(id, {});
      return;
    }
    case "tools/list": {
      sendResult(id, { tools: TOOLS });
      return;
    }
    case "tools/call": {
      const result = await handleToolCall(params);
      sendResult(id, result);
      return;
    }
    default: {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    sendError(null, -32700, "Parse error");
    return;
  }
  handleRequest(parsed).catch((err) => {
    if (parsed?.id !== undefined) {
      sendError(parsed.id, -32603, err instanceof Error ? err.message : String(err));
    }
  });
});
