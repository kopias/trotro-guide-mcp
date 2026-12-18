// Call the Trotro Guide MCP server from TypeScript.
// npm i @modelcontextprotocol/sdk   then   npx tsx examples/mcp-client.mts
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const client = new Client({ name: "trotro-example", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(new URL("https://trotro.loreto.io/mcp")));

const { tools } = await client.listTools();
console.log("tools:", tools.map((t) => t.name).join(", "));

const result = await client.callTool({
  name: "search_restaurants",
  arguments: { query: "best Moroccan cooking", city: "Marrakech" },
});
console.log(JSON.stringify(result.structuredContent ?? result.content, null, 2).slice(0, 1200));
await client.close();
