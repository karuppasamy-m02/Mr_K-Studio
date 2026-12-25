import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Globe,
  MessageCircle,
  Linkedin,
  Instagram,
  Youtube,
  Github,
  ExternalLink,
  MapPin,
  FileText,
} from 'lucide-react';
import { siteConfig } from '@/data/config';

export const metadata: Metadata = {
  title: 'Official Links & Profiles | VizCore Digital Consultancy',
  description:
    'Verified link directory for VizCore Digital Consultancy (@the.vizcore). Connect via Instagram, WhatsApp, LinkedIn, YouTube, and GitHub.',
  alternates: {
    canonical: `${siteConfig.domain}/links`,
  },
};

export default function LinksPage() {
  const links = [
    {
      title: 'VizCore Official Website',
      desc: 'Digital Consultancy, Capabilities & Case Studies',
      url: '/',
      icon: Globe,
      highlight: true,
    },
    {
      title: 'Instagram — @the.vizcore',
      desc: 'Motion graphics, brand systems & consultancy updates',
      url: siteConfig.socials.instagram,
      icon: Instagram,
      highlight: true,
    },
    {
      title: 'Direct WhatsApp Consultation',
      desc: `Message VizCore directly (${siteConfig.contact.phone})`,
      url: `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
        'Hello VizCore! Connecting via your Links page.'
      )}`,
      icon: MessageCircle,
      highlight: false,
    },
    {
      title: 'Principal Consultant Profile',
      desc: 'Leadership, credentials & philosophy behind VizCore',
      url: '/about/karuppasamy-m',
      icon: FileText,
      highlight: false,
    },
    {
      title: 'LinkedIn Profile',
      desc: 'Strategy notes, client launches & B2B insights',
      url: siteConfig.socials.linkedin,
      icon: Linkedin,
      highlight: false,
    },
    {
      title: 'YouTube Channel',
      desc: 'Motion showcases & digital growth guides',
      url: siteConfig.socials.youtube,
      icon: Youtube,
      highlight: false,
    },
    {
      title: 'GitHub',
      desc: 'Open-source web engineering & Next.js systems',
      url: siteConfig.socials.github,
      icon: Github,
      highlight: false,
    },
    {
      title: 'Google Business Profile',
      desc: 'Trichy headquarters, directions & reviews',
      url: siteConfig.socials.googleBusiness,
      icon: MapPin,
      highlight: false,
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-[#060606] text-white min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-4 text-center space-y-7">
        <div className="flex flex-col items-center space-y-4">
          <img
            src="/logo/vizcore-dark.png"
            alt="VizCore Official Logo"
            className="h-14 sm:h-16 w-auto object-contain mix-blend-lighten"
          />
          <div>
            <h1 className="sr-only">VizCore Digital Consultancy</h1>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FFC107] mt-1">
              Digital Consultancy · @the.vizcore
            </p>
            <p className="text-xs text-[#9A9AA0] mt-2">
              Brand Strategy · Web Engineering · SEO &amp; GEO · Motion
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {links.map((item) => {
            const Icon = item.icon;
            const isExternal = item.url.startsWith('http');
            const cardClass = `w-full p-4 rounded-2xl border flex items-center justify-between gap-4 text-left transition-all duration-200 ${
              item.highlight
                ? 'bg-[#FFC107] text-[#060606] border-[#FFC107] hover:bg-[#FFD033]'
                : 'bg-[#0E0E0E] text-white border-white/[0.1] hover:border-[#FFC107]/60'
            }`;

            const inner = (
              <>
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`p-2.5 rounded-xl shrink-0 ${
                      item.highlight ? 'bg-[#060606]/10 text-[#060606]' : 'bg-white/[0.05] text-[#FFC107]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm truncate">{item.title}</p>
                    <p
                      className={`text-[11px] truncate ${
                        item.highlight ? 'text-[#060606]/75' : 'text-[#9A9AA0]'
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 shrink-0 opacity-70" />
              </>
            );

            return isExternal ? (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                {inner}
              </a>
            ) : (
              <Link key={item.title} href={item.url} className={cardClass}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
