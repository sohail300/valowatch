"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface NavigationProps {
  className?: string;
}

const Navigation: React.FC<NavigationProps> = ({ className = "" }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const borderRef = useRef<HTMLDivElement>(null);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const border = borderRef.current;
    if (!border) return;

    // Create the scroll-triggered border animation
    gsap.fromTo(
      border,
      {
        scaleX: 0.1, // Start with 10% width
      },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      }
    );

    return () => {
      for (const trigger of ScrollTrigger.getAll()) {
        trigger.kill();
      }
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 bg-black bg-opacity-80 backdrop-blur-md border-b border-valorant-red/30 valorant-texture-overlay ${className}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex justify-between items-center">
        <div className="text-lg sm:text-xl lg:text-2xl font-bold tracking-wider flex items-center gap-2 sm:gap-3">
          <h1 className="sr-only">ValoWatch - Valorant Shop Tracker</h1>
          <Image
            src="/logo.png"
            alt="ValoWatch Logo"
            width={32}
            height={32}
            className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8"
            priority
          />
          <span className="text-valorant-red">VALO</span>
          <span className="text-white">WATCH</span>
        </div>

        <div
          className="hidden md:flex gap-4 lg:gap-6 items-center"
          role="menubar"
        >
          <a
            href="#features"
            className="text-sm lg:text-base hover:text-valorant-red transition-colors focus:outline-none focus:ring-2 focus:ring-valorant-red focus:ring-offset-2 focus:ring-offset-black rounded px-2 py-1 whitespace-nowrap"
            role="menuitem"
          >
            FEATURES
          </a>
          <a
            href="#why-us"
            className="text-sm lg:text-base hover:text-valorant-red transition-colors focus:outline-none focus:ring-2 focus:ring-valorant-red focus:ring-offset-2 focus:ring-offset-black rounded px-2 py-1 whitespace-nowrap"
            role="menuitem"
          >
            WHY CHOOSE US
          </a>
          <a
            href="#demo"
            className="text-sm lg:text-base hover:text-valorant-red transition-colors focus:outline-none focus:ring-2 focus:ring-valorant-red focus:ring-offset-2 focus:ring-offset-black rounded px-2 py-1 whitespace-nowrap"
            role="menuitem"
          >
            DEMO
          </a>
          <button
            className="px-4 py-2 lg:px-6 lg:py-2 text-sm lg:text-base bg-valorant-red hover:bg-valorant-red/80 transition-all transform hover:scale-105 clip-corner focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-valorant-red whitespace-nowrap"
            role="menuitem"
            aria-label="Download ValoWatch app"
          >
            DOWNLOAD APP
          </button>
        </div>

        <button
          className="md:hidden p-2 -mr-2 focus:outline-none focus:ring-2 focus:ring-valorant-red focus:ring-offset-2 focus:ring-offset-black rounded"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-black bg-opacity-95 border-t border-valorant-red/30"
          role="menu"
          aria-label="Mobile navigation menu"
        >
          <div className="flex flex-col gap-4 p-4 sm:p-6">
            <a
              href="#features"
              className="text-base hover:text-valorant-red transition-colors focus:outline-none focus:ring-2 focus:ring-valorant-red focus:ring-offset-2 focus:ring-offset-black rounded px-2 py-1"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              FEATURES
            </a>
            <a
              href="#why-us"
              className="text-base hover:text-valorant-red transition-colors focus:outline-none focus:ring-2 focus:ring-valorant-red focus:ring-offset-2 focus:ring-offset-black rounded px-2 py-1"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              WHY CHOOSE US
            </a>
            <a
              href="#demo"
              className="text-base hover:text-valorant-red transition-colors focus:outline-none focus:ring-2 focus:ring-valorant-red focus:ring-offset-2 focus:ring-offset-black rounded px-2 py-1"
              role="menuitem"
              onClick={() => setMobileMenuOpen(false)}
            >
              DEMO
            </a>
            <button
              className="px-6 py-3 text-base bg-valorant-red hover:bg-valorant-red/80 transition-all clip-corner focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-valorant-red text-center"
              role="menuitem"
              aria-label="Download ValoWatch app"
            >
              DOWNLOAD APP
            </button>
          </div>
        </div>
      )}

      {/* Scroll-triggered bottom border */}
      <div
        ref={borderRef}
        className="absolute bottom-0 left-0 w-full h-px bg-valorant-red origin-center shadow-[0_0_10px_#ff4655,0_0_20px_#ff4655,0_0_30px_#ff4655]"
        style={{ transform: "scaleX(0.1)" }}
      />
    </nav>
  );
};

export default Navigation;
