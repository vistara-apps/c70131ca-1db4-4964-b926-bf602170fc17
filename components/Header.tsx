'use client';

import Link from 'next/link';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { FileText, Award, User } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 glass-card border-b border-gray-700">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">AI Resume Tailor</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/optimize" className="text-fg hover:text-primary transition-colors duration-200">
              Optimize Resume
            </Link>
            <Link href="/skills" className="text-fg hover:text-primary transition-colors duration-200">
              Skills & Endorsements
            </Link>
            <Link href="/profile" className="text-fg hover:text-primary transition-colors duration-200">
              Profile
            </Link>
          </nav>
          
          <Wallet>
            <ConnectWallet>
              <div className="flex items-center space-x-2">
                <Avatar className="w-8 h-8" />
                <Name className="text-sm font-medium" />
              </div>
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    </header>
  );
}
