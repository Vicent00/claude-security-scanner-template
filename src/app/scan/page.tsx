'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import CodeEditor from '@/components/CodeEditor';
import Navbar from '@/components/Navbar';
import { Upload, FileCode, Loader2, AlertCircle, Shield } from 'lucide-react';
import { EXAMPLE_VULNERABLE_CONTRACT } from '@/lib/prompts';
import type { AnalyzeResponse } from '@/lib/types';

export default function ScanPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.sol')) {
      setError('Please upload a valid Solidity (.sol) file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setCode(content);
      setError(null);
    };
    reader.onerror = () => {
      setError('Error reading file');
    };
    reader.readAsText(file);
  };

  const loadExampleContract = () => {
    setCode(EXAMPLE_VULNERABLE_CONTRACT);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!code.trim()) {
      setError('Please enter or upload Solidity code');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      });

      const data: AnalyzeResponse = await response.json();

      if (!data.success) {
        setError(data.error || 'Analysis failed');
        setIsAnalyzing(false);
        return;
      }

      // Store results in sessionStorage and navigate to results page
      if (data.data) {
        sessionStorage.setItem('analysisResult', JSON.stringify(data.data));
        sessionStorage.setItem('contractCode', code);
        router.push('/results');
      }
    } catch (err) {
      console.error('Error analyzing contract:', err);
      setError('Network error. Please try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Analyze Smart Contract</h2>
          <p className="text-slate-400">
            Upload your Solidity code or paste it directly into the editor below
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 mb-6">
          <Button
            variant="outline"
            onClick={() => document.getElementById('file-upload')?.click()}
            disabled={isAnalyzing}
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload .sol File
          </Button>
          <input
            id="file-upload"
            type="file"
            accept=".sol"
            onChange={handleFileUpload}
            className="hidden"
          />

          <Button variant="outline" onClick={loadExampleContract} disabled={isAnalyzing}>
            <FileCode className="mr-2 h-4 w-4" />
            Load Example Contract
          </Button>

          <div className="ml-auto">
            <Button
              size="lg"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !code.trim()}
              className="min-w-[200px]"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Shield className="mr-2 h-4 w-4" />
                  Analyze Contract
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Code Editor */}
        <Card className="bg-slate-900/50 border-slate-800 p-0 overflow-hidden">
          <CodeEditor value={code} onChange={setCode} height="600px" readOnly={isAnalyzing} />
        </Card>

        {/* Info */}
        <div className="mt-6 text-center text-slate-400 text-sm">
          <p>
            Your code is analyzed securely and is not stored on our servers.
            <br />
            Analysis typically takes 10-15 seconds.
          </p>
        </div>
      </main>
    </div>
  );
}
