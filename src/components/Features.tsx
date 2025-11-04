"use client";

import { Download } from "lucide-react";
import React, { memo } from "react";

const Features: React.FC = () => {
  const features = [
    {
      icon: "📦",
      title: "BUNDLES",
      desc: "Track exclusive weapon bundles and limited-time collections.",
    },
    {
      icon: "🛒",
      title: "DAILY STORE",
      desc: "Monitor your daily shop rotation. Get notified when your wishlist items appear.",
    },
    {
      icon: "🌠",
      title: "ACCESSORY SHOP",
      desc: "Keep watch on player cards, sprays, gun buddies, and titles. Complete your collection with ease.",
    },
    {
      icon: "🌙",
      title: "NIGHT MARKET",
      desc: "Get alerts for the special Night Market events with discounted premium skins at unbeatable prices.",
    },
    {
      icon: "🔔",
      title: "ALERTS",
      desc: "Set custom notifications for specific skins. Never miss your favorite cosmetics.",
    },
  ];

  return (
    <section
      id="features"
      className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 valorant-features-bg valorant-texture-overlay z-10"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-block mb-6">
            <div className="relative px-3 py-2 sm:px-4 bg-valorant-red/30 bg-opacity-30 clip-corner demo-badge">
              <span className="text-valorant-red/70 text-xs sm:text-sm tracking-widest">
                TRACK EVERYTHING
              </span>
            </div>
          </div>
          <h2
            id="features-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            POWERFUL <span className="text-valorant-red">FEATURES</span>
          </h2>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10"
          role="list"
        >
          {features.map((feature, idx) => (
            <div
              key={`feature-${feature.title}`}
              className="relative group"
              role="listitem"
            >
              <article className="feature-card relative bg-gray-900 bg-opacity-50 border border-valorant-red/50 hover:border-valorant-red clip-corner p-6 sm:p-8 lg:p-10 transition-all duration-300 h-full">
                {/* Icon */}
                <div
                  className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300"
                  aria-hidden="true"
                >
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 tracking-wide text-white transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-xs sm:text-sm lg:text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {feature.desc}
                </p>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 clip-corner pointer-events-none"></div>
              </article>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-8 sm:mt-12">
          <div className="inline-block">
            <button
              className="group px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base bg-valorant-red hover:bg-valorant-red/80 cursor-pointer transition-all transform hover:scale-105 clip-corner flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-valorant-red"
              aria-label="Download ValoWatch mobile app"
            >
              <Download
                className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
                aria-hidden="true"
              />
              <span className="font-bold tracking-wider">DOWNLOAD APP</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Features);
