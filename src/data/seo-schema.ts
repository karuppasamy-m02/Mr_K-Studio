import { siteConfig } from "./config";
import { faqData } from "./faq";

/**
 * Master Linked JSON-LD Graph for VizCore Digital Consultancy
 * Engineered for Google Search, Knowledge Graph, Local Pack, and GEO (AI Search Engines)
 */
export function getMasterJsonLd() {
  const orgId = `${siteConfig.domain}/#organization`;
  const personId = `${siteConfig.domain}/#founder`;
  const websiteId = `${siteConfig.domain}/#website`;
  const localBusinessId = `${siteConfig.domain}/#localbusiness`;
  const faqId = `${siteConfig.domain}/#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      // 1. WebSite Schema
      {
        "@type": "WebSite",
        "@id": websiteId,
        "url": siteConfig.domain,
        "name": siteConfig.name,
        "alternateName": siteConfig.alternateNames,
        "description": siteConfig.description,
        "publisher": { "@id": orgId },
        "inLanguage": ["en-IN", "ta-IN"],
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${siteConfig.domain}/blog?q={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        }
      },

      // 2. Organization Schema
      {
        "@type": "Organization",
        "@id": orgId,
        "name": "VizCore",
        "alternateName": siteConfig.alternateNames,
        "legalName": "VizCore Digital Consultancy",
        "url": siteConfig.domain,
        "logo": {
          "@type": "ImageObject",
          "url": `${siteConfig.domain}/logo/vizcore-logo.jpg`,
          "width": "1080",
          "height": "1080",
          "caption": "VizCore Digital Consultancy Official Logo"
        },
        "image": `${siteConfig.domain}/logo/vizcore-logo.jpg`,
        "founder": { "@id": personId },
        "parentOrganization": {
          "@type": "Organization",
          "name": "MR K",
          "description": "Parent company and digital ecosystem of VizCore Digital Consultancy."
        },
        "foundingLocation": {
          "@type": "Place",
          "name": "Tiruchirappalli, Tamil Nadu, India"
        },
        "telephone": siteConfig.contact.phone,
        "email": siteConfig.contact.email,
        "sameAs": [
          siteConfig.socials.instagram,
          siteConfig.socials.linkedin,
          siteConfig.socials.youtube,
          siteConfig.socials.facebook,
          siteConfig.socials.github,
          siteConfig.socials.behance,
          siteConfig.socials.twitter,
          siteConfig.socials.googleBusiness
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": siteConfig.contact.phone,
          "contactType": "customer service",
          "availableLanguage": ["English", "Tamil"],
          "areaServed": "IN"
        }
      },

      // 3. Founder / Principal Consultant Schema
      {
        "@type": "Person",
        "@id": personId,
        "name": siteConfig.founder.name,
        "jobTitle": siteConfig.founder.jobTitle,
        "description": siteConfig.founder.bio,
        "worksFor": { "@id": orgId },
        "url": `${siteConfig.domain}/about/karuppasamy-m`,
        "image": `${siteConfig.domain}/logo/vizcore-logo.jpg`,
        "sameAs": [
          siteConfig.socials.instagram,
          siteConfig.socials.linkedin,
          siteConfig.socials.github,
          siteConfig.socials.behance
        ],
        "knowsAbout": siteConfig.founder.knowsAbout,
        "nationality": {
          "@type": "Country",
          "name": "India"
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": siteConfig.contact.address.addressLocality,
          "addressRegion": siteConfig.contact.address.addressRegion,
          "addressCountry": "IN"
        }
      },

      // 4. LocalBusiness & ProfessionalService Schema
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": localBusinessId,
        "name": "VizCore Digital Consultancy",
        "url": siteConfig.domain,
        "parentOrganization": { "@id": orgId },
        "telephone": siteConfig.contact.phone,
        "email": siteConfig.contact.email,
        "priceRange": "₹₹",
        "currenciesAccepted": "INR, USD",
        "paymentAccepted": "Cash, Credit Card, UPI, Bank Transfer, Net Banking",
        "image": `${siteConfig.domain}/logo/vizcore-logo.jpg`,
        "logo": `${siteConfig.domain}/logo/vizcore-logo.jpg`,
        "hasMap": "https://maps.google.com/maps?q=Tiruchirappalli%2C%20Tamil%20Nadu%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": siteConfig.contact.address.streetAddress,
          "addressLocality": siteConfig.contact.address.addressLocality,
          "addressRegion": siteConfig.contact.address.addressRegion,
          "postalCode": siteConfig.contact.address.postalCode,
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": siteConfig.contact.geo.latitude,
          "longitude": siteConfig.contact.geo.longitude
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "19:00"
        },
        "areaServed": [
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": siteConfig.contact.geo.latitude,
              "longitude": siteConfig.contact.geo.longitude
            },
            "geoRadius": "100000"
          },
          ...siteConfig.serviceAreas.map(area => ({
            "@type": "AdministrativeArea",
            "name": area
          }))
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "VizCore Digital Consultancy Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Brand Strategy & Identity Design",
                "description": "Minimal, high-impact brand identity systems, vector logo design, typography specs, and executive branding.",
                "url": `${siteConfig.domain}/branding-agency-trichy`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Web Engineering & Next.js Development",
                "description": "Sub-second, responsive, motion-rich websites engineered for conversion, SEO, and Core Web Vitals.",
                "url": `${siteConfig.domain}/website-development-trichy`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "SEO & GEO (AI Search Optimization)",
                "description": "Technical SEO, Google Maps dominance, linked JSON-LD schema, and generative AI citation visibility.",
                "url": `${siteConfig.domain}/seo-services-trichy`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Social Media Growth & Management",
                "description": "Strategic monthly content calendars, editorial creatives, and organic audience scaling on Instagram & Facebook.",
                "url": `${siteConfig.domain}/social-media-marketing-trichy`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Motion Graphics & Short-Form Video",
                "description": "Kinetic typography, brand films, and high-retention Instagram Reels crafted for modern audiences.",
                "url": `${siteConfig.domain}/video-editing-services-trichy`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Digital Growth & Performance Marketing",
                "description": "Data-driven Meta Ads and Google Search campaigns built for measurable ROI and qualified lead generation.",
                "url": `${siteConfig.domain}/digital-marketing-agency-trichy`
              }
            }
          ]
        }
      },

      // 5. FAQPage Schema for Rich Results & AI Citations
      {
        "@type": "FAQPage",
        "@id": faqId,
        "mainEntity": faqData.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };
}

/**
 * Service Page Specific Schema
 */
export function getServiceJsonLd(serviceName: string, serviceDescription: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.domain}/${slug}#service`,
    "name": serviceName,
    "serviceType": serviceName,
    "description": serviceDescription,
    "provider": {
      "@type": "LocalBusiness",
      "name": "VizCore Digital Consultancy",
      "url": siteConfig.domain,
      "telephone": siteConfig.contact.phone
    },
    "areaServed": siteConfig.serviceAreas.map(area => ({
      "@type": "AdministrativeArea",
      "name": area
    })),
    "termsOfService": `${siteConfig.domain}/terms-of-service`
  };
}

/**
 * FAQPage Schema Generator
 */
export function getFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

/**
 * Breadcrumbs Schema Generator
 */
export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}
