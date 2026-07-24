import React from 'react';
import { Code, Layout, Zap, Server, CheckCircle2, Sparkles, ArrowUpRight } from './Icons';
import { servicesData } from '../data/portfolioData';

export default function Services() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Code': return <Code className="w-7 h-7 text-indigo-400" />;
      case 'Layout': return <Layout className="w-7 h-7 text-purple-400" />;
      case 'Zap': return <Zap className="w-7 h-7 text-amber-400" />;
      case 'Server': return <Server className="w-7 h-7 text-cyan-400" />;
      default: return <Code className="w-7 h-7 text-indigo-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      
      {/* Glow background */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 text-xs font-mono mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>WHAT I OFFER</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Services & <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mt-4">
            End-to-end software development services tailored for startups, agencies, and businesses aiming to scale their web presence.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full mt-4"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="p-8 rounded-3xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 backdrop-blur-xl hover:border-indigo-500/40 transition-all duration-300 shadow-lg dark:shadow-xl group flex flex-col justify-between"
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 group-hover:scale-110 group-hover:border-indigo-500/50 transition-all shadow-sm">
                    {getIcon(service.icon)}
                  </div>
                  <a
                    href="#contact"
                    className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-white group-hover:bg-indigo-600 transition-all shadow-sm"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Feature bullets */}
                <div className="space-y-2.5 border-t border-slate-200 dark:border-slate-800/80 pt-5">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom callout */}
              <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Fast Turnaround</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">100% Quality Guaranteed</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
