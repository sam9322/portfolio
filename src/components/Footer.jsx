import React from 'react';
import { ArrowUp, Github, Linkedin, Twitter, Dribbble, Heart } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-slate-200 dark:border-slate-800/80">
          
          {/* Brand info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#home" className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-[2px] shadow-sm">
                <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400">
                  S
                </div>
              </div>
              <span className="font-extrabold text-xl text-slate-900 dark:text-white tracking-tight">
                Samiksha
              </span>
            </a>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-sm">
              Full Stack Engineer & UI/UX Developer. Building high quality web experiences with React, Next.js, and modern CSS.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a href="#home" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-indigo-600 dark:hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Projects</a>
            <a href="#services" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Services</a>
            <a href="#contact" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Contact</a>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
                <Github className="w-4 h-4" />
              </a>
              <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={personalInfo.socials.twitter} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={personalInfo.socials.dribbble} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
                <Dribbble className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/30"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Samiksha. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with React.js & <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for excellence.
          </p>
        </div>

      </div>
    </footer>
  );
}
