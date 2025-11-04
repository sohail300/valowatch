"use client";

import React, { memo } from "react";
import Link from "next/link";
import { Github } from "lucide-react";
import Image from "next/image";

const Footer: React.FC = () => {
  return (
    <footer className="relative py-6 sm:py-8 lg:py-8 px-4 sm:px-6 lg:px-8 valorant-texture-overlay z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-wider flex items-center gap-2 sm:gap-3">
            <Image
              src="/logo.png"
              alt="ValoWatch Logo"
              width={32}
              height={32}
              className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8"
              loading="lazy"
            />
            <span className="text-valorant-red">VALO</span>
            <span className="text-white">WATCH</span>
          </div>

          <div className="flex gap-4 sm:gap-6">
            <a
              href="https://github.com/sohail300"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-valorant-red transition-colors"
              aria-label="View source code on GitHub"
            >
              <Github className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
            </a>
            <a
              href="https://x.com/sohail_twts"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-valorant-red transition-colors"
              aria-label="Follow us on X"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://discord.gg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-valorant-red transition-colors"
              aria-label="Join our Discord"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9554 2.4189-2.1568 2.4189Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-valorant-red/30">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4 sm:mb-6">
            <Link
              href="/privacy-policy"
              className="text-gray-400 hover:text-valorant-red transition-colors text-xs sm:text-sm lg:text-base"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-conditions"
              className="text-gray-400 hover:text-valorant-red transition-colors text-xs sm:text-sm lg:text-base"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/contact"
              className="text-gray-400 hover:text-valorant-red transition-colors text-xs sm:text-sm lg:text-base"
            >
              Contact Us
            </Link>
          </div>

          <div className="text-center text-xs sm:text-sm lg:text-base text-gray-500 space-y-2">
            <p>
              ValoWatch is an unofficial third-party app and is not affiliated
              with, endorsed by, or connected to Riot Games, Inc.
            </p>
            <p className="mt-2">
              VALORANT and all associated properties are trademarks or
              registered trademarks of Riot Games, Inc.
            </p>
            <p className="mt-4">
              © {new Date().getFullYear()} ValoWatch. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
