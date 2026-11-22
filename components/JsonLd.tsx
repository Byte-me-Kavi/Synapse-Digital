"use client";

import Script from "next/script";

export default function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://synapsedigital.dev/#organization",
        "name": "Synapse Digital",
        "legalName": "Synapse Digital (Pvt) Ltd",
        "logo": "https://synapsedigital.dev/brand/logo-stacked-black.png",
        "image": "https://synapsedigital.dev/og-image.png",
        "url": "https://synapsedigital.dev",
        "telephone": "+94702735724",
        "email": "synapsedigitaldev@gmail.com",
        "priceRange": "$$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Kirulapone",
          "addressLocality": "Colombo 5",
          "addressRegion": "Western Province",
          "postalCode": "00500",
          "addressCountry": "LK"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 6.8968,
          "longitude": 79.8769
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        },
        "sameAs": [
          "https://www.linkedin.com/company/synapse-digital",
          "https://github.com/synapse-digital"
        ],
        "offers": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Web Design Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "SEO & Digital Marketing"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Conversion Rate Optimization"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Infrastructure & Business Wi-Fi Installation"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "AI Chatbots & Workflow Automation"
            }
          }
        ]
      }
    ]
  };

  return (
    <Script
      id="json-ld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
