"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GlobalStyles from "../../components/GlobalStyles";
import FireCursorFixed from "../../components/FireCursorFixed";

const TermsConditions = () => {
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
            <span className="text-valorant-red">TERMS</span> & CONDITIONS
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
                1. Acceptance of Terms
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  By downloading, installing, or using ValoWatch ("the App"),
                  you agree to be bound by these Terms and Conditions ("Terms").
                  If you do not agree to these Terms, do not use the App.
                </p>
                <p>
                  These Terms constitute a legally binding agreement between you
                  and ValoWatch regarding your use of the App.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                2. Description of Service
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  ValoWatch is a third-party mobile application that provides:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Access to your Valorant daily shop and night market</li>
                  <li>Wishlist functionality for tracking desired skins</li>
                  <li>Push notifications for wishlist items</li>
                  <li>Bundle and offer tracking</li>
                </ul>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mt-4">
                  <p className="text-yellow-300">
                    <strong>Important:</strong> ValoWatch is an unofficial
                    third-party application and is not affiliated with, endorsed
                    by, or connected to Riot Games, Inc.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                3. User Responsibilities
              </h2>
              <div className="text-gray-300 space-y-4">
                <h3 className="text-lg sm:text-xl font-semibold text-valorant-red">
                  3.1 Account Security
                </h3>
                <p>You are responsible for:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Maintaining the confidentiality of your Riot account
                    credentials
                  </li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized use</li>
                </ul>

                <h3 className="text-lg sm:text-xl font-semibold text-valorant-red">
                  3.2 Acceptable Use
                </h3>
                <p>You agree not to:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Use the App for any illegal or unauthorized purpose</li>
                  <li>Attempt to reverse engineer or modify the App</li>
                  <li>Share your account credentials with others</li>
                  <li>Use automated tools or bots with the App</li>
                  <li>Violate Riot Games' Terms of Service</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                4. Riot Games Terms Compliance
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  By using ValoWatch, you acknowledge that you must also comply
                  with Riot Games' Terms of Service and API Terms of Use. Any
                  violation of Riot's terms may result in:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Suspension or termination of your Riot account</li>
                  <li>Loss of access to ValoWatch features</li>
                  <li>Potential legal action by Riot Games</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                5. Intellectual Property
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  VALORANT and all associated properties are trademarks or
                  registered trademarks of Riot Games, Inc. ValoWatch claims no
                  ownership over any Riot Games intellectual property.
                </p>
                <p>
                  The ValoWatch app, including its design, code, and original
                  content, is protected by copyright and other intellectual
                  property laws.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                6. Disclaimers and Limitations
              </h2>
              <div className="text-gray-300 space-y-4">
                <h3 className="text-lg sm:text-xl font-semibold text-valorant-red">
                  6.1 Service Availability
                </h3>
                <p>
                  We do not guarantee that the App will be available at all
                  times or that it will function without interruption. Service
                  may be affected by:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Riot Games API changes or downtime</li>
                  <li>Maintenance and updates</li>
                  <li>Technical issues beyond our control</li>
                </ul>

                <h3 className="text-lg sm:text-xl font-semibold text-valorant-red">
                  6.2 Data Accuracy
                </h3>
                <p>
                  While we strive for accuracy, we cannot guarantee that all
                  data displayed in the App is current or error-free. Shop
                  rotations, prices, and availability are subject to change by
                  Riot Games.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                7. Privacy and Data Protection
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Your privacy is important to us. Please review our{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-valorant-red hover:text-valorant-red/80 underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  to understand how we collect, use, and protect your
                  information.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                8. Termination
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  We reserve the right to terminate or suspend your access to
                  the App at any time, without prior notice, for conduct that we
                  believe violates these Terms or is harmful to other users, us,
                  or third parties.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                9. Changes to Terms
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  We reserve the right to modify these Terms at any time. We
                  will notify users of significant changes through the App or
                  via email. Continued use of the App after changes constitutes
                  acceptance of the new Terms.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                10. Contact Information
              </h2>
              <div className="text-gray-300 space-y-4">
                <p>For questions about these Terms, please contact us:</p>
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
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-valorant-red/30">
          <p className="text-gray-500 text-sm">
            These terms are effective as of the date listed above and apply to
            all users of ValoWatch.
          </p>
        </div>
      </div>

      <GlobalStyles />
      <FireCursorFixed />
    </div>
  );
};

export default TermsConditions;
