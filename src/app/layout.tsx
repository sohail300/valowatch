import type { Metadata, Viewport } from "next";
import { Play } from "next/font/google";
import "./globals.css";

const play = Play({
  variable: "--font-play",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "ValoWatch - Track Your Valorant Shop & Night Market",
    template: "%s | ValoWatch",
  },
  description:
    "Never miss your favorite Valorant skins! Track daily shop, night market, bundles & get instant alerts. Secure, fast & free mobile app for VALORANT players.",
  keywords: [
    "Valorant",
    "VALORANT shop",
    "night market",
    "skin tracker",
    "Valorant alerts",
    "Valorant app",
    "Riot Games",
    "skin notifications",
    "Valorant bundles",
    "daily shop tracker",
  ],
  authors: [{ name: "ValoWatch Team" }],
  creator: "ValoWatch",
  publisher: "ValoWatch",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://valowatch.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ValoWatch - Track Your Valorant Shop & Night Market",
    description:
      "Never miss your favorite Valorant skins! Track daily shop, night market, bundles & get instant alerts.",
    url: "https://valowatch.app",
    siteName: "ValoWatch",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ValoWatch - Valorant Shop Tracker",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ValoWatch - Track Your Valorant Shop & Night Market",
    description:
      "Never miss your favorite Valorant skins! Track daily shop, night market, bundles & get instant alerts.",
    images: ["/og-image.png"],
    creator: "@valowatch",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://valostore.zaroc.de" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ValoWatch" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className={`${play.variable} antialiased`}>
        <noscript>
          <div style={{ padding: "20px", textAlign: "center" }}>
            This application requires JavaScript to function properly. Please
            enable JavaScript in your browser.
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
