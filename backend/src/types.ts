export interface AnalysisResult {
  url: string;
  title: string;
  description: string;
  tools: Array<{
    name: string;
    description: string;
    endpoint?: string;
  }>;
  resources: Array<{
    name: string;
    description: string;
    mimeType?: string;
  }>;
  rawContent: string;
}

export interface MCPSpec {
  name: string;
  description: string;
  version: "2024-11-05";
  tools?: Array<{
    name: string;
    description: string;
    inputSchema: {
      type: "object";
      properties: Record<string, unknown>;
      required?: string[];
    };
  }>;
  resources?: Array<{
    uri: string;
    name: string;
    description: string;
    mimeType?: string;
  }>;
}
