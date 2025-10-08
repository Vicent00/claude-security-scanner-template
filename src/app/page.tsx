import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Bug, Zap, CheckCircle, AlertTriangle, Lock } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-8">
            <Zap className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-blue-300">AI-Powered Security Analysis</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Secure Your Smart Contracts
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Before Deployment
            </span>
          </h2>

          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Advanced AI-powered analysis to detect critical vulnerabilities in your Solidity code.
            Get detailed reports with actionable recommendations in seconds.
          </p>

          <div className="flex gap-4 justify-center">
            <Link href="/scan">
              <Button size="lg" className="text-lg px-8 py-6">
                <Shield className="mr-2 h-5 w-5" />
                Analyze Contract
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">15+</div>
            <div className="text-slate-400">Vulnerability Types Detected</div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">&lt;15s</div>
            <div className="text-slate-400">Average Scan Time</div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
            <div className="text-slate-400">Free & Open Source</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Comprehensive Security Analysis
          </h3>
          <p className="text-slate-400 text-lg">
            Detect the most critical vulnerabilities in smart contracts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <div className="mb-2">
                <AlertTriangle className="h-8 w-8 text-red-500" />
              </div>
              <CardTitle className="text-white">Reentrancy Detection</CardTitle>
              <CardDescription>
                Identify dangerous reentrancy vulnerabilities that can lead to fund drainage
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <div className="mb-2">
                <Lock className="h-8 w-8 text-orange-500" />
              </div>
              <CardTitle className="text-white">Access Control</CardTitle>
              <CardDescription>
                Detect missing or incorrect access modifiers that expose critical functions
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <div className="mb-2">
                <Bug className="h-8 w-8 text-yellow-500" />
              </div>
              <CardTitle className="text-white">Integer Issues</CardTitle>
              <CardDescription>
                Find overflow/underflow vulnerabilities in older Solidity versions
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <div className="mb-2">
                <Shield className="h-8 w-8 text-blue-500" />
              </div>
              <CardTitle className="text-white">Unchecked Calls</CardTitle>
              <CardDescription>
                Detect unchecked external calls that can fail silently
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <div className="mb-2">
                <Zap className="h-8 w-8 text-purple-500" />
              </div>
              <CardTitle className="text-white">Gas Optimizations</CardTitle>
              <CardDescription>
                Get recommendations for gas-efficient code patterns
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <div className="mb-2">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <CardTitle className="text-white">Best Practices</CardTitle>
              <CardDescription>
                Ensure your code follows Solidity security best practices
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Secure Your Contract?
          </h3>
          <p className="text-blue-100 text-lg mb-8">
            Upload your Solidity code and get a comprehensive security report in seconds
          </p>
          <Link href="/scan">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              <Shield className="mr-2 h-5 w-5" />
              Start Free Scan
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-slate-400">
          <p>
            Built with Next.js and Claude AI | Open Source Security Scanner
          </p>
        </div>
      </footer>
    </div>
  );
}
