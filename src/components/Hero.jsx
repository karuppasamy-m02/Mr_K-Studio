'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Instagram, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { siteConfig } from '@/data/config';
import ScrollingRibbon from './hero/ScrollingRibbon';
import HeroTrustStrip from './hero/HeroTrustStrip';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const headlineLines = [
    { text: 'CLARITY', color: 'text-white' },
    { text: 'ENGINEERED', color: 'text-white' },
    { text: 'FOR DIGITAL', color: 'text-[#FFC107]' },
    { text: 'GROWTH.', color: 'text-white' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 sm:pt-32 lg:pt-36 bg-[#000000] text-white overflow-hidden"
    >
      {/* Full-Bleed Background Motion Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 select-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center brightness-[0.8] contrast-[1.08] scale-[1.02]"
        >
          <source src="/videos/hero-sculpture.mp4" type="video/mp4" />
        </video>

        {/* Clean MNC-grade Black Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/20 lg:to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black z-10" />
      </div>

      {/* Main Editorial Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow flex items-center relative z-20 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end w-full">
          {/* Left: Pure Global MNC Typography & Actions */}
          <div className="lg:col-span-9 space-y-8 sm:space-y-10 text-left">
            <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.91] text-[clamp(2.85rem,9.5vw,6.25rem)]">
              {headlineLines.map((line, idx) => (
                <span key={line.text} className="block overflow-hidden">
                  <motion.span
                    className={`block ${line.color}`}
                    initial={{ y: shouldReduceMotion ? 0 : '105%', opacity: shouldReduceMotion ? 1 : 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.08 + idx * 0.075,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-xl text-white/75 max-w-xl leading-relaxed font-normal"
            >
              Strategy, brand identity, web engineering, SEO &amp; GEO, and motion media — designed for global standards.
            </motion.p>

            {/* Sharp Minimal MNC Buttons (White / Black / Yellow) */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#FFC107] text-black hover:bg-white transition-colors duration-200 font-display font-bold text-xs uppercase tracking-[0.18em] group"
              >
                <span>Start a Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('work')}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/30 bg-black/50 backdrop-blur-sm text-white hover:border-[#FFC107] hover:text-[#FFC107] transition-colors duration-200 font-display font-semibold text-xs uppercase tracking-[0.18em] group"
              >
                <span>View Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Right Bottom: Minimal Controls & Instagram */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-end gap-4">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80 hover:text-[#FFC107] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#FFC107]" />
              <span>{siteConfig.socials.instagramHandle}</span>
            </a>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/15 bg-black/60 backdrop-blur-sm text-white/80">
              <button
                type="button"
                onClick={togglePlay}
                className="p-1 hover:text-[#FFC107] transition-colors focus-amber"
                aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              </button>
              <span className="w-px h-3 bg-white/20" />
              <button
                type="button"
                onClick={toggleMute}
                className="p-1 hover:text-[#FFC107] transition-colors focus-amber"
                aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal White / Black / Yellow Kinetic Marquee */}
      <div className="relative z-20 border-t border-white/10">
        <ScrollingRibbon />
      </div>

      {/* Minimal Bottom Bar */}
      <div className="relative z-20 border-t border-white/10">
        <HeroTrustStrip />
      </div>
    </section>
  );
}
