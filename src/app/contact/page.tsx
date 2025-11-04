"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MessageCircle, Github } from "lucide-react";
import GlobalStyles from "../../components/GlobalStyles";
import FireCursorFixed from "../../components/FireCursorFixed";

const Contact = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-valorant-red hover:text-valorant-red/80 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            <span className="text-valorant-red">CONTACT</span> US
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Get in touch with the ValoWatch team
          </p>
        </div>

        {/* Contact Information */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
            Get In Touch
          </h2>
          <div className="space-y-5 sm:space-y-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <Mail className="w-6 h-6 text-valorant-red mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Email Support</h3>
                <p className="text-gray-400 mb-2 text-sm">
                  For general inquiries and support
                </p>
                <a
                  href="mailto:sohailatwork10@gmail.com"
                  className="text-valorant-red hover:text-valorant-red/80"
                >
                  sohailatwork10@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4">
              <MessageCircle className="w-6 h-6 text-valorant-red mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Discord Community</h3>
                <p className="text-gray-400 mb-2 text-sm">
                  You can also message us on Discord
                </p>
                <a
                  href="https://discord.gg/valowatch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-valorant-red hover:text-valorant-red/80"
                >
                  discord.gg/valowatch
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4">
              <Github className="w-6 h-6 text-valorant-red mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Open Source</h3>
                <p className="text-gray-400 mb-2 text-sm">
                  Contribute to the project or report issues
                </p>
                <a
                  href="https://github.com/valowatch/app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-valorant-red hover:text-valorant-red/80"
                >
                  github.com/valowatch/app
                </a>
              </div>
            </div>
          </div>

          {/* Response Times */}
          <div className="mt-8 p-4 sm:p-5 bg-valorant-red/10 border border-valorant-red/30 rounded-lg">
            <h3 className="font-semibold mb-2 text-valorant-red">
              Response Times
            </h3>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• General inquiries: Within 24 hours</li>
              <li>• Bug reports: Within 72 hours</li>
              <li>• Feature requests: Within 1 week</li>
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 sm:mt-16">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-gray-900/50 border border-valorant-red/30 rounded-lg p-5 sm:p-6">
              <h3 className="font-semibold mb-2 text-valorant-red">
                Is ValoWatch safe to use?
              </h3>
              <p className="text-gray-300 text-sm">
                Yes! Your credentials are encrypted and stored locally on your
                device. We never store your login information on our servers.
              </p>
            </div>

            <div className="bg-gray-900/50 border border-valorant-red/30 rounded-lg p-5 sm:p-6">
              <h3 className="font-semibold mb-2 text-valorant-red">
                Will I get banned for using ValoWatch?
              </h3>
              <p className="text-gray-300 text-sm">
                ValoWatch uses official Riot APIs and follows their terms of
                service. However, use any third-party app at your own
                discretion.
              </p>
            </div>

            <div className="bg-gray-900/50 border border-valorant-red/30 rounded-lg p-5 sm:p-6">
              <h3 className="font-semibold mb-2 text-valorant-red">
                How do I report a bug?
              </h3>
              <p className="text-gray-300 text-sm">
                You can report bugs through our GitHub repository, Discord
                server, or by emailing us directly with detailed information.
              </p>
            </div>

            <div className="bg-gray-900/50 border border-valorant-red/30 rounded-lg p-5 sm:p-6">
              <h3 className="font-semibold mb-2 text-valorant-red">
                Can I request new features?
              </h3>
              <p className="text-gray-300 text-sm">
                Absolutely! We love hearing from our community. Submit feature
                requests through GitHub issues or contact us directly.
              </p>
            </div>
          </div>
        </div>
      </div>

      <GlobalStyles />
      <FireCursorFixed />
    </div>
  );
};

export default Contact;
