'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Brain } from 'lucide-react';

interface HeaderProps {
  showLogo?: boolean;
  logoSize?: 'small' | 'medium' | 'large';
}

export default function Header({ showLogo = true, logoSize = 'small' }: HeaderProps) {
  const logoSizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-16 h-16',
    large: 'w-24 h-24'
  };

  return (
    <header className="bg-slate-900/50 border-b border-purple-500/30">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            {showLogo ? (
              <Image
                src="/logo.png"
                alt="Schema Therapy Tool Logo"
                width={logoSize === 'large' ? 96 : logoSize === 'medium' ? 64 : 48}
                height={logoSize === 'large' ? 96 : logoSize === 'medium' ? 64 : 48}
                className="rounded-lg"
              />
            ) : (
              <Brain className={`${logoSizeClasses[logoSize]} text-purple-400`} />
            )}
            <span className="text-white font-bold text-lg">
              Schema Therapy Tool
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/education" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              About
            </Link>
            <Link 
              href="/assessment" 
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Start Assessment
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
