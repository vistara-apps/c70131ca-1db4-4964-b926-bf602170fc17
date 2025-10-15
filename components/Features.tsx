'use client';

import { FileText, Target, Award, Users } from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'Instant Resume Preview',
    description: 'Upload your resume and job description to receive immediate visual preview with keyword matches and ATS compatibility analysis.',
  },
  {
    icon: Target,
    title: 'Keyword Optimization',
    description: 'Get comprehensive reports of critical keywords with suggestions for incorporating them into your resume effectively.',
  },
  {
    icon: Users,
    title: 'Skill Endorsements',
    description: 'Generate Farcaster Frames showcasing your skills and get endorsed by your professional network for verifiable social proof.',
  },
  {
    icon: Award,
    title: 'Tokenized Credentials',
    description: 'Earn soul-bound ERC-721 badges on Base for verified achievements, creating immutable proof of your professional accomplishments.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-surface/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powerful Features for <span className="text-gradient">Career Success</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to optimize your resume and build verifiable professional credentials
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="glass-card p-6 hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
