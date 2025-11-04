"use client";

import React, { memo } from "react";
import Image from "next/image";
import { Download, Github } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 sm:pb-16 valorant-hero-bg valorant-texture-overlay"
      aria-label="Hero section"
    >
      <div className="max-w-7xl w-full flex flex-col md:flex-row gap-8 lg:gap-12 items-center justify-center z-10">
        <div className="space-y-4 sm:space-y-6 w-full text-center md:text-left mt-16 md:mt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="text-white mb-2 block">NEVER MISS YOUR</span>
            <span className="text-valorant-red glitch-text block">
              FAVORITE SKINS
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto md:mx-0">
            Track your Valorant shop, night market, and get alerts - all in one
            sleek mobile app.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
            <button
              className="group px-6 py-3 sm:px-8 sm:py-4 bg-valorant-red hover:bg-valorant-red/80 cursor-pointer transition-all transform hover:scale-105 clip-corner flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-valorant-red text-sm sm:text-base"
              aria-label="Download ValoWatch mobile app"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span className="font-bold tracking-wider">DOWNLOAD APP</span>
            </button>
            <button
              className="group px-6 py-3 sm:px-8 sm:py-4 bg-white text-valorant-red hover:opacity-90 transition-all clip-corner flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-valorant-red focus:ring-offset-2 focus:ring-offset-white text-sm sm:text-base"
              aria-label="View ValoWatch source code on GitHub"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span className="font-bold tracking-wider">SOURCE CODE</span>
            </button>
          </div>

          <p className="text-gray-500 text-xs sm:text-sm mt-3 sm:mt-4">
            Join thousands of VALORANT players already using our platform
          </p>
        </div>

        <div className="flex justify-center md:justify-end items-center w-full mt-8 md:mt-0">
          <figure>
            <Image
              src="https://valostore.zaroc.de/_next/image?url=%2Fphone.jpg&w=640&q=75"
              alt="ValoWatch mobile app interface showing daily shop, night market, and wishlist features"
              width={300}
              height={200}
              className="object-contain rounded-xl w-full max-w-xs sm:max-w-sm lg:max-w-md h-auto"
              priority
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+Rw=="
            />
            <figcaption className="sr-only">
              Screenshot of ValoWatch mobile app showing the clean interface for
              tracking Valorant shop items
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default memo(Hero);
