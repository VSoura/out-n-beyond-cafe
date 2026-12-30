import type { Metadata } from "next";
import "@fontsource/fraunces/300.css";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/300-italic.css";
import "@fontsource/fraunces/400-italic.css";
import "@fontsource/fraunces/500-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Out n Beyond Cafe & Bistro — Santorini-Inspired Café in Salt Lake, Kolkata",
    template: "%s | Out n Beyond Cafe & Bistro",
  },
  description:
    "Visit Out n Beyond Cafe & Bistro at AJ-7, Sector II, Salt Lake, Kolkata (and Dover Lane, Gariahat). Cobalt arches, mosaic espresso bar, Continental & Mediterranean plates, freakshakes, and desserts.",
  keywords: [
    "Out n Beyond",
    "Out n Beyond Cafe & Bistro",
    "Salt Lake cafe Kolkata",
    "Santorini themed cafe Kolkata",
    "AJ Block cafe",
    "Bidhannagar coffee shop",
    "InsideOut cafe",
  ],
  openGraph: {
    title: "Out n Beyond Cafe & Bistro — Salt Lake, Kolkata",
    description:
      "Cobalt arches, whitewashed brick, mosaic tiles, all-day breakfast, Continental mains, freakshakes & desserts in Sector II, Bidhannagar.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-plaster text-navy selection:bg-cobalt selection:text-white min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-cobalt focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
