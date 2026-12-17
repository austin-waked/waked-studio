import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://wakedstudio.com"
  ),
  title: {
    default: "WAKED® — Creative, E-Commerce, VFX & AI Studio",
    template: "%s | WAKED® Studio",
  },
  description:
    "WAKED® is a full-stack creative and AI studio engineering unmistakable brand identities, high-converting e-commerce stores, custom AI automation systems, and commercial film/VFX for ambitious companies worldwide.",
  keywords: [
    "WAKED Studio",
    "AI Solutions Agency",
    "E-Commerce Development",
    "Brand Identity Studio",
    "UI/UX Design",
    "Commercial Video VFX",
    "Istanbul Creative Agency",
    "GCC Digital Agency",
  ],
  openGraph: {
    title: "WAKED® — Creative, E-Commerce, VFX & AI Studio",
    description:
      "We engineer brands, flagship online stores, commercial VFX, and custom AI systems that generate real revenue.",
    type: "website",
    siteName: "WAKED® Studio",
    images: [
      {
        url: "/images/hero_volcanic_bg.jpg",
        width: 1600,
        height: 900,
        alt: "WAKED® Creative & AI Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WAKED® — Creative, E-Commerce, VFX & AI Studio",
    description:
      "Full-stack creative, e-commerce, commercial VFX, and AI studio serving GCC, Europe & global brands.",
    images: ["/images/hero_volcanic_bg.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${geistSans.variable} ${geistMono.variable} ${ibmPlexArabic.variable}`}
      suppressHydrationWarning
    >
      <body>
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
