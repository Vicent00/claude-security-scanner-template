'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import VulnerabilityCard from '@/components/VulnerabilityCard';
import Navbar from '@/components/Navbar';
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Download,
  Info,
} from 'lucide-react';
import type { AnalysisResult } from '@/lib/types';

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedResult = sessionStorage.getItem('analysisResult');
    if (!storedResult) {
      router.push('/scan');
      return;
    }

    try {
      const parsed: AnalysisResult = JSON.parse(storedResult);
      setResult(parsed);
    } catch (error) {
      console.error('Error parsing analysis result:', error);
      router.push('/scan');
    } finally {
      setLoading(false);
    }
  }, [router]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Needs Work';
    return 'Critical Issues';
  };

  const downloadReport = () => {
    if (!result) return;

    const report = {
      contractName: result.contractName,
      score: result.score,
      analyzedAt: result.analyzedAt,
      summary: result.summary,
      stats: result.stats,
      vulnerabilities: result.vulnerabilities,
      positiveFindings: result.positiveFindings,
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.contractName}-security-report.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-white">Loading results...</div>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Action Buttons */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/scan" className="inline-flex items-center text-slate-400 hover:text-white">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Scan
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" onClick={downloadReport} size="sm">
              <Download className="mr-2 h-4 w-4" />
              Download Report
            </Button>
            <Link href="/scan">
              <Button size="sm">
                <Shield className="mr-2 h-4 w-4" />
                New Scan
              </Button>
            </Link>
          </div>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Security Analysis Report</h2>
          <p className="text-slate-400">
            Contract: <span className="text-white font-mono">{result.contractName}</span>
          </p>
          <p className="text-slate-400 text-sm">
            Analyzed: {new Date(result.analyzedAt).toLocaleString()}
          </p>
        </div>

        {/* Security Score */}
        <Card className="bg-gradient-to-br from-slate-900/80 to-slate-900/50 border-slate-800 mb-8">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-white text-xl mb-4">Security Score</CardTitle>
            <div className={`text-7xl font-bold ${getScoreColor(result.score)} mb-2`}>
              {result.score}
              <span className="text-3xl">/100</span>
            </div>
            <CardDescription className="text-lg text-slate-300">
              {getScoreLabel(result.score)}
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card className="bg-red-900/20 border-red-800/30">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-red-400 mb-1">{result.stats.critical}</div>
              <div className="text-sm text-slate-400">Critical</div>
            </CardContent>
          </Card>

          <Card className="bg-orange-900/20 border-orange-800/30">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-orange-400 mb-1">{result.stats.high}</div>
              <div className="text-sm text-slate-400">High</div>
            </CardContent>
          </Card>

          <Card className="bg-yellow-900/20 border-yellow-800/30">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-1">{result.stats.medium}</div>
              <div className="text-sm text-slate-400">Medium</div>
            </CardContent>
          </Card>

          <Card className="bg-blue-900/20 border-blue-800/30">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">{result.stats.low}</div>
              <div className="text-sm text-slate-400">Low</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/20 border-gray-800/30">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-gray-400 mb-1">{result.stats.info}</div>
              <div className="text-sm text-slate-400">Info</div>
            </CardContent>
          </Card>
        </div>

        {/* Summary */}
        <Alert className="mb-8 bg-slate-900/50 border-slate-800">
          <Info className="h-4 w-4" />
          <AlertDescription className="text-slate-300">{result.summary}</AlertDescription>
        </Alert>

        {/* Positive Findings */}
        {result.positiveFindings && result.positiveFindings.length > 0 && (
          <Card className="bg-green-900/10 border-green-800/30 mb-8">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <CardTitle className="text-white">Positive Findings</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.positiveFindings.map((finding, index) => (
                  <li key={index} className="text-slate-300 text-sm flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                    {finding}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Vulnerabilities */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-6 w-6 text-orange-400" />
            <h3 className="text-2xl font-bold text-white">
              Vulnerabilities Found ({result.vulnerabilities.length})
            </h3>
          </div>

          {result.vulnerabilities.length === 0 ? (
            <Alert className="bg-green-900/20 border-green-800/30">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <AlertDescription className="text-green-300">
                No vulnerabilities detected! Your contract appears to follow security best
                practices.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="space-y-4">
              {/* Critical */}
              {result.vulnerabilities.filter((v) => v.severity === 'critical').length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-red-400 mb-3">Critical Issues</h4>
                  <div className="space-y-3">
                    {result.vulnerabilities
                      .filter((v) => v.severity === 'critical')
                      .map((vuln) => (
                        <VulnerabilityCard key={vuln.id} vulnerability={vuln} defaultExpanded />
                      ))}
                  </div>
                </div>
              )}

              {/* High */}
              {result.vulnerabilities.filter((v) => v.severity === 'high').length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-orange-400 mb-3">High Severity</h4>
                  <div className="space-y-3">
                    {result.vulnerabilities
                      .filter((v) => v.severity === 'high')
                      .map((vuln) => (
                        <VulnerabilityCard key={vuln.id} vulnerability={vuln} />
                      ))}
                  </div>
                </div>
              )}

              {/* Medium */}
              {result.vulnerabilities.filter((v) => v.severity === 'medium').length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-yellow-400 mb-3">Medium Severity</h4>
                  <div className="space-y-3">
                    {result.vulnerabilities
                      .filter((v) => v.severity === 'medium')
                      .map((vuln) => (
                        <VulnerabilityCard key={vuln.id} vulnerability={vuln} />
                      ))}
                  </div>
                </div>
              )}

              {/* Low */}
              {result.vulnerabilities.filter((v) => v.severity === 'low').length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-blue-400 mb-3">Low Severity</h4>
                  <div className="space-y-3">
                    {result.vulnerabilities
                      .filter((v) => v.severity === 'low')
                      .map((vuln) => (
                        <VulnerabilityCard key={vuln.id} vulnerability={vuln} />
                      ))}
                  </div>
                </div>
              )}

              {/* Info */}
              {result.vulnerabilities.filter((v) => v.severity === 'info').length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-400 mb-3">Informational</h4>
                  <div className="space-y-3">
                    {result.vulnerabilities
                      .filter((v) => v.severity === 'info')
                      .map((vuln) => (
                        <VulnerabilityCard key={vuln.id} vulnerability={vuln} />
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0">
          <CardContent className="pt-6 text-center">
            <p className="text-white text-lg mb-4">Want to scan another contract?</p>
            <Link href="/scan">
              <Button size="lg" variant="secondary">
                <Shield className="mr-2 h-4 w-4" />
                New Scan
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
