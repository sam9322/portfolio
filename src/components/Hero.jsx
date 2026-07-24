import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Twitter, Dribbble, Terminal, CheckCircle2, FileText } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const roles = [
    "Full Stack Engineer",
    "React.js Specialist",
    "UI/UX Craftsperson",
    "Problem Solver"
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === fullText) {
      typingSpeed = 2000; // Pause at end of word
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 400;
    }

    const timer = setTimeout(() => {
      setCurrentText(
        isDeleting 
          ? fullText.substring(0, currentText.length - 1)
          : fullText.substring(0, currentText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden">
      {/* Background glowing blurred orbs */}
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>
      
      {/* Grid Pattern Background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text (Left 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-mono mb-6 backdrop-blur-md shadow-sm dark:shadow-lg dark:shadow-indigo-950/40">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Hire & Remote Work</span>
            </div>

            {/* Main Greeting Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6">
              Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
            </h1>

            {/* Typewriter Dynamic Role */}
            <div className="h-12 sm:h-16 flex items-center mb-6">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-700 dark:text-slate-300 font-mono">
                I am a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 dark:from-cyan-400 dark:via-indigo-400 dark:to-purple-400 underline decoration-indigo-500/40 underline-offset-8">
                  {currentText}
                </span>
                <span className="cursor-blink"></span>
              </span>
            </div>

            {/* Bio paragraph */}
            <p className="text-slate-600 dark:text-slate-400 text-lg sm:text-xl max-w-2xl font-normal leading-relaxed mb-8">
              {personalInfo.tagline}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white font-semibold text-base shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/50 hover:scale-[1.04] active:scale-[0.98] transition-all duration-300 shimmer-btn"
              >
                <span>View Projects</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 font-semibold text-base hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-indigo-500/50 hover:scale-[1.03] transition-all duration-300 shadow-sm shimmer-btn"
              >
                <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>View Resume</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/80 dark:bg-slate-900/40 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.03] transition-all duration-300 text-base font-semibold shadow-sm"
              >
                <span>Let's Talk</span>
              </a>
            </div>

            {/* Social Icons row */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800/80 w-full max-w-md">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold">Connect:</span>
              <div className="flex items-center gap-3">
                {[
                  { icon: Github, href: personalInfo.socials.github, label: "GitHub" },
                  { icon: Linkedin, href: personalInfo.socials.linkedin, label: "LinkedIn" },
                  { icon: Twitter, href: personalInfo.socials.twitter, label: "Twitter" },
                  { icon: Dribbble, href: personalInfo.socials.dribbble, label: "Dribbble" }
                ].map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="p-2.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200 shadow-sm"
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Code Card / Avatar Visual Representation (Right 5 Cols) */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Glowing background card effect */}
            <div className="w-full max-w-md rounded-2xl bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-cyan-500/20 p-1 shadow-2xl backdrop-blur-xl">
              
              {/* Code Editor Header */}
              <div className="rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl">
                <div className="px-4 py-3 bg-slate-800/90 dark:bg-slate-900/90 border-b border-slate-700 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 dark:text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Samiksha_Walbe.py</span>
                  </div>
                  <div className="w-12"></div>
                </div>

                {/* Code snippets mockup */}
                <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed text-slate-200 dark:text-slate-300 overflow-x-auto">
                  <p className="text-slate-400 dark:text-slate-500"># Welcome to Samiksha Walbe's Developer Portfolio</p>
                  <p className="mt-2">
                    <span className="text-purple-400">class</span> <span className="text-cyan-300">SoftwareEngineer</span>:
                  </p>
                  <p className="pl-4">
                    <span className="text-purple-400">def</span> <span className="text-indigo-300">__init__</span>(<span className="text-amber-300">self</span>):
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-300">self</span>.<span className="text-indigo-300">name</span> = <span className="text-emerald-400">"Samiksha Walbe"</span>
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-300">self</span>.<span className="text-indigo-300">degree</span> = <span className="text-emerald-400">"B.Tech CSE (AI & ML)"</span>
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-300">self</span>.<span className="text-indigo-300">stack</span> = [<span className="text-amber-300">"Python"</span>, <span className="text-amber-300 font-medium">"Machine Learning"</span>, <span className="text-amber-300">"React.js"</span>, <span className="text-amber-300">"C++"</span>]
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-300">self</span>.<span className="text-indigo-300">database</span> = [<span className="text-amber-300">"MySQL"</span>, <span className="text-amber-300">"Firebase"</span>]
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-300">self</span>.<span className="text-indigo-300">goal</span> = <span className="text-emerald-400">"Develop innovative software solutions"</span>
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-700/80 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Models & Code Validated
                    </span>
                    <span className="text-indigo-400 font-semibold">AI/ML v2.6</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Stats Counter Bar at Bottom of Hero */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-white/80 dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800/80 backdrop-blur-xl shadow-md dark:shadow-none">
          {personalInfo.stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-3 text-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400 mb-1">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 uppercase tracking-wider font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
