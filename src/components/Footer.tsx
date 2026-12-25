import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  Youtube,
  Github,
  ArrowUpRight,
} from 'lucide-react';
import { siteConfig } from '@/data/config';

export default function Footer() {
  const servicePages = [
    { name: 'Digital Marketing in Trichy', href: '/digital-marketing-agency-trichy' },
    { name: 'Branding Consultancy Trichy', href: '/branding-agency-trichy' },
    { name: 'Website Development Trichy', href: '/website-development-trichy' },
    { name: 'Social Media Marketing', href: '/social-media-marketing-trichy' },
    { name: 'SEO & GEO Services Trichy', href: '/seo-services-trichy' },
    { name: 'Logo Design Studio Trichy', href: '/logo-design-trichy' },
    { name: 'Motion & Video Production', href: '/video-editing-services-trichy' },
  ];

  const areaPages = [
    { name: 'Thillai Nagar', href: '/digital-marketing-thillai-nagar' },
    { name: 'Srirangam', href: '/digital-marketing-srirangam' },
    { name: 'Thanjavur', href: '/digital-marketing-thanjavur' },
    { name: 'Karur', href: '/digital-marketing-karur' },
    { name: 'Madurai', href: '/digital-marketing-madurai' },
    { name: 'Coimbatore', href: '/digital-marketing-coimbatore' },
    { name: 'Chennai', href: '/digital-marketing-chennai' },
  ];

  const quickLinks = [
    { name: 'Principal Profile', href: '/about/karuppasamy-m' },
    { name: 'Selected Work', href: '/#work' },
    { name: 'Client Reviews', href: '/#reviews' },
    { name: 'Packages & Pricing', href: '/#packages' },
    { name: 'Links & Socials', href: '/links' },
    { name: 'Insights & SEO Guides', href: '/blog' },
    { name: 'Submit a Review', href: '/reviews/submit' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
  ];

  return (
    <footer className="relative bg-[#050505] border-t border-white/[0.08] pt-16 sm:pt-20 pb-10 overflow-hidden text-[#9A9AA0] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Large Minimal Callout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-white/[0.08]">
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FFC107]">
              Ready to scale?
            </p>
            <h3 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight leading-none">
              Let&apos;s build something <span className="text-[#FFC107]">sharp.</span>
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-white hover:border-[#FFC107] hover:text-[#FFC107] font-mono text-[11px] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              {siteConfig.socials.instagramHandle}
            </a>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent('Hello VizCore! I would like to start a consultation.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFC107] text-[#060606] hover:bg-[#FFD033] font-display font-bold text-xs uppercase tracking-[0.14em] transition-colors"
            >
              Start Consultation
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/[0.08]">
          {/* Identity & NAP */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center group" aria-label="VizCore Digital Consultancy">
              <img
                src="/logo/vizcore-dark.png"
                alt="VizCore Digital Consultancy Official Logo"
                className="h-10 sm:h-12 w-auto object-contain mix-blend-lighten transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </Link>

            <p className="text-xs text-[#9A9AA0] leading-relaxed max-w-sm">
              Minimal brand strategy, sub-second Next.js web engineering, SEO &amp; GEO optimization, and motion media — based in Tiruchirappalli, Tamil Nadu, India.
            </p>

            <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs">
              <p className="flex items-start gap-2 text-[#E4E4E7]">
                <MapPin className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                <span>
                  {siteConfig.contact.address.streetAddress}, {siteConfig.contact.address.addressLocality},{' '}
                  {siteConfig.contact.address.addressRegion} - {siteConfig.contact.address.postalCode}, India
                </span>
              </p>
              <p className="flex items-center gap-2 text-[#E4E4E7]">
                <Phone className="w-4 h-4 text-[#FFC107] shrink-0" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-[#FFC107] transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2 text-[#E4E4E7]">
                <Mail className="w-4 h-4 text-[#FFC107] shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#FFC107] transition-colors">
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 hover:border-[#FFC107] text-white hover:text-[#FFC107] transition-all"
                aria-label="Instagram @the.vizcore"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 hover:border-[#FFC107] text-white hover:text-[#FFC107] transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 hover:border-[#FFC107] text-white hover:text-[#FFC107] transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 hover:border-[#FFC107] text-white hover:text-[#FFC107] transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono font-semibold text-[10px] uppercase tracking-[0.22em] text-white">
              Capabilities
            </h4>
            <ul className="space-y-2">
              {servicePages.map((page) => (
                <li key={page.name}>
                  <Link href={page.href} className="hover:text-[#FFC107] transition-colors flex items-center gap-1.5">
                    <span className="text-[#FFC107]/60">/</span>
                    <span>{page.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Area Hubs */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono font-semibold text-[10px] uppercase tracking-[0.22em] text-white">
              Locations
            </h4>
            <ul className="space-y-2">
              {areaPages.map((area) => (
                <li key={area.name}>
                  <Link href={area.href} className="hover:text-[#FFC107] transition-colors flex items-center gap-1.5">
                    <span className="text-[#FFC107]/60">/</span>
                    <span>{area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono font-semibold text-[10px] uppercase tracking-[0.22em] text-white">
              Resources
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#FFC107] transition-colors flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service Coverage */}
        <div className="py-5 border-b border-white/[0.06] text-[11px] text-[#7A7A82] leading-relaxed">
          <span className="font-mono uppercase tracking-wider text-white/80 mr-2">Coverage:</span>
          {siteConfig.serviceAreas.join(' · ')}
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono">
          <p className="text-[#8A8A92]">
            © {new Date().getFullYear()} VizCore Digital Consultancy · A company of <span className="text-white font-semibold">MR K</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[#7A7A82]">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Accepting New Clients
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>Tiruchirappalli, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
