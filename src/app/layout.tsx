import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const SITE_URL = "https://furqan1pk.github.io";
const SITE_DESCRIPTION =
  "I make GenAI systems cheap and reliable in production. ML Scientist II at Wayfair, with a research background in neural decoding and brain-machine interfaces.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Furqan Arshad — ML Scientist",
    template: "%s · Furqan Arshad",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Furqan Arshad" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Furqan Arshad",
    title: "Furqan Arshad — ML Scientist",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Furqan Arshad — ML Scientist",
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
  alternates: {
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "Furqan Arshad — Writing" },
      ],
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0e1a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
      style={{ fontFamily: "var(--font-inter), -apple-system, sans-serif" }}
    >
      <body>{children}</body>
      {/* Plausible — no cookies, GDPR-safe. Set up domain at plausible.io. */}
      <Script
        defer
        data-domain="furqan1pk.github.io"
        src="https://plausible.io/js/script.js"
        strategy="afterInteractive"
      />
    </html>
  );
}
