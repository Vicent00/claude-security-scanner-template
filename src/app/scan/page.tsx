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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 animated-grid opacity-30" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-40 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      
      <div className="relative z-10">
        <Navbar />

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-white mb-3">Analyze Smart Contract</h2>
            <p className="text-slate-300 text-lg">
              Upload your Solidity code or paste it directly into the editor below
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 mb-6">
            <Button
              variant="outline"
              onClick={() => document.getElementById('file-upload')?.click()}
              disabled={isAnalyzing}
              className="glass-card glass-card-hover"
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

            <Button 
              variant="outline" 
              onClick={loadExampleContract} 
              disabled={isAnalyzing}
              className="glass-card glass-card-hover"
            >
              <FileCode className="mr-2 h-4 w-4" />
              Load Example Contract
            </Button>

            <div className="ml-auto">
              <Button
                size="lg"
                onClick={handleAnalyze}
                disabled={isAnalyzing || !code.trim()}
                className={`min-w-[200px] ${isAnalyzing ? '' : 'pulse-glow glow-effect'}`}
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
            <Alert variant="destructive" className="mb-6 glass-card border-red-500/50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Code Editor */}
          <Card className="glass-card border-white/10 p-0 overflow-hidden shadow-2xl shadow-blue-500/10">
            <CodeEditor value={code} onChange={setCode} height="600px" readOnly={isAnalyzing} />
          </Card>

          {/* Info */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 glass-card rounded-full px-6 py-3">
              <Shield className="h-4 w-4 text-green-400" />
              <p className="text-slate-300 text-sm">
                Your code is analyzed securely and never stored on our servers
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
