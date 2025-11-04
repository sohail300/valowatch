"use client";

import dynamic from "next/dynamic";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import GlobalStyles from "../components/GlobalStyles";
import SmoothScrollCSS from "../components/SmoothScrollCSS";
import ValorantBackground from "../components/ValorantBackground";
import SkipLinks from "../components/SkipLinks";
import StructuredData from "../components/StructuredData";

// Dynamic imports for components below the fold
const Features = dynamic(() => import("../components/Features"), {
  loading: () => <div className="h-96 animate-pulse bg-gray-900/50" />,
});
const WhyUs = dynamic(() => import("../components/WhyUs"), {
  loading: () => <div className="h-96 animate-pulse bg-gray-900/50" />,
});
const HowItWorks = dynamic(() => import("../components/HowItWorks"), {
  loading: () => <div className="h-96 animate-pulse bg-gray-900/50" />,
});
const Footer = dynamic(() => import("../components/Footer"), {
  loading: () => <div className="h-64 animate-pulse bg-gray-900/50" />,
});
const FireCursorFixed = dynamic(() => import("../components/FireCursorFixed"), {
  ssr: false,
});

const ValorantLanding = () => {
  return (
    <SmoothScrollCSS>
      <div className="bg-black text-white overflow-hidden relative">
        <SkipLinks />
        <ValorantBackground />
        <div className="relative z-10">
          <Navigation />
          <main id="main-content" role="main">
            <Hero />
            <Features />
            <WhyUs />
            <HowItWorks />
          </main>
          <Footer />
        </div>
        <GlobalStyles />
        <FireCursorFixed />
        <StructuredData />
      </div>
    </SmoothScrollCSS>
  );
};

export default ValorantLanding;
