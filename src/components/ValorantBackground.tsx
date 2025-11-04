"use client";

import React, { memo } from "react";
import dynamic from "next/dynamic";

// Lazy load heavy background components
const ValorantWeaponBg = dynamic(() => import("./ValorantWeaponBg"), {
  ssr: false,
});
const ScrollBasedBg = dynamic(() => import("./ScrollBasedBg"), {
  ssr: false,
});

const ValorantBackground: React.FC = () => {
  return (
    <>
      {/* Main background with Valorant-inspired patterns */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>

        {/* Valorant map-inspired geometric patterns */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 1920 1080"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Grid pattern like Valorant maps */}
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#ff4655"
                  strokeWidth="0.5"
                  opacity="0.3"
                />
              </pattern>
              <pattern
                id="hexGrid"
                width="60"
                height="52"
                patternUnits="userSpaceOnUse"
              >
                <polygon
                  points="30,0 52,15 52,37 30,52 8,37 8,15"
                  fill="none"
                  stroke="#ff4655"
                  strokeWidth="0.3"
                  opacity="0.2"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <rect width="100%" height="100%" fill="url(#hexGrid)" />
          </svg>
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0">
          {/* Large hexagons */}
          <div className="absolute top-20 left-10 w-32 h-32 border border-valorant-red/20 clip-hexagon animate-float opacity-30"></div>
          <div
            className="absolute top-1/3 right-20 w-24 h-24 border border-cyan-400/20 clip-hexagon animate-float opacity-20"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-1/4 left-1/4 w-20 h-20 border border-yellow-400/20 clip-hexagon animate-float opacity-25"
            style={{ animationDelay: "4s" }}
          ></div>

          {/* Valorant-style corner cuts */}
          <div className="absolute top-1/2 right-10 w-40 h-16 bg-valorant-red/10 clip-corner animate-pulse opacity-40"></div>
          <div
            className="absolute bottom-20 left-1/3 w-32 h-12 bg-cyan-400/10 clip-corner animate-pulse opacity-30"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        {/* Agent silhouettes */}
        <div className="absolute inset-0 opacity-5">
          {/* Jett silhouette */}
          <div className="absolute top-1/4 right-1/4 w-64 h-80">
            <svg viewBox="0 0 200 300" className="w-full h-full">
              <path
                d="M100 20 L120 40 L130 80 L125 120 L135 160 L130 200 L120 240 L100 280 L80 240 L70 200 L75 160 L85 120 L80 80 L90 40 Z"
                fill="url(#agentGradient)"
                opacity="0.3"
              />
              <defs>
                <linearGradient
                  id="agentGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ff4655" />
                  <stop offset="100%" stopColor="#00d4ff" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Sage silhouette */}
          <div className="absolute bottom-1/4 left-1/6 w-48 h-72">
            <svg viewBox="0 0 180 270" className="w-full h-full">
              <path
                d="M90 15 L110 35 L115 75 L120 115 L125 155 L115 195 L105 235 L90 270 L75 235 L65 195 L75 155 L80 115 L85 75 L70 35 Z"
                fill="url(#sageGradient)"
                opacity="0.2"
              />
              <defs>
                <linearGradient
                  id="sageGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#00ff88" />
                  <stop offset="100%" stopColor="#ff4655" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={`red-particle-${i}`}
              className="absolute w-1 h-1 bg-valorant-red rounded-full animate-pulse opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            ></div>
          ))}
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={`cyan-particle-${i}`}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse opacity-25"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${1.5 + Math.random() * 2.5}s`,
              }}
            ></div>
          ))}
        </div>

        {/* Subtle glitch overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-valorant-red/2 to-transparent animate-pulse opacity-10"></div>
      </div>

      {/* Weapon and ability backgrounds */}
      <ValorantWeaponBg />

      {/* Scroll-based dynamic backgrounds */}
      <ScrollBasedBg />

      {/* Section-specific backgrounds */}
      <style jsx global>{`
        .valorant-hero-bg {
          background: radial-gradient(
              circle at 20% 80%,
              rgba(255, 70, 85, 0.08) 0%,
              transparent 60%
            ),
            radial-gradient(
              circle at 80% 20%,
              rgba(0, 212, 255, 0.06) 0%,
              transparent 60%
            ),
            linear-gradient(
              135deg,
              rgba(0, 0, 0, 0.95) 0%,
              rgba(15, 15, 15, 0.98) 100%
            );
        }

        .valorant-features-bg {
          background: linear-gradient(
              45deg,
              rgba(255, 70, 85, 0.02) 0%,
              transparent 30%,
              transparent 70%,
              rgba(0, 212, 255, 0.03) 100%
            ),
            radial-gradient(
              circle at 50% 50%,
              rgba(255, 70, 85, 0.04) 0%,
              transparent 80%
            );
        }

        .valorant-whyus-bg {
          background: linear-gradient(
              180deg,
              rgba(0, 0, 0, 0.98) 0%,
              rgba(255, 70, 85, 0.04) 50%,
              rgba(0, 0, 0, 0.98) 100%
            ),
            repeating-linear-gradient(
              90deg,
              transparent 0px,
              rgba(255, 70, 85, 0.015) 1px,
              transparent 2px,
              transparent 40px
            );
        }

        .valorant-howitworks-bg {
          background: radial-gradient(
              ellipse at top,
              rgba(0, 212, 255, 0.15) 0%,
              transparent 60%
            ),
            radial-gradient(
              circle at bottom right,
              rgba(255, 70, 85, 0.08) 0%,
              transparent 50%
            ),
            repeating-linear-gradient(
              45deg,
              transparent 0px,
              rgba(0, 212, 255, 0.02) 1px,
              transparent 2px,
              transparent 60px
            ),
            linear-gradient(
              135deg,
              rgba(0, 0, 0, 0.92) 0%,
              rgba(15, 15, 25, 0.95) 50%,
              rgba(5, 5, 15, 0.98) 100%
            );
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default memo(ValorantBackground);
