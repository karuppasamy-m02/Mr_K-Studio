'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { siteConfig } from '@/data/config';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

const pillars = [
  {
    num: '01',
    title: 'Minimal Clarity',
    desc: 'We strip away visual noise and agency jargon so your audience immediately understands why your brand leads.',
  },
  {
    num: '02',
    title: 'Built for Speed',
    desc: 'Engineered like a sprint: sub-second Next.js builds, crisp creative turnarounds, and lean communication.',
  },
  {
    num: '03',
    title: 'Search & AI Native',
    desc: 'Architected for Google rankings and generative answer engines (ChatGPT, Gemini, Perplexity) from day one.',
  },
  {
    num: '04',
    title: 'Principal-Led Work',
    desc: 'Direct collaboration with experienced strategy and design leadership — never handed down to junior interns.',
  },
];

export default function About() {
  const handleConsultation = () => {
    const url = buildWhatsAppUrl(
      'Hello VizCore! I would like to schedule a digital consultancy call for my business.'
    );
    window.open(url, '_blank');
  };

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#060606] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-16 border-b border-white/[0.08]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFC107]">
              <span className="w-6 h-px bg-[#FFC107]" />
              <span>About VizCore</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase leading-[1.02] tracking-tight">
              A minimal digital consultancy built for{' '}
              <span className="text-[#FFC107]">real momentum.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-base sm:text-xl text-[#D4D4D8] leading-relaxed font-normal">
              VizCore combines strategic clarity, minimalist visual identity, fast web engineering, and kinetic motion graphics to help businesses stand out across search, social, and AI discovery platforms.
            </p>
            <p className="text-sm sm:text-base text-[#9A9AA0] leading-relaxed">
              Headquartered in Tiruchirappalli (Trichy), Tamil Nadu, we partner with ambitious founders, clinics, retail brands, real estate groups, and B2B leaders across India. Every engagement is focused on one goal: turning digital presence into measurable authority and inquiries.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleConsultation}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#060606] hover:bg-[#FFC107] font-display font-bold text-xs uppercase tracking-[0.14em] transition-colors"
              >
                Book Strategy Call
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-white hover:border-[#FFC107] hover:text-[#FFC107] font-mono text-[11px] uppercase tracking-wider transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                {siteConfig.socials.instagramHandle}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4-Pillar Grid + Minimal Logo Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-14 items-stretch">
          <div className="lg:col-span-4 flex flex-col justify-between p-8 rounded-2xl bg-[#0E0E0E] border border-white/[0.08] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#FFC107]/10 blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-4">
              <img
                src="/logo/vizcore-dark.png"
                alt="VizCore Digital Consultancy Logo"
                className="h-12 sm:h-14 w-auto object-contain mix-blend-lighten"
              />
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFC107]">
                Digital Consultancy · @the.vizcore
              </p>
            </div>
            <div className="relative z-10 pt-8 mt-8 border-t border-white/[0.08] grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#7A7A82] block">
                  Base
                </span>
                <span className="text-white font-medium mt-1 block">Trichy, TN</span>
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#7A7A82] block">
                  Focus
                </span>
                <span className="text-white font-medium mt-1 block">Brand · Web · GEO</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-7 rounded-2xl bg-[#0E0E0E] border border-white/[0.08] hover:border-[#FFC107]/45 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs text-[#FFC107]">{pillar.num}</span>
                  <span className="w-2 h-2 rounded-full bg-white/10 group-hover:bg-[#FFC107] transition-colors" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">{pillar.title}</h3>
                  <p className="text-sm text-[#9A9AA0] leading-relaxed">{pillar.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
