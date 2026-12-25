'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { trustedClients } from '@/data/clients';

function getMonogram(name) {
  const words = name.replace(/[^a-zA-Z0-9\s]/g, '').trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function ClientLogoCard({ client, idx }) {
  const isAmber = idx % 3 === 0;
  return (
    <div className="shrink-0 w-[235px] sm:w-[260px] mx-2.5 p-4 sm:p-5 rounded-2xl bg-[#0E0E0E] border border-white/[0.09] hover:border-[#FFC107]/50 transition-all duration-300 flex items-center gap-4 group select-none">
      {/* Crisp Monogram Brand Logo Badge */}
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-sm tracking-wider shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          isAmber
            ? 'bg-[#FFC107] text-[#060606]'
            : 'bg-white text-[#060606]'
        }`}
      >
        {getMonogram(client.name)}
      </div>

      {/* Brand Identity Details */}
      <div className="min-w-0 text-left">
        <h3 className="font-display font-bold text-sm text-white group-hover:text-[#FFC107] transition-colors truncate">
          {client.name}
        </h3>
        <p className="text-[11px] text-[#9A9AA0] truncate mt-0.5">{client.industry}</p>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#FFC107]/85 mt-1 truncate">
          {client.region}
        </p>
      </div>
    </div>
  );
}

export default function Clients() {
  const midpoint = Math.ceil(trustedClients.length / 2);
  const rowOne = trustedClients.slice(0, midpoint);
  const rowTwo = trustedClients.slice(midpoint);

  const trackOne = [...rowOne, ...rowOne];
  const trackTwo = [...rowTwo, ...rowTwo];

  return (
    <section
      id="clients"
      className="relative py-20 sm:py-24 bg-[#0A0A0A] border-y border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFC107]">
            <span className="w-6 h-px bg-[#FFC107]" />
            <span>Trusted Partnerships</span>
            <span className="w-6 h-px bg-[#FFC107]" />
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            BRANDS THAT TRUST <span className="text-[#FFC107]">VIZCORE</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#9A9AA0] max-w-lg mx-auto leading-relaxed">
            Partnering with 20+ businesses across retail, healthcare, real estate, education, and B2B manufacturing.
          </p>
        </div>
      </div>

      {/* Full-Width Side-by-Side Auto-Scrolling Logo Tracks */}
      <div className="relative space-y-4 sm:space-y-5">
        {/* Left & Right Soft Edge Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#0A0A0A] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#0A0A0A] to-transparent z-20" />

        {/* Row 1: Right -> Left */}
        <div className="overflow-hidden">
          <div className="animate-marquee-smooth flex items-stretch">
            {trackOne.map((client, idx) => (
              <ClientLogoCard key={`r1-${client.id}-${idx}`} client={client} idx={idx} />
            ))}
          </div>
        </div>

        {/* Row 2: Left -> Right */}
        <div className="overflow-hidden">
          <div className="animate-marquee-reverse flex items-stretch">
            {trackTwo.map((client, idx) => (
              <ClientLogoCard key={`r2-${client.id}-${idx}`} client={client} idx={idx + 1} />
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Trust Footnote */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 text-center">
        <p className="inline-flex items-center gap-2 text-[11px] font-mono text-[#8A8A92] px-4 py-2 rounded-full border border-white/[0.07] bg-white/[0.02]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#FFC107] shrink-0" />
          <span>Hover any track to pause · Real client partnerships across Tamil Nadu</span>
        </p>
      </div>
    </section>
  );
}
