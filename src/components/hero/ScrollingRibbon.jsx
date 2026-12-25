'use client';

import React from 'react';

const items = [
  'BRAND STRATEGY',
  'WEB ENGINEERING',
  'SEO & GEO',
  'MOTION MEDIA',
  'PERFORMANCE GROWTH',
  'DIGITAL CONSULTANCY',
];

export default function ScrollingRibbon() {
  const track = [...items, ...items];

  return (
    <div className="w-full overflow-hidden bg-black select-none">
      <div className="py-4 sm:py-5 overflow-hidden">
        <div className="animate-marquee-smooth flex items-center whitespace-nowrap">
          {track.map((item, idx) => (
            <span
              key={`r-${idx}`}
              className="inline-flex items-center font-display font-bold text-lg sm:text-2xl lg:text-[28px] tracking-[0.06em] uppercase"
            >
              <span className={idx % 2 === 0 ? 'text-white' : 'text-[#FFC107]'}>{item}</span>
              <span aria-hidden="true" className="mx-6 sm:mx-10 w-1.5 h-1.5 bg-white/30 inline-block" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
