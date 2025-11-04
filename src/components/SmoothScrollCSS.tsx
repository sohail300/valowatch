"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollCSSProps {
  children: React.ReactNode;
}

const SmoothScrollCSS: React.FC<SmoothScrollCSSProps> = ({ children }) => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Enable smooth scrolling via CSS
    document.documentElement.style.scrollBehavior = "smooth";

    const ctx = gsap.context(() => {
      // Parallax effects
      const parallaxElements = document.querySelectorAll("[data-speed]");
      for (const element of parallaxElements) {
        const htmlElement = element as HTMLElement;
        const speed = Number.parseFloat(htmlElement.dataset.speed || "0.5");

        gsap.to(element, {
          yPercent: -50 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 2, // Smoother scrub
            invalidateOnRefresh: true,
          },
        });
      }

      // Disabled section animations to prevent jumping issues
      // const sections = document.querySelectorAll(".animate-on-scroll");
      // Section animations removed as they were causing scroll jumping

      // Feature cards with improved stagger
      const whyUsCards = document.querySelectorAll(".why-us-card");
      if (whyUsCards.length > 0) {
        gsap.fromTo(
          whyUsCards,
          {
            opacity: 0,
            y: 30,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power2.out",
            stagger: 0.2,
            scrollTrigger: {
              trigger: whyUsCards[0],
              start: "top 85%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Step cards with smoother animation
      const stepCards = document.querySelectorAll(".step-card");
      if (stepCards.length > 0) {
        gsap.fromTo(
          stepCards,
          {
            opacity: 0,
            x: -30,
            rotation: -2,
          },
          {
            opacity: 1,
            x: 0,
            rotation: 0,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.25,
            scrollTrigger: {
              trigger: stepCards[0],
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });

    return () => {
      ctx.revert();
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScrollCSS;
