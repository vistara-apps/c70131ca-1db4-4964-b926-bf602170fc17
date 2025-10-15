'use client';

import Link from 'next/link';
import { FileText, Sparkles, Award } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Powered by AI & Base Blockchain</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Optimize Your Resume,<br />
            <span className="text-gradient">Build Verifiable Credentials</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            AI-driven resume optimization tailored to specific job postings. Create verifiable onchain credentials and get endorsed by your professional network.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/optimize" className="btn-primary w-full sm:w-auto">
              <FileText className="w-5 h-5 inline mr-2" />
              Optimize Resume Now
            </Link>
            <Link href="/skills" className="btn-secondary w-full sm:w-auto">
              <Award className="w-5 h-5 inline mr-2" />
              View Skills & Badges
            </Link>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="metric-card">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-gray-400">ATS Pass Rate</div>
            </div>
            <div className="metric-card">
              <div className="text-3xl font-bold text-primary mb-2">10K+</div>
              <div className="text-sm text-gray-400">Resumes Optimized</div>
            </div>
            <div className="metric-card">
              <div className="text-3xl font-bold text-primary mb-2">5K+</div>
              <div className="text-sm text-gray-400">Credentials Issued</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
