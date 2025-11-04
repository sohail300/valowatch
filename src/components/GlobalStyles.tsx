"use client";

import React, { memo } from "react";

const GlobalStyles: React.FC = () => {
  return (
    <>
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        .clip-corner {
          clip-path: polygon(
            0 0,
            calc(100% - 12px) 0,
            100% 12px,
            100% 100%,
            0 100%
          );
        }

        .clip-hexagon {
          clip-path: polygon(
            30% 0%,
            70% 0%,
            100% 30%,
            100% 70%,
            70% 100%,
            30% 100%,
            0% 70%,
            0% 30%
          );
        }

        .glitch-text {
          position: relative;
          animation: glitch 3s infinite;
        }

        .demo-badge {
          position: relative;
        }

        .demo-badge::before {
          content: "";
          position: absolute;
          top: -1px;
          left: -1px;
          right: -1px;
          bottom: -1px;
          background: #ff4655;
          clip-path: polygon(
            0 0,
            calc(100% - 12px) 0,
            100% 12px,
            100% 100%,
            0 100%
          );
          z-index: -1;
        }

        @keyframes glitch {
          0%,
          90%,
          100% {
            transform: translate(0);
          }
          92% {
            transform: translate(-2px, 2px);
          }
          94% {
            transform: translate(2px, -2px);
          }
          96% {
            transform: translate(-2px, -2px);
          }
          98% {
            transform: translate(2px, 2px);
          }
        }
      `}</style>
      <style jsx global>{`
        /* Enhanced smooth scroll optimization */
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 80px;
        }

        body {
          overflow-x: hidden;
          overscroll-behavior: none;
          position: relative;
        }

        /* Fix for scroll jumping issues */
        section {
          position: relative;
          transform: none !important;
        }

        .why-us-item,
        .feature-item,
        .step-item {
          position: relative;
          transform: none;
        }

        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          box-sizing: border-box;
        }

        /* Hide scrollbar completely */
        ::-webkit-scrollbar {
          display: none;
          width: 0;
        }

        /* Hide scrollbar for Firefox */
        html {
          scrollbar-width: none;
        }

        /* Hide scrollbar for all browsers */
        body {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        /* Optimize animations for better performance */
        .animate-on-scroll {
          opacity: 1;
          transform: none;
        }

        .why-us-card,
        .step-card,
        .feature-card {
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        /* Performance optimizations for specific elements */
        .clip-corner,
        .clip-hexagon {
          transform: translateZ(0);
        }

        img,
        video {
          content-visibility: auto;
          contain-intrinsic-size: 300px 200px;
        }

        /* Fire cursor styles */
        *,
        *:hover {
          cursor: none !important;
        }

        body {
          cursor: none !important;
        }

        .fire-cursor {
          transition: transform 0.1s ease-out;
        }

        .fire-cursor-trail {
          transition: transform 0.15s ease-out;
        }

        /* Interactive element hover states */
        button:hover,
        a:hover,
        [role="button"]:hover {
          transform: scale(1.05);
          transition: transform 0.2s ease-out;
        }

        /* Fire cursor click animation */
        @keyframes fireBlast {
          0% {
            transform: scale(1);
            filter: brightness(1);
          }
          50% {
            transform: scale(1.3);
            filter: brightness(1.5) saturate(1.5);
          }
          100% {
            transform: scale(1);
            filter: brightness(1);
          }
        }

        .fire-cursor.clicking {
          animation: fireBlast 0.3s ease-out;
        }

        .clip-corner {
          clip-path: polygon(
            0 0,
            calc(100% - 12px) 0,
            100% 12px,
            100% 100%,
            0 100%
          );
        }

        .clip-hexagon {
          clip-path: polygon(
            30% 0%,
            70% 0%,
            100% 30%,
            100% 70%,
            70% 100%,
            30% 100%,
            0% 70%,
            0% 30%
          );
        }

        .glitch-text {
          position: relative;
          animation: glitch 3s infinite;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        @keyframes glitch {
          0%,
          90%,
          100% {
            transform: translate(0);
          }
          92% {
            transform: translate(-2px, 2px);
          }
          94% {
            transform: translate(2px, -2px);
          }
          96% {
            transform: translate(-2px, -2px);
          }
          98% {
            transform: translate(2px, 2px);
          }
        }

        /* Valorant-themed background animations */
        @keyframes valorantPulse {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.05);
          }
        }

        @keyframes valorantGlow {
          0%,
          100% {
            box-shadow: 0 0 5px rgba(255, 70, 85, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(255, 70, 85, 0.6),
              0 0 30px rgba(0, 212, 255, 0.3);
          }
        }

        @keyframes mapSweep {
          0% {
            transform: rotate(0deg) scale(0.8);
            opacity: 0.1;
          }
          50% {
            opacity: 0.3;
          }
          100% {
            transform: rotate(360deg) scale(1.2);
            opacity: 0.1;
          }
        }

        .valorant-pulse {
          animation: valorantPulse 3s ease-in-out infinite;
        }

        .valorant-glow {
          animation: valorantGlow 2s ease-in-out infinite;
        }

        .map-sweep {
          animation: mapSweep 15s linear infinite;
        }
      `}</style>
    </>
  );
};

export default memo(GlobalStyles);
