"use client";

import React, { useEffect, useState } from "react";

const ScrollBasedBg: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.5;
  const rotationOffset = scrollY * 0.1;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Parallax moving elements */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        {/* Moving geometric shapes */}
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 border border-valorant-red/30 clip-hexagon"
          style={{ transform: `rotate(${rotationOffset}deg)` }}
        ></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-cyan-400/30 clip-hexagon"
          style={{ transform: `rotate(${-rotationOffset}deg)` }}
        ></div>
      </div>

      {/* Scroll-based color transitions */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${50 + scrollY * 0.01}% ${
            50 + scrollY * 0.005
          }%, 
                        rgba(255, 70, 85, ${0.03 + scrollY * 0.00005}) 0%, 
                        transparent 80%)`,
        }}
      ></div>

      {/* Dynamic particle system */}
      <div className="absolute inset-0">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={`scroll-particle-${i}`}
            className="absolute w-2 h-2 bg-valorant-red rounded-full opacity-40"
            style={{
              left: `${10 + i * 10}%`,
              top: `${20 + ((scrollY * 0.1 + i * 30) % 80)}%`,
              transform: `scale(${0.5 + Math.sin(scrollY * 0.01 + i) * 0.5})`,
              opacity: 0.2 + Math.sin(scrollY * 0.005 + i) * 0.2,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default ScrollBasedBg;
