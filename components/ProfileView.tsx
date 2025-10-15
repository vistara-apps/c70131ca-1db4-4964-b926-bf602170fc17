'use client';

import { useState } from 'react';
import { Avatar, Name } from '@coinbase/onchainkit/identity';
import { Award, FileText, Users, ExternalLink } from 'lucide-react';

export function ProfileView() {
  const [badges] = useState([
    { id: '1', name: 'Resume Optimizer', description: 'Optimized 10+ resumes', date: '2024-01-15' },
    { id: '2', name: 'React Expert', description: '50+ endorsements', date: '2024-01-10' },
    { id: '3', name: 'Blockchain Developer', description: 'Verified credentials', date: '2024-01-05' },
  ]);

  const [resumes] = useState([
    { id: '1', title: 'Software Engineer Resume', optimizedFor: 'Tech Startup', date: '2024-01-20', score: 92 },
    { id: '2', title: 'Full Stack Developer Resume', optimizedFor: 'Enterprise', date: '2024-01-18', score: 88 },
  ]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Professional <span className="text-gradient">Profile</span>
        </h1>
        <p className="text-xl text-gray-400">
          Your verifiable onchain professional identity
        </p>
      </div>

      {/* Profile Header */}
      <div className="glass-card p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <Avatar className="w-24 h-24" />
          <div className="flex-1 text-center md:text-left">
            <Name className="text-2xl font-bold mb-2" />
            <p className="text-gray-400 mb-4">Professional Resume Optimizer</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <div className="flex items-center text-sm">
                <FileText className="w-4 h-4 mr-2 text-primary" />
                <span>{resumes.length} Optimized Resumes</span>
              </div>
              <div className="flex items-center text-sm">
                <Award className="w-4 h-4 mr-2 text-primary" />
                <span>{badges.length} Badges Earned</span>
              </div>
              <div className="flex items-center text-sm">
                <Users className="w-4 h-4 mr-2 text-primary" />
                <span>127 Endorsements</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Credential Badges */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Award className="w-6 h-6 mr-2 text-primary" />
            Credential Badges
          </h2>
          <div className="space-y-4">
            {badges.map((badge) => (
              <div key={badge.id} className="glass-card p-4 hover:scale-105 transition-transform duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">{badge.name}</h3>
                      <p className="text-sm text-gray-400 mb-2">{badge.description}</p>
                      <p className="text-xs text-gray-500">Minted: {badge.date}</p>
                    </div>
                  </div>
                  <button className="text-primary hover:text-accent transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optimized Resumes */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <FileText className="w-6 h-6 mr-2 text-primary" />
            Optimized Resumes
          </h2>
          <div className="space-y-4">
            {resumes.map((resume) => (
              <div key={resume.id} className="glass-card p-4 hover:scale-105 transition-transform duration-200">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold mb-1">{resume.title}</h3>
                    <p className="text-sm text-gray-400">Optimized for: {resume.optimizedFor}</p>
                  </div>
                  <div className="badge-primary">
                    {resume.score}%
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{resume.date}</span>
                  <button className="text-primary hover:text-accent transition-colors">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
