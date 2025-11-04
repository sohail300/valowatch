"use client";

import React from "react";

const ValorantWeaponBg: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Weapon silhouettes */}
      <div className="absolute inset-0 opacity-5">
        {/* Vandal outline */}
        <div className="absolute top-1/4 left-10 w-80 h-20 rotate-12">
          <svg viewBox="0 0 400 80" className="w-full h-full">
            <path
              d="M20 40 L50 35 L100 35 L150 30 L200 30 L250 25 L300 25 L350 30 L380 35 L380 45 L350 50 L300 55 L250 55 L200 50 L150 50 L100 45 L50 45 Z"
              fill="url(#weaponGradient1)"
              stroke="rgba(255, 70, 85, 0.3)"
              strokeWidth="1"
            />
            <defs>
              <linearGradient
                id="weaponGradient1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgba(255, 70, 85, 0.1)" />
                <stop offset="100%" stopColor="rgba(0, 212, 255, 0.1)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Phantom outline */}
        <div className="absolute bottom-1/3 right-20 w-72 h-16 -rotate-6">
          <svg viewBox="0 0 360 64" className="w-full h-full">
            <path
              d="M15 32 L45 28 L90 28 L140 24 L190 24 L240 20 L290 20 L340 24 L340 40 L290 44 L240 44 L190 40 L140 40 L90 36 L45 36 Z"
              fill="url(#weaponGradient2)"
              stroke="rgba(0, 212, 255, 0.3)"
              strokeWidth="1"
            />
            <defs>
              <linearGradient
                id="weaponGradient2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgba(0, 212, 255, 0.1)" />
                <stop offset="100%" stopColor="rgba(157, 78, 221, 0.1)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Operator outline */}
        <div className="absolute top-2/3 left-1/3 w-96 h-12 rotate-3">
          <svg viewBox="0 0 480 48" className="w-full h-full">
            <path
              d="M10 24 L60 20 L120 20 L180 16 L240 16 L300 12 L360 12 L420 16 L460 20 L460 28 L420 32 L360 36 L300 36 L240 32 L180 32 L120 28 L60 28 Z"
              fill="url(#weaponGradient3)"
              stroke="rgba(0, 255, 136, 0.3)"
              strokeWidth="1"
            />
            <defs>
              <linearGradient
                id="weaponGradient3"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgba(0, 255, 136, 0.1)" />
                <stop offset="100%" stopColor="rgba(255, 255, 0, 0.1)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Ability icons scattered */}
      <div className="absolute inset-0 opacity-10">
        {/* Spike icon */}
        <div className="absolute top-1/5 right-1/4 w-16 h-16">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <polygon
              points="32,8 48,24 32,40 16,24"
              fill="rgba(255, 70, 85, 0.6)"
              stroke="rgba(255, 70, 85, 0.8)"
              strokeWidth="2"
            />
            <circle cx="32" cy="24" r="4" fill="rgba(255, 255, 255, 0.8)" />
          </svg>
        </div>

        {/* Orb icon */}
        <div className="absolute bottom-1/5 left-1/5 w-12 h-12">
          <svg viewBox="0 0 48 48" className="w-full h-full">
            <circle
              cx="24"
              cy="24"
              r="16"
              fill="none"
              stroke="rgba(0, 212, 255, 0.6)"
              strokeWidth="3"
            />
            <circle cx="24" cy="24" r="8" fill="rgba(0, 212, 255, 0.4)" />
            <circle cx="24" cy="24" r="3" fill="rgba(255, 255, 255, 0.8)" />
          </svg>
        </div>

        {/* Ultimate orb */}
        <div className="absolute top-1/2 left-1/6 w-14 h-14">
          <svg viewBox="0 0 56 56" className="w-full h-full">
            <polygon
              points="28,4 44,20 28,36 12,20"
              fill="none"
              stroke="rgba(255, 255, 0, 0.6)"
              strokeWidth="3"
            />
            <polygon
              points="28,12 36,20 28,28 20,20"
              fill="rgba(255, 255, 0, 0.4)"
            />
          </svg>
        </div>
      </div>

      {/* Map callout style elements */}
      <div className="absolute inset-0 opacity-8">
        {/* A Site marker */}
        <div className="absolute top-1/4 right-1/3 w-8 h-8 border-2 border-valorant-red rounded-full flex items-center justify-center text-xs font-bold text-valorant-red">
          A
        </div>

        {/* B Site marker */}
        <div className="absolute bottom-1/3 left-1/4 w-8 h-8 border-2 border-cyan-400 rounded-full flex items-center justify-center text-xs font-bold text-cyan-400">
          B
        </div>

        {/* Mid marker */}
        <div className="absolute top-1/2 right-1/5 w-8 h-8 border-2 border-yellow-400 rounded-full flex items-center justify-center text-xs font-bold text-yellow-400">
          M
        </div>
      </div>

      {/* Animated radar sweep */}
      <div className="absolute top-10 right-10 w-32 h-32 opacity-20">
        <svg
          viewBox="0 0 128 128"
          className="w-full h-full animate-spin"
          style={{ animationDuration: "8s" }}
        >
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke="rgba(0, 212, 255, 0.3)"
            strokeWidth="1"
          />
          <circle
            cx="64"
            cy="64"
            r="40"
            fill="none"
            stroke="rgba(0, 212, 255, 0.2)"
            strokeWidth="1"
          />
          <circle
            cx="64"
            cy="64"
            r="20"
            fill="none"
            stroke="rgba(0, 212, 255, 0.4)"
            strokeWidth="1"
          />
          <line
            x1="64"
            y1="4"
            x2="64"
            y2="124"
            stroke="rgba(0, 212, 255, 0.2)"
            strokeWidth="1"
          />
          <line
            x1="4"
            y1="64"
            x2="124"
            y2="64"
            stroke="rgba(0, 212, 255, 0.2)"
            strokeWidth="1"
          />
          <path
            d="M64 64 L64 4 A60 60 0 0 1 124 64 Z"
            fill="rgba(255, 70, 85, 0.1)"
          />
        </svg>
      </div>
    </div>
  );
};

export default ValorantWeaponBg;
