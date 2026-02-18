# 🧙 Web MCP Wizard

Convert any website into a Model Context Protocol (MCP) specification in 4 simple steps.

## Features

✨ **4-Step Wizard**
1. Enter website URL
2. Analyze & Payment
3. Generate MCP Spec
4. Deploy & Get Code

💳 **Stripe Payment Integration**
- $29 one-time access
- $9/month subscription

🤖 **AI-Powered Analysis**
- Uses Claude 3.5 Sonnet to analyze websites
- Automatically extracts tools and resources
- Generates valid MCP 2024-11-05 specifications

⚛️ **Tech Stack**
- **Backend**: Bun, TypeScript, Hono, Cheerio, Anthropic SDK
- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Deployment**: Cloudflare Pages + Fly.io

## Quick Start

### Prerequisites
- Bun runtime installed
- Anthropic API key
- Stripe API keys (for payment)

### Setup

1. **Clone and install**
```bash
cd /root/.openclaw/workspace/projects/web-mcp-wizard
bun install
cd backend && bun install && cd ..
cd frontend && bun install && cd ..
```

2. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your API keys
```

3. **Run locally**
```bash
# Run both backend and frontend
bun run dev
```

The app will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

### Building

```bash
# Build both
bun run build

# Build separately
bun run build:backend
bun run build:frontend
```

## API Endpoints

### `POST /api/analyze`
Crawl and analyze a website.

Request:
```json
{
  "url": "https://example.com"
}
```

Response:
```json
{
  "url": "https://example.com",
  "title": "Example Site",
  "description": "Description",
  "tools": [...],
  "resources": [...],
  "rawContent": "..."
}
```

### `POST /api/checkout`
Create a Stripe checkout session.

Request:
```json
{
  "plan": "once" | "monthly"
}
```

### `POST /api/generate-spec`
Generate MCP specification from analysis.

Request:
```json
{
  "analysis": { ... }
}
```

Response:
```json
{
  "name": "web-mcp-spec",
  "description": "...",
  "version": "2024-11-05",
  "tools": [...],
  "resources": [...]
}
```

## Project Structure

```
web-mcp-wizard/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Main server
│   │   ├── types.ts              # TypeScript types
│   │   └── services/
│   │       ├── analyzer.ts       # Website crawling & analysis
│   │       ├── mcp-generator.ts  # MCP spec generation
│   │       └── stripe.ts         # Payment handling
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── main.tsx              # Entry point
│   │   ├── App.tsx               # Main app component
│   │   ├── index.css             # Tailwind styles
│   │   └── components/
│   │       ├── ProgressBar.tsx   # Step progress indicator
│   │       ├── Step1URLInput.tsx # Step 1 form
│   │       ├── Step2Analyze.tsx  # Step 2 analysis & payment
│   │       ├── Step3GenerateSpec.tsx # Step 3 spec generation
│   │       └── Step4Deploy.tsx   # Step 4 deployment info
│   └── package.json
├── .gitignore
├── .env.example
└── README.md
```

## Development Notes

### Adding Claude Integration
The `analyzer.ts` service uses the Anthropic SDK to analyze websites. Make sure your `ANTHROPIC_API_KEY` is set.

### Stripe Integration
Demo mode is enabled by default. Set a valid `STRIPE_SECRET_KEY` to enable real payments.

### Deployment
- Frontend deploys to Cloudflare Pages
- Backend deploys to Fly.io
- See deployment docs for setup

## License

MIT
