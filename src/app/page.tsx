import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Bug, Zap, CheckCircle, AlertTriangle, Lock } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 animated-grid opacity-50" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 glass-card glass-card-hover rounded-full px-5 py-2.5 mb-8 shine-effect">
              <Zap className="h-4 w-4 text-blue-400 animate-pulse" />
              <span className="text-sm text-blue-300 font-medium">AI-Powered Security Analysis</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Secure Your Smart Contracts
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient">
                Before Deployment
              </span>
            </h2>

            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Advanced AI-powered analysis to detect critical vulnerabilities in your Solidity code.
              Get detailed reports with actionable recommendations in seconds.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/scan">
                <Button size="lg" className="text-lg px-8 py-6 glow-effect pulse-glow shine-effect group">
                  <Shield className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  Analyze Contract
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass-card glass-card-hover">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="glass-card glass-card-hover rounded-xl p-8 text-center group shine-effect transform transition-transform hover:scale-105">
            <div className="text-5xl font-bold text-blue-400 mb-3 group-hover:scale-110 transition-transform">15+</div>
            <div className="text-slate-300 font-medium">Vulnerability Types Detected</div>
          </div>
          <div className="glass-card glass-card-hover rounded-xl p-8 text-center group shine-effect transform transition-transform hover:scale-105">
            <div className="text-5xl font-bold text-green-400 mb-3 group-hover:scale-110 transition-transform">&lt;15s</div>
            <div className="text-slate-300 font-medium">Average Scan Time</div>
          </div>
          <div className="glass-card glass-card-hover rounded-xl p-8 text-center group shine-effect transform transition-transform hover:scale-105">
            <div className="text-5xl font-bold text-purple-400 mb-3 group-hover:scale-110 transition-transform">100%</div>
            <div className="text-slate-300 font-medium">Free & Open Source</div>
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
          <Card className="glass-card glass-card-hover shine-effect group transition-all hover:scale-105">
            <CardHeader>
              <div className="mb-4 inline-flex p-3 bg-red-500/10 rounded-xl group-hover:bg-red-500/20 transition-colors">
                <AlertTriangle className="h-8 w-8 text-red-400 group-hover:scale-110 transition-transform" />
              </div>
              <CardTitle className="text-white text-xl mb-2">Reentrancy Detection</CardTitle>
              <CardDescription className="text-slate-300">
                Identify dangerous reentrancy vulnerabilities that can lead to fund drainage
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="glass-card glass-card-hover shine-effect group transition-all hover:scale-105">
            <CardHeader>
              <div className="mb-4 inline-flex p-3 bg-orange-500/10 rounded-xl group-hover:bg-orange-500/20 transition-colors">
                <Lock className="h-8 w-8 text-orange-400 group-hover:scale-110 transition-transform" />
              </div>
              <CardTitle className="text-white text-xl mb-2">Access Control</CardTitle>
              <CardDescription className="text-slate-300">
                Detect missing or incorrect access modifiers that expose critical functions
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="glass-card glass-card-hover shine-effect group transition-all hover:scale-105">
            <CardHeader>
              <div className="mb-4 inline-flex p-3 bg-yellow-500/10 rounded-xl group-hover:bg-yellow-500/20 transition-colors">
                <Bug className="h-8 w-8 text-yellow-400 group-hover:scale-110 transition-transform" />
              </div>
              <CardTitle className="text-white text-xl mb-2">Integer Issues</CardTitle>
              <CardDescription className="text-slate-300">
                Find overflow/underflow vulnerabilities in older Solidity versions
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="glass-card glass-card-hover shine-effect group transition-all hover:scale-105">
            <CardHeader>
              <div className="mb-4 inline-flex p-3 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors">
                <Shield className="h-8 w-8 text-blue-400 group-hover:scale-110 transition-transform" />
              </div>
              <CardTitle className="text-white text-xl mb-2">Unchecked Calls</CardTitle>
              <CardDescription className="text-slate-300">
                Detect unchecked external calls that can fail silently
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="glass-card glass-card-hover shine-effect group transition-all hover:scale-105">
            <CardHeader>
              <div className="mb-4 inline-flex p-3 bg-purple-500/10 rounded-xl group-hover:bg-purple-500/20 transition-colors">
                <Zap className="h-8 w-8 text-purple-400 group-hover:scale-110 transition-transform" />
              </div>
              <CardTitle className="text-white text-xl mb-2">Gas Optimizations</CardTitle>
              <CardDescription className="text-slate-300">
                Get recommendations for gas-efficient code patterns
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="glass-card glass-card-hover shine-effect group transition-all hover:scale-105">
            <CardHeader>
              <div className="mb-4 inline-flex p-3 bg-green-500/10 rounded-xl group-hover:bg-green-500/20 transition-colors">
                <CheckCircle className="h-8 w-8 text-green-400 group-hover:scale-110 transition-transform" />
              </div>
              <CardTitle className="text-white text-xl mb-2">Best Practices</CardTitle>
              <CardDescription className="text-slate-300">
                Ensure your code follows Solidity security best practices
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-center max-w-4xl mx-auto overflow-hidden group">
          {/* Animated shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Ready to Secure Your Contract?
            </h3>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Upload your Solidity code and get a comprehensive security report in seconds
            </p>
            <Link href="/scan">
              <Button size="lg" variant="secondary" className="text-lg px-10 py-7 shadow-2xl hover:shadow-white/20 transition-all hover:scale-105">
                <Shield className="mr-2 h-6 w-6" />
                Start Free Scan
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 glass-card mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-slate-400">
          <p className="text-sm">
            Built with Next.js and Claude AI | Open Source Security Scanner
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
}
