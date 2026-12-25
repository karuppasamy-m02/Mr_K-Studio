'use client';

import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { siteConfig } from '@/data/config';

export default function FloatingActions() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappMsg = encodeURIComponent(
    'Hello VizCore! I visited your website and would like to schedule a digital consultancy call.'
  );
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${whatsappMsg}`;

  return (
    <aside
      aria-label="Direct Quick Contact"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-auto"
    >
      {showScroll && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="p-2.5 rounded-full bg-[#111111]/95 text-[#FFC107] border border-white/15 hover:border-[#FFC107] hover:bg-[#FFC107] hover:text-[#060606] transition-all shadow-lg focus-amber"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        href={`tel:${siteConfig.contact.phone}`}
        aria-label={`Call VizCore (${siteConfig.contact.phone})`}
        className="p-3 rounded-full bg-[#111111] text-white border border-white/15 hover:border-[#FFC107] hover:text-[#FFC107] hover:scale-105 active:scale-95 transition-all shadow-xl focus-amber"
        title="Call VizCore"
      >
        <Phone className="w-4 h-4 text-[#FFC107]" />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Consultation with VizCore"
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FFC107] text-[#060606] shadow-[0_12px_30px_-8px_rgba(255,193,7,0.65)] hover:bg-[#FFD033] hover:scale-105 active:scale-95 transition-all focus-amber"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
      </a>
    </aside>
  );
}
