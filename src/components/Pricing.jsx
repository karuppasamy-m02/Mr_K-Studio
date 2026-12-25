'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';
import { monthlyPackages, webPackages } from '@/data/packages';
import { formatPackageMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

export default function Pricing() {
  const [tab, setTab] = useState('monthly');

  const handleSelect = (name, price) => {
    const url = buildWhatsAppUrl(formatPackageMessage(name, price));
    window.open(url, '_blank');
  };

  return (
    <section id="packages" className="relative py-20 sm:py-28 bg-[#0A0A0A] border-t border-white/[0.08] overflow-hidden">
      <div id="pricing" className="sr-only" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFC107]">
              <span className="w-6 h-px bg-[#FFC107]" />
              <span>Transparent Investment</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase leading-[1.02] tracking-tight">
              Clear pricing. <span className="text-[#FFC107]">Zero guesswork.</span>
            </h2>
          </div>

          {/* Toggle */}
          <div className="inline-flex p-1 rounded-full bg-[#111111] border border-white/[0.1] self-start md:self-auto">
            {[
              { id: 'monthly', label: 'Monthly Growth' },
              { id: 'web', label: 'Web Engineering' },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`relative px-5 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors ${active ? 'text-[#060606] font-semibold' : 'text-[#9A9AA0] hover:text-white'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#FFC107] rounded-full -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'monthly' ? (
            <motion.div
              key="monthly"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {monthlyPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`p-7 sm:p-8 rounded-3xl flex flex-col justify-between gap-8 border transition-all duration-300 ${pkg.recommended
                      ? 'bg-[#121212] border-[#FFC107] shadow-[0_0_50px_-20px_rgba(255,193,7,0.3)]'
                      : 'bg-[#0E0E0E] border-white/[0.08] hover:border-white/25'
                    }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFC107]">
                        {pkg.name}
                      </span>
                      {pkg.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FFC107] text-[#060606] font-mono text-[9px] font-bold uppercase tracking-wider">
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display font-bold text-4xl sm:text-5xl text-white">
                        {pkg.price}
                      </span>
                      <span className="font-mono text-xs text-[#8A8A92]">{pkg.period}</span>
                    </div>

                    <p className="text-sm text-[#9A9AA0] leading-relaxed">{pkg.subtitle}</p>

                    <ul className="space-y-3 pt-4 border-t border-white/[0.08]">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                          <Check className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect(pkg.name, `${pkg.price} ${pkg.period}`)}
                    className={`w-full py-3.5 rounded-full font-display font-bold text-xs uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-2 ${pkg.recommended
                        ? 'bg-[#FFC107] text-[#060606] hover:bg-[#FFD033]'
                        : 'bg-white/[0.06] text-white hover:bg-white hover:text-[#060606]'
                      }`}
                  >
                    {pkg.ctaText}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="web"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {webPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-6 sm:p-7 rounded-2xl bg-[#0E0E0E] border border-white/[0.08] hover:border-[#FFC107]/45 transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFC107] block">
                      {pkg.name}
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display font-bold text-3xl text-white">{pkg.price}</span>
                      <span className="font-mono text-[11px] text-[#8A8A92]">{pkg.period}</span>
                    </div>
                    <p className="text-xs text-[#9A9AA0] leading-relaxed">{pkg.subtitle}</p>
                    <ul className="space-y-2.5 pt-3 border-t border-white/[0.07]">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-[#D4D4D8]">
                          <Check className="w-3.5 h-3.5 text-[#FFC107] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelect(pkg.name, `${pkg.price} ${pkg.period}`)}
                    className="w-full py-3 rounded-full bg-white text-[#060606] hover:bg-[#FFC107] font-display font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                  >
                    Start Build
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
