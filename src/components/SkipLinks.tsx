"use client";

import { memo } from "react";

const SkipLinks = memo(() => {
  return (
    <div className="sr-only focus-within:not-sr-only">
      <a
        href="#main-content"
        className="absolute top-2 sm:top-4 left-2 sm:left-4 z-[9999] bg-valorant-red text-white px-3 py-2 sm:px-4 sm:py-2 lg:px-6 lg:py-3 text-xs sm:text-sm lg:text-base rounded focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-valorant-red"
      >
        Skip to main content
      </a>
      <a
        href="#features"
        className="absolute top-2 sm:top-4 left-32 sm:left-40 lg:left-48 z-[9999] bg-valorant-red text-white px-3 py-2 sm:px-4 sm:py-2 lg:px-6 lg:py-3 text-xs sm:text-sm lg:text-base rounded focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-valorant-red"
      >
        Skip to features
      </a>
      <a
        href="#why-us"
        className="absolute top-2 sm:top-4 left-56 sm:left-72 lg:left-80 z-[9999] bg-valorant-red text-white px-3 py-2 sm:px-4 sm:py-2 lg:px-6 lg:py-3 text-xs sm:text-sm lg:text-base rounded focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-valorant-red"
      >
        Skip to why choose us
      </a>
    </div>
  );
});

SkipLinks.displayName = "SkipLinks";

export default SkipLinks;
