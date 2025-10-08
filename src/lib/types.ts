// Tipos TypeScript para el Smart Contract Security Scanner

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type VulnerabilityType =
  | 'reentrancy'
  | 'access-control'
  | 'unchecked-call'
  | 'tx-origin'
  | 'integer-overflow'
  | 'delegatecall'
  | 'timestamp-dependence'
  | 'floating-pragma'
  | 'outdated-compiler'
  | 'dos'
  | 'front-running'
  | 'signature-replay'
  | 'selfdestruct'
  | 'missing-events'
  | 'gas-optimization';

export interface Vulnerability {
  id: string;
  type: VulnerabilityType;
  severity: Severity;
  title: string;
  description: string;
  line: number;
  function?: string;
  codeSnippet: string;
  impact: string;
  recommendation: string;
  references: string[];
}

export interface AnalysisStats {
  critical: number;
  high: number;
  medium: number;
  low: number;
  info: number;
}

export interface AnalysisResult {
  contractName: string;
  vulnerabilities: Vulnerability[];
  score: number; // 0-100
  stats: AnalysisStats;
  summary: string;
  positiveFindings: string[];
  analyzedAt: string;
}

export interface AnalyzeRequest {
  code: string;
}

export interface AnalyzeResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
}

// Respuesta esperada de Claude API
export interface ClaudeAnalysisResponse {
  contractName: string;
  vulnerabilities: Vulnerability[];
  summary: string;
  positiveFindings: string[];
}
