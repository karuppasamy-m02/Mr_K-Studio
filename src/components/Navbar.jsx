'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Instagram, Menu, X, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/config';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['home', 'about', 'services', 'work', 'packages', 'reviews', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Pricing', href: '#packages', id: 'packages' },
    { name: 'Reviews', href: '#reviews', id: 'reviews' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.location.href = `/${href}`;
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappQuickUrl = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    'Hello VizCore! I would like to book a digital consultancy call for my business.'
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/92 backdrop-blur-xl border-b border-white/10 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-black/80 backdrop-blur-md border-b border-white/[0.07] py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Seamless Dark VizCore Wordmark Logo (large, crisp, zero box, zero repeated text) */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center group focus-amber shrink-0"
            aria-label="VizCore Digital Consultancy Home"
          >
            <img
              src="/logo/vizcore-dark.png"
              alt="VizCore Digital Consultancy"
              className="h-9 sm:h-11 lg:h-12 w-auto object-contain select-none mix-blend-lighten transition-transform duration-200 group-hover:scale-[1.03]"
              loading="eager"
            />
          </a>

          {/* Center Minimal Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 py-2 text-[11px] font-mono uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-[#FFC107]"
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Actions (White / Black / Yellow) */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-white/15 text-white hover:border-[#FFC107] hover:bg-[#FFC107] hover:text-black transition-all duration-200"
              aria-label="VizCore Instagram (@the.vizcore)"
              title="Follow @the.vizcore on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-white/15 text-white hover:border-[#FFC107] hover:bg-[#FFC107] hover:text-black transition-all duration-200"
              aria-label="Chat with VizCore on WhatsApp"
              title="WhatsApp VizCore"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-6 py-2.5 bg-[#FFC107] text-black hover:bg-white font-display font-bold text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 flex items-center gap-2 group"
            >
              <span>Consult</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-white/15 text-[#FFC107]"
              aria-label="Instagram @the.vizcore"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-white/15 text-white hover:border-[#FFC107] transition-colors focus-amber"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FFC107]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Dark Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[70px] bottom-0 bg-[#060606]/98 backdrop-blur-2xl z-40 sm:hidden flex flex-col justify-between px-6 py-8 border-t border-white/10 overflow-y-auto"
          >
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FFC107] pb-4 border-b border-white/10">
                Navigation
              </p>
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.035, duration: 0.25 }}
                    className={`flex items-center justify-between py-4 border-b border-white/10 font-display text-2xl font-bold tracking-tight ${
                      isActive ? 'text-[#FFC107]' : 'text-white/75'
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className={`font-mono text-[11px] ${isActive ? 'text-[#FFC107]' : 'text-white/35'}`}>
                        0{i + 1}
                      </span>
                      {link.name}
                    </span>
                    <ArrowUpRight className={`w-5 h-5 ${isActive ? 'text-[#FFC107]' : 'opacity-40'}`} />
                  </motion.a>
                );
              })}
            </div>

            <div className="pt-8 space-y-4">
              <div className="flex items-center justify-between text-xs border-t border-white/10 pt-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                  A company of MR K
                </span>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#FFC107] font-mono text-[11px] font-semibold"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  @the.vizcore
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={whatsappQuickUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 border border-white/20 text-white font-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#FFC107]" />
                  WhatsApp
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="py-3.5 bg-[#FFC107] text-black font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  Consult
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
