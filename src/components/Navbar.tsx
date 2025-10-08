'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Shield, Home, Search, Github } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Shield className="h-8 w-8 text-blue-500" />
            <div className="flex flex-col">
              <span className="text-lg font-bold text-white leading-none">Smart Contract</span>
              <span className="text-xs text-slate-400 leading-none">Security Scanner</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link href="/">
              <Button
                variant="ghost"
                className={cn(
                  'gap-2 text-slate-300 hover:text-white hover:bg-slate-800/50',
                  isActive('/') && 'bg-slate-800 text-white'
                )}
              >
                <Home className="h-4 w-4" />
                Home
              </Button>
            </Link>

            <Link href="/scan">
              <Button
                variant="ghost"
                className={cn(
                  'gap-2 text-slate-300 hover:text-white hover:bg-slate-800/50',
                  isActive('/scan') && 'bg-slate-800 text-white'
                )}
              >
                <Search className="h-4 w-4" />
                Scan Contract
              </Button>
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Vicent00/smart-contract-analyzer-IA"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block"
            >
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-800/50">
                <Github className="h-5 w-5" />
              </Button>
            </a>

            {!isActive('/scan') && (
              <Link href="/scan">
                <Button size="sm" className="md:size-default bg-blue-600 hover:bg-blue-700 text-white">
                  <Shield className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Start Scanning</span>
                  <span className="sm:hidden">Scan</span>
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden flex items-center gap-1 pb-3">
          <Link href="/" className="flex-1">
            <Button
              variant="ghost"
              className={cn(
                'w-full gap-2 text-slate-300 hover:text-white hover:bg-slate-800/50',
                isActive('/') && 'bg-slate-800 text-white'
              )}
              size="sm"
            >
              <Home className="h-4 w-4" />
              Home
            </Button>
          </Link>

          <Link href="/scan" className="flex-1">
            <Button
              variant="ghost"
              className={cn(
                'w-full gap-2 text-slate-300 hover:text-white hover:bg-slate-800/50',
                isActive('/scan') && 'bg-slate-800 text-white'
              )}
              size="sm"
            >
              <Search className="h-4 w-4" />
              Scan
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
