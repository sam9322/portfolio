import React, { useState } from 'react';
import { Briefcase, GraduationCap, MapPin, Calendar, CheckCircle, FileText, Sparkles, Award } from './Icons';
import { personalInfo, experienceData, educationData, certificationsData } from '../data/portfolioData';

export default function About({ onToast }) {
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-100/60 dark:bg-slate-950/40 border-t border-slate-200 dark:border-slate-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 text-xs font-mono mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BACKGROUND & EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About <span className="gradient-text">Samiksha Walbe</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Bio & Key Strengths (Left 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-8 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 backdrop-blur-xl shadow-lg dark:shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                Engineering AI Solutions & Web Applications
              </h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4 text-base">
                {personalInfo.bio}
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm mb-6">
                Currently pursuing B.Tech in CSE (Artificial Intelligence & Machine Learning) at Matoshri Pratishthan School of Engineering, Nanded (DBATU).
              </p>

              {/* Highlights List */}
              <div className="space-y-3 mb-6 border-t border-slate-200 dark:border-slate-800/80 pt-5">
                {[
                  "Machine Learning & Deep Learning Models",
                  "Python, C++ & React.js Web Development",
                  "OpenCV Real-Time Face Recognition",
                  "Firebase & MySQL Relational Database Sync",
                  "Problem Solving, Teamwork & Critical Thinking"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Download Resume Button */}
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => onToast && onToast("Opening Samiksha's Resume...")}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold transition-all duration-300 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] active:scale-[0.98] shimmer-btn"
              >
                <FileText className="w-4 h-4" />
                <span>View Full Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Interactive Timeline Tabs (Right 7 cols) */}
          <div className="lg:col-span-7">
            
            {/* Timeline Tab Navigation */}
            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-200/80 dark:bg-slate-900/80 border border-slate-300/80 dark:border-slate-800 mb-8 max-w-lg shadow-inner">
              <button
                onClick={() => setActiveTab('experience')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'experience'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Experience</span>
              </button>

              <button
                onClick={() => setActiveTab('education')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'education'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </button>

              <button
                onClick={() => setActiveTab('certifications')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'certifications'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Certifications</span>
              </button>
            </div>

            {/* Experience List */}
            {activeTab === 'experience' && (
              <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-purple-500 before:to-slate-300 dark:before:to-slate-800">
                {experienceData.map((item) => (
                  <div key={item.id} className="relative pl-10 group">
                    <div className="absolute left-2 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-2 border-indigo-500 group-hover:scale-125 group-hover:bg-indigo-500 transition-all"></div>
                    
                    <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/90 dark:border-slate-800/80 hover:border-indigo-500/40 shadow-sm dark:shadow-none transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {item.role}
                        </h4>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-full border border-indigo-200 dark:border-indigo-500/30">
                          <Calendar className="w-3 h-3" />
                          {item.period}
                        </span>
                      </div>
                      
                      <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3 flex items-center gap-3">
                        <span>{item.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="w-3 h-3" /> {item.location}
                        </span>
                      </div>

                      <p className="text-slate-700 dark:text-slate-300 text-sm mb-4 leading-relaxed">
                        {item.description}
                      </p>

                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                        {item.highlights.map((h, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Education List */}
            {activeTab === 'education' && (
              <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:to-slate-300 dark:before:to-slate-800">
                {educationData.map((item) => (
                  <div key={item.id} className="relative pl-10 group">
                    <div className="absolute left-2 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-2 border-cyan-500 group-hover:scale-125 group-hover:bg-cyan-500 transition-all"></div>
                    
                    <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/90 dark:border-slate-800/80 hover:border-cyan-500/40 shadow-sm dark:shadow-none transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {item.degree}
                        </h4>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/60 px-2.5 py-1 rounded-full border border-cyan-200 dark:border-cyan-500/30">
                          <Calendar className="w-3 h-3" />
                          {item.period}
                        </span>
                      </div>
                      
                      <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3 flex items-center gap-3">
                        <span>{item.institution}</span>
                        <span>•</span>
                        <span className="text-xs text-indigo-600 dark:text-indigo-400 font-mono font-semibold">{item.grade}</span>
                      </div>

                      <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Certifications List */}
            {activeTab === 'certifications' && (
              <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-gradient-to-b before:from-purple-500 before:to-slate-300 dark:before:to-slate-800">
                {certificationsData.map((cert) => (
                  <div key={cert.id} className="relative pl-10 group">
                    <div className="absolute left-2 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-2 border-purple-500 group-hover:scale-125 group-hover:bg-purple-500 transition-all"></div>
                    
                    <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/90 dark:border-slate-800/80 hover:border-purple-500/40 shadow-sm dark:shadow-none transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {cert.title}
                        </h4>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-500/30">
                          <Calendar className="w-3 h-3" />
                          {cert.date}
                        </span>
                      </div>
                      
                      <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">
                        Issued by: <span className="text-slate-900 dark:text-slate-200">{cert.issuer}</span>
                      </div>

                      <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                        ✓ {cert.credential}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
