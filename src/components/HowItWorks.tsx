"use client";

import React, { memo } from "react";

const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "AUTHENTICATE",
      desc: "Securely log in with your Riot ID. Your credentials are encrypted and never stored.",
      hasVideo: true,
      videoSrc: "/videos/login-demo.mp4",
      videoPoster: "/images/login-poster.jpg",
    },
    {
      num: "02",
      title: "VIEW YOUR STORES",
      desc: "Instantly view your personalized daily shop, current bundles, and available offers.",
      hasVideo: true,
      videoSrc: "/videos/stores-demo.mp4",
      videoPoster: "/images/stores-poster.jpg",
    },
    {
      num: "03",
      title: "SET ALERTS",
      desc: "Set alerts for your wishlist. We'll notify you when your desired skins rotate in.",
      hasVideo: true,
      videoSrc: "/videos/wishlist-demo.mp4",
      videoPoster: "/images/wishlist-poster.jpg",
    },
  ];

  return (
    <section
      id="demo"
      className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 valorant-howitworks-bg valorant-texture-overlay z-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-block mb-6">
            <div className="relative px-3 py-2 sm:px-4 bg-valorant-red/30 bg-opacity-30 clip-corner demo-badge">
              <span className="text-valorant-red/70 text-xs sm:text-sm tracking-widest">
                SEE IT IN ACTION
              </span>
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            WATCH <span className="text-valorant-red">DEMO</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {steps.map((step, idx) => (
            <div key={`step-${step.num}`} className="relative">
              <article className="step-card relative bg-gray-900 bg-opacity-50 border border-valorant-red/50 clip-corner p-6 sm:p-8 lg:p-10 hover:border-valorant-red transition-all">
                <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-valorant-red clip-hexagon flex items-center justify-center text-lg sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 mx-auto">
                  {step.num}
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-center tracking-wide">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm lg:text-base text-center leading-relaxed mb-4 sm:mb-6">
                  {step.desc}
                </p>

                {step.hasVideo && (
                  <div className="relative mt-4 sm:mt-6">
                    <video
                      className="w-full h-48 sm:h-56 lg:h-56 xl:h-56 object-cover rounded-lg transition-all duration-300"
                      poster={step.videoPoster}
                      controls
                      preload="none"
                      aria-label={`Demo video for ${step.title}`}
                    >
                      <source src={step.videoSrc} type="video/mp4" />
                      <track
                        kind="captions"
                        src={`/captions/${step.title
                          .toLowerCase()
                          .replaceAll(/\s+/g, "-")}-captions.vtt`}
                        srcLang="en"
                        label="English captions"
                        default
                      />
                      <p className="text-gray-400 text-sm text-center p-4">
                        Your browser does not support the video tag.{" "}
                        <a
                          href={step.videoSrc}
                          className="text-valorant-red hover:underline"
                        >
                          Download the video
                        </a>
                      </p>
                    </video>

                    {/* Video overlay with play icon when paused */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-16 h-16 bg-valorant-red/80 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                        <svg
                          className="w-8 h-8 text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(HowItWorks);
