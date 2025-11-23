# CLAUDE.md - Smart Contract Security Scanner

This document provides guidance for AI assistants working with this codebase.

## Project Overview

This is a **Smart Contract Security Scanner** - an AI-powered web application that analyzes Solidity smart contracts for security vulnerabilities using Claude Sonnet 4. It's built as a production-ready starter template for building security analysis tools.

**Key Purpose**: Detect exploitable vulnerabilities in Solidity code including reentrancy, access control issues, integer overflow, and 15+ other vulnerability types.

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.5.4 | Full-stack React framework (App Router) |
| TypeScript | 5.x | Type safety with strict mode |
| React | 19.1.0 | UI framework |
| Tailwind CSS | 4.x | Styling |
| Anthropic SDK | 0.65.0 | Claude AI integration |
| Monaco Editor | 4.7.0 | Code editor with Solidity syntax |

## Project Structure

```
src/
├── app/                        # Next.js App Router
│   ├── api/analyze/route.ts    # POST endpoint for contract analysis
│   ├── layout.tsx              # Root layout with fonts
│   ├── page.tsx                # Landing page
│   ├── results/page.tsx        # Analysis results display
│   └── scan/page.tsx           # Code upload/editor page
├── components/
│   ├── ui/                     # Reusable UI components (shadcn/ui style)
│   │   ├── alert.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── CodeEditor.tsx          # Monaco editor wrapper
│   ├── Navbar.tsx              # Navigation component
│   ├── SeverityBadge.tsx       # Vulnerability severity indicator
│   └── VulnerabilityCard.tsx   # Vulnerability display card
└── lib/
    ├── claude.ts               # Anthropic API client & config
    ├── prompts.ts              # Analysis prompt templates
    ├── types.ts                # TypeScript type definitions
    └── utils.ts                # Utility functions (cn helper)
```

## Key Files to Know

### Core Logic (`src/lib/`)

- **`types.ts`**: All TypeScript interfaces (`Vulnerability`, `AnalysisResult`, `Severity`, etc.)
- **`claude.ts`**: Anthropic SDK client configuration. Uses `claude-sonnet-4-20250514` model with low temperature (0.2)
- **`prompts.ts`**: The analysis prompt that instructs Claude how to analyze contracts. Contains the `EXAMPLE_VULNERABLE_CONTRACT` for testing

### API Route (`src/app/api/analyze/route.ts`)

The main analysis endpoint that:
1. Validates Solidity code (checks for pragma, contract/interface/library, 50KB limit)
2. Calls Claude API with the analysis prompt
3. Parses JSON response and calculates security score
4. Returns `AnalyzeResponse` with vulnerabilities and stats

**Security Score Calculation**:
- Starts at 100, deducts based on severity (Critical: -25, High: -15, Medium: -8, Low: -3, Info: -1)

## Development Commands

```bash
# Development server (uses Turbopack)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Environment Setup

Create `.env.local` in the project root:

```env
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
```

**Important**: Never commit API keys. The `.env*` pattern is in `.gitignore`.

## Code Conventions

### TypeScript
- Strict mode enabled
- Path alias: `@/*` maps to `./src/*`
- All types are centralized in `src/lib/types.ts`

### React/Next.js
- Use App Router patterns (not Pages Router)
- Client components marked with `'use client'` directive
- Server-side by default in Next.js 15

### Styling
- Tailwind CSS with custom glass-morphism effects (`glass-card`, `glass-card-hover`)
- Dark theme with slate color palette
- Use the `cn()` utility from `src/lib/utils.ts` for conditional classes

### API Design
- POST `/api/analyze` - Single endpoint for contract analysis
- Request: `{ code: string }`
- Response: `{ success: boolean, data?: AnalysisResult, error?: string }`

## Vulnerability Types

The scanner detects these categories (defined in `types.ts`):

| Severity | Types |
|----------|-------|
| Critical | reentrancy, access-control, delegatecall, selfdestruct |
| High | unchecked-call, tx-origin, integer-overflow |
| Medium | timestamp-dependence, dos, front-running |
| Low/Info | floating-pragma, outdated-compiler, missing-events, gas-optimization, signature-replay |

## Common Tasks

### Modifying Vulnerability Detection

Edit `src/lib/prompts.ts` to:
- Add new vulnerability types
- Adjust detection rules
- Change severity mappings

### Adding New UI Components

1. Add to `src/components/ui/` for reusable components
2. Use `class-variance-authority` for variants (see `button.tsx`)
3. Follow existing patterns with `forwardRef` for forwarding refs

### Extending the API

1. Add new types to `src/lib/types.ts`
2. Create new routes in `src/app/api/`
3. Use `NextRequest`/`NextResponse` from `next/server`

## Testing Contracts

Use the example vulnerable contract from `prompts.ts` or click "Load Example Contract" in the UI. It contains intentional vulnerabilities:
- Reentrancy in `withdraw()`
- Missing access control in `emergencyWithdraw()`
- tx.origin authentication in `transferOwnership()`

## Error Handling

The API handles:
- Rate limit errors (429)
- Invalid request errors (400)
- JSON parsing failures from Claude responses
- Generic 500 errors with user-friendly messages

Error messages are in Spanish (es) by default in the API route.

## Performance Notes

- Analysis typically takes 10-15 seconds
- Code size limit: 50KB
- Claude model uses low temperature (0.2) for consistent results
- Results stored in `sessionStorage` for navigation between pages

## Security Considerations

- API key stored server-side only (never exposed to client)
- No code storage - analysis is stateless
- Input validation before API calls
- CORS handled by Next.js defaults

## Deployment

The app is designed for deployment on:
- Vercel (recommended for Next.js)
- Railway
- Any Node.js hosting with environment variable support

Set `ANTHROPIC_API_KEY` in your deployment environment.
