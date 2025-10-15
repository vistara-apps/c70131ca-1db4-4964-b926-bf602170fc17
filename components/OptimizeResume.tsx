'use client';

import { useState } from 'react';
import { Upload, FileText, Sparkles, Download, Award } from 'lucide-react';

export function OptimizeResume() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResult({
        matchScore: 87,
        missingKeywords: ['React', 'TypeScript', 'Next.js', 'Blockchain'],
        presentKeywords: ['JavaScript', 'Node.js', 'API Development'],
        suggestions: [
          'Add "React" and "TypeScript" to your technical skills section',
          'Highlight your experience with modern web frameworks',
          'Include blockchain-related projects if applicable',
          'Emphasize your API development experience',
        ],
        atsCompatibility: 92,
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Optimize Your <span className="text-gradient">Resume</span>
        </h1>
        <p className="text-xl text-gray-400">
          Upload your resume and job description to get AI-powered optimization suggestions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Resume Upload */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-primary" />
            Upload Resume
          </h2>
          
          <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-primary transition-colors duration-200 cursor-pointer">
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileUpload}
              className="hidden"
              id="resume-upload"
            />
            <label htmlFor="resume-upload" className="cursor-pointer">
              <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              {resumeFile ? (
                <div>
                  <p className="text-primary font-medium">{resumeFile.name}</p>
                  <p className="text-sm text-gray-400 mt-2">Click to change file</p>
                </div>
              ) : (
                <div>
                  <p className="text-gray-400 mb-2">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500">PDF, DOC, or DOCX (max 5MB)</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Job Description */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-primary" />
            Job Description
          </h2>
          
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            className="input-field min-h-[200px] resize-none"
          />
        </div>
      </div>

      <div className="text-center mb-8">
        <button
          onClick={handleAnalyze}
          disabled={!resumeFile || !jobDescription || isAnalyzing}
          className="btn-primary"
        >
          {isAnalyzing ? (
            <>
              <Sparkles className="w-5 h-5 inline mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 inline mr-2" />
              Analyze Resume
            </>
          )}
        </button>
      </div>

      {/* Analysis Results */}
      {analysisResult && (
        <div className="space-y-6 animate-fade-in">
          {/* Score Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4">Match Score</h3>
              <div className="flex items-center justify-between">
                <div className="text-4xl font-bold text-primary">{analysisResult.matchScore}%</div>
                <div className="text-sm text-gray-400">Job Compatibility</div>
              </div>
              <div className="mt-4 h-2 bg-surface rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                  style={{ width: `${analysisResult.matchScore}%` }}
                />
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4">ATS Compatibility</h3>
              <div className="flex items-center justify-between">
                <div className="text-4xl font-bold text-success">{analysisResult.atsCompatibility}%</div>
                <div className="text-sm text-gray-400">Pass Rate</div>
              </div>
              <div className="mt-4 h-2 bg-surface rounded-full overflow-hidden">
                <div 
                  className="h-full bg-success transition-all duration-500"
                  style={{ width: `${analysisResult.atsCompatibility}%` }}
                />
              </div>
            </div>
          </div>

          {/* Keywords Analysis */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4">Keyword Analysis</h3>
            
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-400 mb-3">Missing Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {analysisResult.missingKeywords.map((keyword: string, index: number) => (
                  <span key={index} className="badge bg-warning/20 text-warning border border-warning/30">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-400 mb-3">Present Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {analysisResult.presentKeywords.map((keyword: string, index: number) => (
                  <span key={index} className="badge-success">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Suggestions */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4">Optimization Suggestions</h3>
            <ul className="space-y-3">
              {analysisResult.suggestions.map((suggestion: string, index: number) => (
                <li key={index} className="flex items-start">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    <span className="text-primary text-sm font-bold">{index + 1}</span>
                  </div>
                  <span className="text-gray-300">{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary flex-1">
              <Download className="w-5 h-5 inline mr-2" />
              Download Optimized Resume
            </button>
            <button className="btn-secondary flex-1">
              <Award className="w-5 h-5 inline mr-2" />
              Mint Optimization Badge
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
