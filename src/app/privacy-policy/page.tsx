"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GlobalStyles from "../../components/GlobalStyles";
import FireCursorFixed from "../../components/FireCursorFixed";

const PrivacyPolicy = () => {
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
            <span className="text-valorant-red">PRIVACY</span> POLICY
          </h1>
          <p className="text-gray-400">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="space-y-6 sm:space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                1. Information We Collect
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  ValoWatch is committed to protecting your privacy. This policy
                  explains how we collect, use, and protect your information
                  when you use our mobile application.
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-valorant-red">
                  1.1 Riot Account Information
                </h3>
                <p>
                  To provide our core functionality, we require access to your
                  Riot Games account credentials. This information is used
                  solely to fetch your Valorant shop data and is encrypted and
                  stored locally on your device.
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-valorant-red">
                  1.2 Usage Data
                </h3>
                <p>
                  We may collect anonymous usage statistics to improve our app
                  performance and user experience. This includes app crashes,
                  feature usage, and device information.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                2. How We Use Your Information
              </h2>
              <div className="text-gray-300 space-y-4">
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    To authenticate with Riot Games API and fetch your shop data
                  </li>
                  <li>To send you notifications about your wishlist items</li>
                  <li>
                    To provide customer support and respond to your inquiries
                  </li>
                  <li>To improve our app functionality and user experience</li>
                  <li>To ensure the security and integrity of our services</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                3. Data Security
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  We implement industry-standard security measures to protect
                  your personal information:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    All credentials are encrypted using AES-256 encryption
                  </li>
                  <li>
                    Data is stored locally on your device, not on our servers
                  </li>
                  <li>
                    We use secure HTTPS connections for all API communications
                  </li>
                  <li>Regular security audits and updates to our codebase</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                4. Third-Party Services
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  ValoWatch integrates with the following third-party services:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>Riot Games API:</strong> To fetch your Valorant shop
                    and account data
                  </li>
                  <li>
                    <strong>Push Notification Services:</strong> To send you
                    wishlist alerts (iOS/Android)
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                5. Your Rights
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Access the personal information we have about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of notifications at any time</li>
                  <li>Export your data in a portable format</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                6. Contact Us
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  If you have any questions about this Privacy Policy or our
                  data practices, please contact us:
                </p>
                <div className="bg-valorant-red/10 border border-valorant-red/30 rounded-lg p-4">
                  <p>
                    <strong>Email:</strong> sohailatwork10@gmail.com
                  </p>
                  <p>
                    <strong>Response Time:</strong> Within 24 hours
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                7. Changes to This Policy
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  We may update this Privacy Policy from time to time. We will
                  notify you of any changes by posting the new Privacy Policy on
                  this page and updating the "Last updated" date.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-valorant-red/30">
          <p className="text-gray-500 text-sm">
            This privacy policy is effective as of the date listed above and
            applies to all users of ValoWatch.
          </p>
        </div>
      </div>

      <GlobalStyles />
      <FireCursorFixed />
    </div>
  );
};

export default PrivacyPolicy;
