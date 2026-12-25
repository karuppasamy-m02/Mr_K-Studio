'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { servicesData } from '@/data/services';
import { formatServiceQuoteMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesData[activeIndex];

  const handleQuote = (title) => {
    const url = buildWhatsAppUrl(formatServiceQuoteMessage(title));
    window.open(url, '_blank');
  };

  return (
    <section id="services" className="relative py-20 sm:py-28 bg-[#0A0A0A] border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/[0.08]">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFC107]">
              <span className="w-6 h-px bg-[#FFC107]" />
              <span>Capabilities — 07 Disciplines</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase leading-[1.02] tracking-tight">
              Digital systems built to <span className="text-[#FFC107]">scale cleanly.</span>
            </h2>
          </div>
          <p className="text-sm text-[#9A9AA0] max-w-sm leading-relaxed">
            Select any capability below to explore deliverables, strategic focus, and consultation options.
          </p>
        </div>

        {/* Interactive Minimal Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Service Selector Index */}
          <div className="lg:col-span-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {servicesData.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-full text-left py-4 sm:py-5 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#8A8A92] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-active-bar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#FFC107]/[0.07] border-l-2 border-[#FFC107] pointer-events-none"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        isActive ? 'text-[#FFC107] font-semibold' : 'text-[#6E6E75]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="font-display font-semibold text-base sm:text-lg tracking-tight truncate">
                      {service.title}
                    </span>
                  </span>
                  <ArrowUpRight
                    className={`relative z-10 w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isActive ? 'text-[#FFC107] translate-x-0.5 -translate-y-0.5' : 'opacity-40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Animated Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-10 rounded-3xl bg-[#111111] border border-white/[0.09] space-y-7 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#FFC107]/[0.06] rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FFC107]">
                    Discipline {activeService.number} / 07
                  </span>
                  <span className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[10px] uppercase tracking-wider text-[#D4D4D8]">
                    {activeService.highlight}
                  </span>
                </div>

                <div className="relative z-10 space-y-3">
                  <h3 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                    {activeService.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#FFC107]/90 font-medium">
                    {activeService.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-[#9A9AA0] leading-relaxed pt-1">
                    {activeService.description}
                  </p>
                </div>

                <div className="relative z-10 pt-5 border-t border-white/[0.08]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A7A82] mb-4">
                    Key Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                        <Check className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 pt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuote(activeService.title)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFC107] text-[#060606] hover:bg-[#FFD033] font-display font-bold text-xs uppercase tracking-[0.14em] transition-colors"
                  >
                    <span>Request Proposal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
