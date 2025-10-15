'use client';

import { useState } from 'react';
import { Plus, Users, Share2, Award } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  endorsements: number;
  endorsed: boolean;
}

export function SkillEndorsements() {
  const [skills, setSkills] = useState<Skill[]>([
    { id: '1', name: 'React.js', endorsements: 24, endorsed: false },
    { id: '2', name: 'TypeScript', endorsements: 18, endorsed: false },
    { id: '3', name: 'Next.js', endorsements: 15, endorsed: false },
    { id: '4', name: 'Blockchain Development', endorsements: 12, endorsed: false },
    { id: '5', name: 'Smart Contracts', endorsements: 10, endorsed: false },
  ]);

  const [showAddSkill, setShowAddSkill] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const handleEndorse = (skillId: string) => {
    setSkills(skills.map(skill => 
      skill.id === skillId 
        ? { ...skill, endorsements: skill.endorsements + 1, endorsed: true }
        : skill
    ));
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      const skill: Skill = {
        id: Date.now().toString(),
        name: newSkill,
        endorsements: 0,
        endorsed: false,
      };
      setSkills([...skills, skill]);
      setNewSkill('');
      setShowAddSkill(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Skills & <span className="text-gradient">Endorsements</span>
        </h1>
        <p className="text-xl text-gray-400">
          Showcase your skills and get endorsed by your professional network
        </p>
      </div>

      <div className="glass-card p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Your Skills</h2>
          <button
            onClick={() => setShowAddSkill(!showAddSkill)}
            className="btn-primary"
          >
            <Plus className="w-5 h-5 inline mr-2" />
            Add Skill
          </button>
        </div>

        {showAddSkill && (
          <div className="mb-6 p-4 bg-surface rounded-lg animate-fade-in">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Enter skill name..."
              className="input-field mb-3"
              onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
            />
            <div className="flex gap-2">
              <button onClick={handleAddSkill} className="btn-primary">
                Add
              </button>
              <button onClick={() => setShowAddSkill(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((skill) => (
            <div key={skill.id} className="glass-card p-4 hover:scale-105 transition-transform duration-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-lg">{skill.name}</h3>
                <div className="flex items-center text-sm text-gray-400">
                  <Users className="w-4 h-4 mr-1" />
                  {skill.endorsements}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEndorse(skill.id)}
                  disabled={skill.endorsed}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    skill.endorsed
                      ? 'bg-success/20 text-success border border-success/30 cursor-not-allowed'
                      : 'bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20'
                  }`}
                >
                  {skill.endorsed ? 'Endorsed' : 'Endorse'}
                </button>
                <button className="px-4 py-2 bg-surface rounded-lg hover:bg-opacity-80 transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <Award className="w-6 h-6 mr-2 text-primary" />
          Skill Badges
        </h2>
        <p className="text-gray-400 mb-6">
          Earn verifiable onchain badges when your skills reach endorsement milestones
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { threshold: 10, label: 'Bronze', color: 'from-orange-600 to-orange-400' },
            { threshold: 25, label: 'Silver', color: 'from-gray-400 to-gray-200' },
            { threshold: 50, label: 'Gold', color: 'from-yellow-600 to-yellow-400' },
          ].map((badge, index) => (
            <div key={index} className="glass-card p-4 text-center">
              <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center`}>
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-1">{badge.label} Badge</h3>
              <p className="text-sm text-gray-400">{badge.threshold}+ endorsements</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
