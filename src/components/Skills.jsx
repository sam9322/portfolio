import React, { useState } from 'react';
import { Code2, Server, Wrench, Sparkles, CheckCircle2, Cpu, FileCode, Database, Terminal, Layout } from './Icons';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-6 h-6 text-indigo-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-cyan-400" />;
      case 'Server': return <Server className="w-6 h-6 text-purple-400" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-emerald-400" />;
      default: return <Cpu className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 text-xs font-mono mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>RESUME TECHNICAL SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skills & <span className="gradient-text">Proficiencies</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mt-4">
            Categorized technical skills in Artificial Intelligence, Machine Learning, Web Development, Databases, and Development Tools directly from my resume.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full mt-4"></div>
        </div>

        {/* 4 Category Skill Cards Grid (2x2 on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((cat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 backdrop-blur-xl hover:border-indigo-500/40 transition-all duration-300 shadow-lg dark:shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm">
                    {getCategoryIcon(cat.icon)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {cat.category}
                    </h3>
                    <span className="text-xs text-slate-600 dark:text-slate-400 font-mono">
                      {cat.description}
                    </span>
                  </div>
                </div>

                {/* Skills list with animated progress meter */}
                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="group relative"
                    >
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 opacity-80" />
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress bar container */}
                      <div className="w-full h-2.5 bg-slate-200/90 dark:bg-slate-950 rounded-full overflow-hidden p-[1px] border border-slate-300/80 dark:border-slate-800/80">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom footer tag */}
              <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500 font-mono">
                <span>Verified Resume Skills</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">★ High Competency</span>
              </div>
            </div>
          ))}
        </div>

        {/* Resume Skill Badges Marquee Bar */}
        <div className="mt-16 p-6 rounded-2xl bg-white/80 dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800/80 flex flex-wrap items-center justify-center gap-3 shadow-md dark:shadow-none">
          {[
            "Python", "C++", "React.js", "HTML5", "CSS3", "Responsive Design",
            "Machine Learning", "Deep Learning", "Data Analysis", "Data Preprocessing", "Model Evaluation",
            "Prompt Engineering", "Generative AI Tools", "MySQL", "Firebase", "Git & GitHub",
            "VS Code", "Google Colab", "Jupyter Notebook", "Problem Solving", "Teamwork"
          ].map((tech, idx) => (
            <span
              key={idx}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/50 hover:bg-white dark:hover:bg-slate-900 transition-all cursor-default shadow-sm"
            >
              #{tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
