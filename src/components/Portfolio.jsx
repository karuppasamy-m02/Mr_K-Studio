'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioProjects, portfolioCategories } from '@/data/portfolio';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="relative py-20 sm:py-28 bg-[#060606] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFC107]">
              <span className="w-6 h-px bg-[#FFC107]" />
              <span>Selected Work</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase leading-[1.02] tracking-tight">
              Case studies &amp; <span className="text-[#FFC107]">client outcomes.</span>
            </h2>
          </div>

          {/* Filter Pills with Framer Motion layoutId */}
          <div className="flex flex-wrap gap-2">
            {portfolioCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition-colors border ${
                    active
                      ? 'text-[#060606] border-[#FFC107]'
                      : 'text-[#9A9AA0] border-white/[0.1] hover:text-white hover:border-white/25'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-filter-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#FFC107] rounded-full -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group p-6 sm:p-7 rounded-2xl bg-[#0E0E0E] border border-white/[0.08] hover:border-[#FFC107]/45 transition-all duration-300 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em]">
                    <span className="text-[#FFC107]">{project.category}</span>
                    <span className="text-[#6E6E75]">{project.industry}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FFC107] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#9A9AA0] leading-relaxed">{project.description}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/[0.07]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.07] font-mono text-[10px] text-[#B8B8BE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/90 font-medium">{project.results}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FFC107] shrink-0 ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
