import React from 'react';
import { Metadata } from 'next';
import LocalLandingPage from '@/components/LocalLandingPage';
import { localPagesData } from '@/data/landing-pages-data';
import { notFound } from 'next/navigation';

const slug = 'digital-marketing-agency-trichy';
const data = localPagesData[slug];

export const metadata: Metadata = {
  title: data?.metaTitle,
  description: data?.metaDescription,
  alternates: {
    canonical: `https://mrk-pearl.vercel.app/${slug}`,
  },
  openGraph: {
    title: data?.metaTitle,
    description: data?.metaDescription,
    url: `https://mrk-pearl.vercel.app/${slug}`,
  },
};

export default function Page() {
  if (!data) notFound();
  return <LocalLandingPage data={data} />;
}
