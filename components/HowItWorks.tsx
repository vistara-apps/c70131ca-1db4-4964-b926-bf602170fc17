'use client';

import { Upload, Sparkles, Award, Share2 } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Upload Resume & Job Description',
    description: 'Simply upload your current resume and paste the job description you\'re targeting.',
  },
  {
    icon: Sparkles,
    title: 'AI Analysis & Optimization',
    description: 'Our AI analyzes both documents and provides instant keyword matching and optimization suggestions.',
  },
  {
    icon: Award,
    title: 'Mint Credentials',
    description: 'Earn verifiable onchain badges for optimizations and achievements with gasless transactions.',
  },
  {
    icon: Share2,
    title: 'Share & Get Endorsed',
    description: 'Create skill endorsement frames and share on Farcaster to build your professional reputation.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Four simple steps to optimize your resume and build verifiable credentials
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="glass-card p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                  <step.icon className="w-8 h-8 text-primary" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
