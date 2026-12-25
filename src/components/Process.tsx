'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    step: '01',
    title: 'Audit & Clarity',
    desc: 'We dissect your positioning, search visibility, competitors, and conversion leaks to define a razor-sharp roadmap.',
  },
  {
    step: '02',
    title: 'System Design',
    desc: 'Minimal brand language, wireframe architecture, typography, and motion principles aligned to your target buyer.',
  },
  {
    step: '03',
    title: 'Build & Optimize',
    desc: 'Sub-second Next.js engineering, kinetic animation polish, full technical SEO, structured JSON-LD, and GEO manifests.',
  },
  {
    step: '04',
    title: 'Launch & Scale',
    desc: 'Deploy on global edge infrastructure, track conversion KPIs, and iterate with campaigns and high-retention motion media.',
  },
];

export default function Process() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#060606] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 space-y-4">
          <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFC107]">
            <span className="w-6 h-px bg-[#FFC107]" />
            <span>Methodology</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase leading-[1.02] tracking-tight">
            Four focused stages from <span className="text-[#FFC107]">brief to launch.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Connecting desktop hairline */}
          <div className="hidden lg:block absolute top-11 left-0 right-0 h-px bg-gradient-to-r from-[#FFC107]/40 via-white/10 to-transparent pointer-events-none" />

          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-6 sm:p-7 rounded-2xl bg-[#0E0E0E] border border-white/[0.08] hover:border-[#FFC107]/40 transition-colors flex flex-col justify-between gap-6 group"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#FFC107]/40 bg-[#FFC107]/10 font-mono text-xs font-semibold text-[#FFC107]">
                  {item.step}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#6E6E75] group-hover:text-white transition-colors">
                  Phase {idx + 1}
                </span>
              </div>
              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-xl text-white">{item.title}</h3>
                <p className="text-sm text-[#9A9AA0] leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
