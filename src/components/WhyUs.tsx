"use client";

import React, { memo } from "react";

const WhyUs: React.FC = () => {
  const whyUs = [
    {
      icon: "🔒",
      title: "SECURE & PRIVATE",
      description:
        "Your credentials are encrypted and stored locally on your device.",
    },
    {
      icon: "📱",
      title: "CROSS PLATFORM",
      description: "Available on Android and iOS with a consistent experience.",
    },
    {
      icon: "⚡",
      title: "LIGHTNING FAST",
      description:
        "Get your store information in seconds with our optimized Flutter app.",
    },
  ];

  return (
    <section
      id="why-us"
      className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 valorant-whyus-bg valorant-texture-overlay z-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-block mb-6">
            <div className="relative px-3 py-2 sm:px-4 bg-valorant-red/30 bg-opacity-30 clip-corner">
              <span className="text-valorant-red/70 text-xs sm:text-sm tracking-widest">
                WHAT SETS US APART
              </span>
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            WHY <span className="text-valorant-red">CHOOSE</span> US
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {whyUs.map((item, idx) => (
            <div
              key={`why-us-${item.title}`}
              className="relative group why-us-item"
            >
              <article className="why-us-card relative bg-gray-900 bg-opacity-50 border border-valorant-red/50 clip-corner p-6 sm:p-8 lg:p-10 hover:border-valorant-red transition-all duration-300 h-full">
                {/* Icon */}
                <div
                  className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300"
                  aria-hidden="true"
                >
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 tracking-wide text-white group-hover:text-gray-200 transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-xs sm:text-sm lg:text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {item.description}
                </p>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 clip-corner pointer-events-none"></div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(WhyUs);
