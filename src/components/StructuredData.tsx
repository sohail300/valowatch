"use client";

import { memo } from "react";

const StructuredData = memo(() => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ValoWatch",
    alternateName: "Valorant Shop Tracker",
    url: "https://valowatch.app",
    description:
      "Track your Valorant shop, night market, and get alerts for your favorite skins",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://valowatch.app/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
    sameAs: [
      "https://github.com/valowatch/app",
      "https://discord.gg/valowatch",
      "https://twitter.com/valowatch",
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ValoWatch",
    url: "https://valowatch.app",
    logo: "https://valowatch.app/logo.png",
    description:
      "ValoWatch helps Valorant players track their daily shop, night market, and get notifications for their favorite skins.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "sohailatwork10@gmail.com",
      availableLanguage: "English",
    },
    sameAs: [
      "https://github.com/valowatch/app",
      "https://discord.gg/valowatch",
      "https://twitter.com/valowatch",
    ],
  };

  const softwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ValoWatch",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Utility",
    operatingSystem: ["Android", "iOS", "Web"],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1250",
      bestRating: "5",
      worstRating: "1",
    },
    description:
      "Never miss your favorite Valorant skins! Track daily shop, night market, bundles & get instant alerts.",
    featureList: [
      "Daily shop tracking",
      "Night market alerts",
      "Bundle notifications",
      "Wishlist management",
      "Secure authentication",
      "Cross-platform support",
    ],
    screenshot: "https://valowatch.app/screenshot.png",
    downloadUrl: "https://valowatch.app/download",
    installUrl: "https://valowatch.app/install",
    softwareVersion: "2.1.0",
    datePublished: "2024-01-15",
    dateModified: new Date().toISOString().split("T")[0],
    author: {
      "@type": "Organization",
      name: "ValoWatch Team",
    },
    publisher: {
      "@type": "Organization",
      name: "ValoWatch",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://valowatch.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Features",
        item: "https://valowatch.app#features",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Download",
        item: "https://valowatch.app#download",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
});

StructuredData.displayName = "StructuredData";

export default StructuredData;
