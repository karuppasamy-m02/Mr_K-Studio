'use client';

import React from 'react';

export default function HeroTrustStrip() {
  return (
    <div className="w-full bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em]">
          <span className="text-white">Minimal Strategy. Measurable Impact.</span>
          <span className="text-white/50">
            <span className="text-[#FFC107]">01</span> Branding ·{' '}
            <span className="text-[#FFC107]">02</span> Engineering ·{' '}
            <span className="text-[#FFC107]">03</span> Growth
          </span>
        </div>
      </div>
    </div>
  );
}
