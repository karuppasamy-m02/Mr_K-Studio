'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { siteConfig } from '@/data/config';

export default function FounderPreview() {
  return (
    <section className="relative py-16 sm:py-24 bg-[#0A0A0A] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="p-7 sm:p-12 rounded-3xl bg-[#0E0E0E] border border-white/[0.09] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-4 space-y-4">
            <img
              src="/logo/vizcore-dark.png"
              alt="VizCore Digital Consultancy"
              className="h-11 sm:h-12 w-auto object-contain mix-blend-lighten"
            />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFC107]">
                Principal Consultant
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                {siteConfig.founder.name}
              </h3>
              <p className="text-xs text-[#9A9AA0] mt-0.5">Founder · VizCore</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
              &ldquo;Good design removes friction. Great consultancy turns clarity, speed, and visibility into lasting business equity.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <Link
              href="/about/karuppasamy-m"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#060606] hover:bg-[#FFC107] font-display font-bold text-xs uppercase tracking-[0.14em] transition-colors"
            >
              Read Profile
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-[#FFC107] hover:border-[#FFC107] font-mono text-[11px] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              {siteConfig.socials.instagramHandle}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
