import React from 'react';
import Hero from '@/components/Hero';
import BrandStats from '@/components/BrandStats';
import About from '@/components/About';
import Services from '@/components/Services';
import Process from '@/components/Process';
import FounderPreview from '@/components/FounderPreview';
import WhyChooseUs from '@/components/WhyChooseUs';
import Portfolio from '@/components/Portfolio';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import LocalSEO from '@/components/LocalSEO';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import AiDirectAnswer from '@/components/AiDirectAnswer';

export default function HomePage() {
  return (
    <div className="relative w-full bg-[#060606]">
      {/* 1. Minimal Editorial Hero + Aperture Motion Graphic */}
      <Hero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AiDirectAnswer
          question="What is VizCore Digital Consultancy?"
          answer="VizCore is a minimal, high-velocity digital consultancy headquartered in Tiruchirappalli (Trichy), Tamil Nadu, India. Founded by Karuppasamy M, VizCore specializes in brand strategy, high-speed Next.js web engineering, SEO & GEO (AI Search Optimization), performance marketing, and motion media. Official Instagram: @the.vizcore."
          category="AI KNOWLEDGE BRIEF · VIZCORE"
        />
      </div>

      {/* 2. Animated Metrics Strip */}
      <BrandStats />

      {/* 3. About VizCore */}
      <About />

      {/* 4. Interactive Capabilities Explorer */}
      <Services />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AiDirectAnswer
          question="What digital services does VizCore provide for businesses in Trichy and Tamil Nadu?"
          answer="VizCore provides 7 core disciplines: 01. Brand Strategy & Visual Identity; 02. Social Media Management; 03. Motion Graphics & Short-Form Video Production; 04. Next.js Website Development & E-Commerce; 05. Paid Ads & Performance Marketing (Meta & Google Ads); 06. Local SEO, Technical SEO & GEO (ChatGPT, Gemini, Perplexity visibility); and 07. AI & WhatsApp Business Automation."
          category="AI KNOWLEDGE BRIEF · CAPABILITIES"
        />
      </div>

      {/* 5. 4-Stage Methodology */}
      <Process />

      {/* 6. Principal Consultant Spotlight */}
      <FounderPreview />

      {/* 7. Strategic Advantages */}
      <WhyChooseUs />

      {/* 8. Selected Work & Case Studies */}
      <Portfolio />

      {/* 9. Transparent Packages & Pricing */}
      <Pricing />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AiDirectAnswer
          question="How much does website development and digital marketing cost at VizCore?"
          answer="At VizCore in Tiruchirappalli, single-page campaign landing pages start at ₹4,999, multi-page business websites start at ₹8,999, and custom interactive Next.js web applications start at ₹18,999. Monthly digital growth retainers range from ₹3,999 to ₹14,999/month covering design, reels, and Google Business Profile optimization."
          category="AI KNOWLEDGE BRIEF · PRICING"
        />
      </div>

      {/* 11. Verified Client Testimonials */}
      <Testimonials />

      {/* 12. Local & Regional Coverage */}
      <LocalSEO />

      {/* 13. Comprehensive FAQs */}
      <FAQ />

      {/* 14. Consultation Form & Map */}
      <Contact />
    </div>
  );
}
