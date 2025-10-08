import { NextRequest, NextResponse } from 'next/server';
import { analyzeContract } from '@/lib/claude';
import { buildAnalysisPrompt } from '@/lib/prompts';
import type {
  AnalyzeRequest,
  AnalyzeResponse,
  AnalysisResult,
  ClaudeAnalysisResponse,
  Vulnerability,
  AnalysisStats,
} from '@/lib/types';

// Validar que el código sea Solidity válido
function validateSolidityCode(code: string): { valid: boolean; error?: string } {
  if (!code || code.trim().length === 0) {
    return { valid: false, error: 'El código no puede estar vacío' };
  }

  if (code.length > 50000) {
    return { valid: false, error: 'El código es demasiado largo (máximo 50KB)' };
  }

  if (!code.includes('pragma solidity')) {
    return { valid: false, error: 'El código debe contener una declaración pragma solidity' };
  }

  if (!code.includes('contract ') && !code.includes('interface ') && !code.includes('library ')) {
    return { valid: false, error: 'El código debe contener al menos un contract, interface o library' };
  }

  return { valid: true };
}

// Calcular score de seguridad basado en vulnerabilidades
function calculateSecurityScore(vulnerabilities: Vulnerability[]): number {
  let score = 100;

  vulnerabilities.forEach((vuln) => {
    switch (vuln.severity) {
      case 'critical':
        score -= 25;
        break;
      case 'high':
        score -= 15;
        break;
      case 'medium':
        score -= 8;
        break;
      case 'low':
        score -= 3;
        break;
      case 'info':
        score -= 1;
        break;
    }
  });

  return Math.max(0, score);
}

// Calcular estadísticas de vulnerabilidades
function calculateStats(vulnerabilities: Vulnerability[]): AnalysisStats {
  return vulnerabilities.reduce(
    (stats, vuln) => {
      stats[vuln.severity]++;
      return stats;
    },
    { critical: 0, high: 0, medium: 0, low: 0, info: 0 }
  );
}

export async function POST(request: NextRequest) {
  try {
    // Parsear el body
    const body: AnalyzeRequest = await request.json();
    const { code } = body;

    // Validar el código
    const validation = validateSolidityCode(code);
    if (!validation.valid) {
      return NextResponse.json<AnalyzeResponse>(
        {
          success: false,
          error: validation.error,
        },
        { status: 400 }
      );
    }

    // Construir el prompt
    const prompt = buildAnalysisPrompt(code);

    // Llamar a Claude API
    let responseText: string;
    try {
      responseText = await analyzeContract(code, prompt);
    } catch (error: unknown) {
      console.error('Error calling Claude API:', error);

      // Manejar errores específicos de la API
      if (error && typeof error === 'object' && 'type' in error) {
        const apiError = error as { type: string };
        
        if (apiError.type === 'rate_limit_error') {
          return NextResponse.json<AnalyzeResponse>(
            {
              success: false,
              error: 'Límite de solicitudes alcanzado. Por favor, intenta de nuevo en unos minutos.',
            },
            { status: 429 }
          );
        }

        if (apiError.type === 'invalid_request_error') {
          return NextResponse.json<AnalyzeResponse>(
            {
              success: false,
              error: 'Solicitud inválida. Verifica que el código sea válido.',
            },
            { status: 400 }
          );
        }
      }

      return NextResponse.json<AnalyzeResponse>(
        {
          success: false,
          error: 'Error al analizar el contrato. Por favor, intenta de nuevo.',
        },
        { status: 500 }
      );
    }

    // Parsear la respuesta JSON de Claude
    let claudeResponse: ClaudeAnalysisResponse;
    try {
      // Limpiar posibles bloques de código markdown
      const cleanedResponse = responseText
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();

      claudeResponse = JSON.parse(cleanedResponse);
    } catch (error) {
      console.error('Error parsing Claude response:', error);
      console.error('Response text:', responseText);
      return NextResponse.json<AnalyzeResponse>(
        {
          success: false,
          error: 'Error al procesar la respuesta del análisis. Por favor, intenta de nuevo.',
        },
        { status: 500 }
      );
    }

    // Calcular score y estadísticas
    const score = calculateSecurityScore(claudeResponse.vulnerabilities);
    const stats = calculateStats(claudeResponse.vulnerabilities);

    // Construir resultado completo
    const result: AnalysisResult = {
      contractName: claudeResponse.contractName,
      vulnerabilities: claudeResponse.vulnerabilities,
      score,
      stats,
      summary: claudeResponse.summary,
      positiveFindings: claudeResponse.positiveFindings || [],
      analyzedAt: new Date().toISOString(),
    };

    return NextResponse.json<AnalyzeResponse>(
      {
        success: true,
        data: result,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Unexpected error in analyze endpoint:', error);
    return NextResponse.json<AnalyzeResponse>(
      {
        success: false,
        error: 'Error inesperado al procesar la solicitud.',
      },
      { status: 500 }
    );
  }
}
