#  Smart Contract Security Scanner

> **AI-powered security analysis for Solidity smart contracts using Claude Sonnet 4**

[![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Claude AI](https://img.shields.io/badge/Claude-Sonnet%204-orange?style=flat)](https://www.anthropic.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat)](LICENSE)

An advanced security scanner that uses **Claude Sonnet 4** to analyze Solidity smart contracts and detect real, exploitable vulnerabilities. Built with Next.js 15 and designed for developers who need accurate, actionable security insights.

## 🏠 Self-Hosted Project

This is a **self-hosted application**. To use it, you need to:
1. Clone this repository
2. Set up your own Anthropic API key
3. Run it locally on your machine

**Why self-hosted?**
- 🔒 **Full privacy**: Your code and API key stay on your machine
- 💰 **No shared costs**: Use your own Anthropic credits
- ⚡ **No rate limits**: No shared usage limits with other users
- 🎯 **Full control**: Customize and modify as needed

## 🚀 Features

- **🔍 Comprehensive Analysis**: Detects 15+ vulnerability types including reentrancy, access control failures, and integer overflow
- **🤖 AI-Powered**: Uses Claude Sonnet 4 for intelligent analysis beyond simple pattern matching
- **⚡ Fast Results**: Get detailed security reports in under 15 seconds
- **🎯 Zero False Positives**: Focused on real, exploitable vulnerabilities only
- **📊 Detailed Reports**: Interactive vulnerability cards with impact analysis and fix recommendations
- **💾 Export Reports**: Download analysis results as JSON
- **🎨 Modern UI**: Clean, responsive interface built with Tailwind CSS

## 🏗️ Architecture

```mermaid
graph TB
    A[User] --> B[Next.js Frontend]
    B --> C[Code Editor]
    C --> D[API Route /analyze]
    D --> E[Claude Sonnet 4]
    E --> F[JSON Response]
    F --> D
    D --> G[Results Page]
    G --> H[Vulnerability Cards]
    
    subgraph "Frontend Components"
        C
        G
        H
    end
    
    subgraph "Backend Processing"
        D
        E
    end
    
    style A fill:#e1f5fe
    style E fill:#fff3e0
    style H fill:#f3e5f5
```

## 🔧 Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Next.js** | Full-stack React framework | 15.5.4 |
| **TypeScript** | Type safety and developer experience | 5.0+ |
| **Claude Sonnet 4** | AI-powered security analysis | Latest |
| **Tailwind CSS** | Styling and responsive design | 3.4+ |
| **Lucide React** | Modern icon library | Latest |
| **Monaco Editor** | Code editor with Solidity syntax highlighting | Latest |

## 📋 Vulnerability Detection

### Critical Severity 🔴
- **Reentrancy**: External calls before state updates
- **Access Control**: Missing admin function protection
- **Delegatecall**: Untrusted address delegation
- **Selfdestruct**: Unprotected contract destruction

### High Severity 🟠
- **Unchecked Calls**: External calls without return value checks
- **tx.origin Auth**: Phishing-vulnerable authentication
- **Integer Overflow**: Arithmetic issues in Solidity <0.8.0

### Medium Severity 🟡
- **Timestamp Dependence**: Block timestamp manipulation
- **DoS Vectors**: Unbounded loops and gas griefing
- **Front-running**: MEV exploitation opportunities

### Low/Info Severity 🔵
- **Floating Pragma**: Version range vulnerabilities
- **Outdated Compiler**: Missing security features
- **Missing Events**: Admin action transparency
- **Gas Optimization**: Efficiency improvements

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm/yarn/pnpm
- Anthropic API key (required - see below)

### Get Your Anthropic API Key

Before you start, you need your own Anthropic API key:

1. Visit [console.anthropic.com](https://console.anthropic.com/)
2. Sign up or log in to your account
3. Navigate to **API Keys** section
4. Click **Create Key**
5. Copy your API key (starts with `sk-ant-api03-...`)
6. Keep it safe - you'll need it in the next steps

> **Note**: Anthropic offers free credits for new accounts. Check their pricing at [anthropic.com/pricing](https://www.anthropic.com/pricing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/smartcontract-security-scanner.git
   cd smartcontract-security-scanner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your API key**
   
   Create a `.env.local` file in the root directory:
   ```bash
   # On Linux/Mac
   touch .env.local
   
   # On Windows (PowerShell)
   New-Item .env.local
   ```
   
   Add your Anthropic API key to `.env.local`:
   ```env
   ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
   ```
   
   ⚠️ **Important**: 
   - Replace `sk-ant-api03-your-actual-key-here` with your real API key
   - Never commit `.env.local` to git (it's already in `.gitignore`)
   - Each user needs their own API key

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)
   
   You should see the Smart Contract Scanner interface ready to use!

## 📖 Usage

### 1. Upload or Paste Code
- Upload a `.sol` file or paste Solidity code directly
- Use the example contract for testing

### 2. Analyze Contract
- Click "Analyze Contract" to start the security scan
- Wait 10-15 seconds for AI analysis

### 3. Review Results
- View security score (0-100)
- Examine vulnerability details
- Read impact descriptions and recommendations
- Download report as JSON

## 🔄 Analysis Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as API Route
    participant C as Claude AI
    participant R as Results
    
    U->>F: Upload Solidity code
    F->>A: POST /api/analyze
    A->>A: Validate code
    A->>C: Send analysis prompt
    C->>C: Analyze vulnerabilities
    C->>A: Return JSON results
    A->>A: Calculate security score
    A->>F: Return analysis data
    F->>R: Display results
    R->>U: Show vulnerability cards
```

## 🛠️ Development

### Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── api/analyze/        # Analysis API endpoint
│   ├── results/           # Results display page
│   ├── scan/              # Code upload page
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   ├── CodeEditor.tsx     # Monaco editor wrapper
│   ├── VulnerabilityCard.tsx
│   └── SeverityBadge.tsx
└── lib/                   # Utilities and configurations
    ├── claude.ts          # Claude API client
    ├── prompts.ts         # Analysis prompts
    ├── types.ts           # TypeScript definitions
    └── utils.ts           # Helper functions
```

### Key Files

- **`src/lib/prompts.ts`**: Optimized prompts for Claude AI analysis
- **`src/app/api/analyze/route.ts`**: Main analysis API endpoint
- **`src/components/VulnerabilityCard.tsx`**: Interactive vulnerability display
- **`src/lib/types.ts`**: TypeScript interfaces for type safety

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

## 🔒 Security & Privacy

### Your Data is Safe

- **100% Local**: Everything runs on your machine - no data sent to external servers (except Anthropic API)
- **No Storage**: Your Solidity code is never stored anywhere
- **Private API Key**: Your API key stays in your `.env.local` file
- **No Tracking**: No analytics, no telemetry, no data collection

### Protect Your API Key

⚠️ **NEVER** share or commit your API key:

- ✅ Store it in `.env.local` (already in `.gitignore`)
- ✅ Keep it private and secure
- ❌ Never commit it to GitHub
- ❌ Never share it in Discord/Slack/etc.
- ❌ Never hardcode it in your code

If you accidentally expose your API key:
1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Revoke the exposed key immediately
3. Generate a new API key
4. Update your `.env.local` file

### Cost Control

- Each analysis costs approximately **$0.01 - $0.03** in API credits
- You control your spending through your Anthropic account
- Set usage limits in your Anthropic console
- Monitor your usage at [console.anthropic.com](https://console.anthropic.com/)

## 📊 Performance

| Metric | Value |
|--------|-------|
| **Analysis Time** | 10-15 seconds |
| **Code Size Limit** | 50KB |
| **Supported Versions** | Solidity 0.4.0+ |
| **Vulnerability Types** | 15+ categories |
| **False Positive Rate** | <5% |

## 🔧 Troubleshooting

### "API key required" error

**Problem**: You see an error message about missing API key.

**Solution**:
1. Make sure you created `.env.local` in the **root directory** (same level as `package.json`)
2. Check that your API key is correctly formatted: `ANTHROPIC_API_KEY=sk-ant-api03-...`
3. Restart the development server after creating `.env.local`:
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```

### "Invalid API key format" error

**Problem**: The API key format is not recognized.

**Solution**:
1. Verify your API key starts with `sk-ant-`
2. Make sure there are no extra spaces or quotes in `.env.local`
3. Copy the key directly from Anthropic console

### Analysis is slow or timing out

**Problem**: Analysis takes longer than expected.

**Solution**:
1. Check your internet connection
2. Verify your Anthropic account has available credits
3. Try with a smaller contract first to test

### Can't find `.env.local` file

**Problem**: The file is hidden or not visible.

**Solution**:
1. On Windows: Enable "Show hidden files" in File Explorer
2. On Mac/Linux: The file starts with `.` so it's hidden by default
3. Use your code editor (VS Code) to create the file - it will show hidden files

### Need help?

If you encounter other issues:
1. Check the [Anthropic Documentation](https://docs.anthropic.com/)
2. Open an issue on GitHub
3. Make sure you're using Node.js 18+


## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Anthropic** for Claude Sonnet 4 AI capabilities
- **OpenZeppelin** for security best practices reference
- **Consensys** for Solidity security guidelines
- **SWC Registry** for vulnerability classification

