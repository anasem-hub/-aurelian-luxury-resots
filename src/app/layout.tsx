import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import LenisScroll from "@/lib/LenisScroll";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurelian — A Private Island Resort",
  description:
    "Escape to Aurelian, an exclusive private island resort where pristine nature meets unparalleled luxury. Overwater villas, world-class dining, and bespoke experiences await.",
  keywords: [
    "luxury resort",
    "private island",
    "overwater villa",
    "exclusive getaway",
    "five star resort",
  ],
  openGraph: {
    title: "Aurelian — A Private Island Resort",
    description:
      "Where pristine nature meets unparalleled luxury.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <Preloader />
        <LenisScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LenisScroll>
      </body>
    </html>
  );
}
