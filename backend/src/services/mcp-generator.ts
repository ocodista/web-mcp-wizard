import { Anthropic } from "@anthropic-ai/sdk";
import type { AnalysisResult, MCPSpec } from "../types";

const client = new Anthropic();

export async function generateMCPSpec(analysis: AnalysisResult): Promise<MCPSpec> {
  const specPrompt = `You are an expert MCP (Model Context Protocol) spec generator.

Given this website analysis:
- URL: ${analysis.url}
- Title: ${analysis.title}
- Tools identified: ${JSON.stringify(analysis.tools)}
- Resources identified: ${JSON.stringify(analysis.resources)}

Generate a valid MCP 2024-11-05 specification with:

1. **Tools**: Convert the identified tools into full MCP tool definitions with proper inputSchema
2. **Resources**: Convert resources into proper MCP resource URIs
3. **Metadata**: Appropriate name, description, version

For each tool, create a realistic inputSchema. For example:
- search tool should have "query" parameter
- get-page tool should have "url" parameter

Return ONLY valid JSON matching this structure:
{
  "name": "web-site-mcp",
  "description": "MCP spec for [website]",
  "version": "2024-11-05",
  "tools": [
    {
      "name": "tool-name",
      "description": "what it does",
      "inputSchema": {
        "type": "object",
        "properties": {
          "param1": {"type": "string", "description": "..."},
          "param2": {"type": "number"}
        },
        "required": ["param1"]
      }
    }
  ],
  "resources": [
    {
      "uri": "resource-type://path",
      "name": "resource-name",
      "description": "what it is",
      "mimeType": "application/json"
    }
  ]
}`;

  const message = await client.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 2048,
    messages: [
      {
        role: "user",
        content: specPrompt,
      },
    ],
  });

  let spec: MCPSpec = {
    name: "web-mcp-spec",
    description: `MCP spec for ${analysis.title}`,
    version: "2024-11-05",
    tools: [],
    resources: [],
  };

  try {
    const content = message.content[0];
    if (content.type === "text") {
      const jsonMatch = content.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        spec = JSON.parse(jsonMatch[0]);
      }
    }
  } catch (error) {
    console.error("Failed to parse MCP spec:", error);
    // Provide reasonable defaults
    spec = {
      name: `${analysis.title.toLowerCase().replace(/\s+/g, "-")}-mcp`,
      description: `MCP specification for ${analysis.title}`,
      version: "2024-11-05",
      tools: analysis.tools.map((tool) => ({
        name: tool.name,
        description: tool.description,
        inputSchema: {
          type: "object" as const,
          properties: {
            query: {
              type: "string",
              description: "Input parameter",
            },
          },
          required: ["query"],
        },
      })),
      resources: analysis.resources.map((resource) => ({
        uri: `${resource.name.toLowerCase()}://resource`,
        name: resource.name,
        description: resource.description,
        mimeType: resource.mimeType || "application/json",
      })),
    };
  }

  return spec;
}
