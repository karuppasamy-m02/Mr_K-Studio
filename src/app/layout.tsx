import type { Metadata } from 'next';
import '@/index.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { siteConfig } from '@/data/config';
import { getMasterJsonLd } from '@/data/seo-schema';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: 'VizCore | Digital Consultancy, Brand Strategy & Growth Studio',
    template: '%s | VizCore Digital Consultancy',
  },
  description:
    'VizCore is a modern digital consultancy in Tiruchirappalli (Trichy), Tamil Nadu. Brand strategy, Next.js web engineering, SEO & GEO (AI Search Optimization), performance marketing, and motion media.',
  keywords: [
    'VizCore',
    'VizCore Digital Consultancy',
    'the.vizcore',
    'VizCore Trichy',
    'Digital Consultancy Trichy',
    'Digital Marketing Agency in Trichy',
    'Branding Agency in Trichy',
    'Website Development Trichy',
    'Web Design Company in Trichy',
    'SEO Services Tiruchirappalli',
    'GEO Agency India',
    'Generative Engine Optimization',
    'Local SEO Trichy',
    'Social Media Marketing Trichy',
    'Motion Graphics Trichy',
    'Video Editing Services Trichy',
    'Logo Design in Trichy',
    'Thillai Nagar Digital Consultancy',
    'Tamil Nadu Digital Growth Consultancy',
    'Karuppasamy M',
  ],
  authors: [{ name: 'Karuppasamy M', url: `${siteConfig.domain}/about/karuppasamy-m` }],
  creator: 'VizCore Digital Consultancy',
  publisher: 'VizCore Digital Consultancy',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: siteConfig.domain,
    languages: {
      'en-IN': siteConfig.domain,
      'ta-IN': `${siteConfig.domain}/?lang=ta`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.domain,
    siteName: 'VizCore Digital Consultancy',
    title: 'VizCore | Digital Consultancy, Brand Strategy & Growth Studio',
    description:
      'Precision digital consultancy for ambitious brands. Brand identity, fast Next.js websites, SEO & GEO visibility, and motion media.',
    images: [
      {
        url: `${siteConfig.domain}/logo/vizcore-logo.jpg`,
        width: 1080,
        height: 1080,
        alt: 'VizCore Digital Consultancy Official Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VizCore | Digital Consultancy, Brand Strategy & Growth Studio',
    description:
      'Precision digital consultancy for ambitious brands. Brand identity, Next.js websites, SEO & GEO, and motion media.',
    images: [`${siteConfig.domain}/logo/vizcore-logo.jpg`],
    creator: '@the_vizcore',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.json',
  verification: {
    google: 'google88508b1f83aa1a3b',
  },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Tiruchirappalli, Tamil Nadu, India',
    'geo.position': '10.7905;78.7047',
    'ICBM': '10.7905, 78.7047',
    'theme-color': '#060606',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = getMasterJsonLd();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Fonts: Space Grotesk (Display), Inter (Body), JetBrains Mono (Technical accents), Noto Sans Tamil */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+Tamil:wght@400;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />

        {/* Linked JSON-LD Master Graph for Google & AI Search Engines (GEO) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Multi-Device Favicons (VizCore Cheetah Emblem) */}
        <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/logo/vizcore-icon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta name="theme-color" content="#060606" />
        <meta name="msapplication-TileColor" content="#FFC107" />

        {/* Geographic / Local SEO Meta Tags */}
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Tiruchirappalli, Tamil Nadu, India" />
        <meta name="geo.position" content="10.7905;78.7047" />
        <meta name="ICBM" content="10.7905, 78.7047" />

        {/* Generative Engine Optimization (GEO) Discovery Links */}
        <link rel="author" href={`${siteConfig.domain}/about/karuppasamy-m`} />
        <link rel="me" href={siteConfig.socials.instagram} />
        <link rel="alternate" type="text/plain" href={`${siteConfig.domain}/llms.txt`} title="VizCore LLM Content Manifest" />
        <link rel="alternate" type="text/plain" href={`${siteConfig.domain}/llms-full.txt`} title="VizCore Full LLM Context" />
      </head>
      <body className="bg-[#060606] text-[#F7F7F5] font-sans antialiased selection:bg-[#FFC107] selection:text-[#060606] overflow-x-hidden min-h-screen flex flex-col justify-between">
        <LanguageProvider>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main id="main-content" className="flex-grow">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </LanguageProvider>
      </body>
    </html>
  );
}
