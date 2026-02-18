import * as cheerio from "cheerio";
import { Anthropic } from "@anthropic-ai/sdk";
import type { AnalysisResult } from "../types";

const client = new Anthropic();

export async function crawlAndAnalyze(url: string): Promise<AnalysisResult> {
  // Fetch and parse HTML
  const response = await fetch(url);
  const html = await response.text();
  const $ = cheerio.load(html);

  // Extract basic metadata
  const title = $("title").text() || $("h1").first().text() || "";
  const description =
    $('meta[name="description"]').attr("content") ||
    $("meta[property='og:description']").attr("content") ||
    "";

  // Extract main content
  const mainContent = $("body").text().slice(0, 3000); // Limit to first 3000 chars

  // Find potential API endpoints
  const apiLinks = new Set<string>();
  $("a[href*='/api/']").each((_, el) => {
    const href = $(el).attr("href");
    if (href) apiLinks.add(href);
  });

  // Use Claude to analyze and extract MCP tools/resources
  const analysisPrompt = `You are an expert at analyzing websites and generating MCP (Model Context Protocol) specifications.

Given this website information:
Title: ${title}
Description: ${description}

Main Content (first 3000 chars):
${mainContent}

Potential API endpoints found: ${Array.from(apiLinks).join(", ") || "None"}

Analyze this website and extract:
1. **Tools**: What are the main functions/actions a user could perform? (e.g., search, generate, analyze, etc.)
2. **Resources**: What are the key data/content types available? (e.g., articles, products, data feeds, etc.)

For each tool, describe:
- name: kebab-case identifier
- description: clear 1-2 sentence description
- endpoint: if applicable (e.g., /api/search)

For each resource, describe:
- name: identifier
- description: what data it represents
- mimeType: likely content type (e.g., application/json)

Return as JSON:
{
  "tools": [{"name": "...", "description": "...", "endpoint": "..."}],
  "resources": [{"name": "...", "description": "...", "mimeType": "..."}]
}`;

  const message = await client.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: analysisPrompt,
      },
    ],
  });

  let tools = [];
  let resources = [];

  try {
    const content = message.content[0];
    if (content.type === "text") {
      const jsonMatch = content.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        tools = parsed.tools || [];
        resources = parsed.resources || [];
      }
    }
  } catch (error) {
    console.error("Failed to parse Claude response:", error);
    // Fallback: basic extraction
    tools = [
      { name: "search", description: "Search the website content" },
      { name: "get-page", description: "Retrieve page content" },
    ];
    resources = [{ name: "pages", description: "Website pages" }];
  }

  return {
    url,
    title,
    description,
    tools,
    resources,
    rawContent: mainContent,
  };
}
