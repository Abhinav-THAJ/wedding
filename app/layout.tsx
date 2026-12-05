import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { wedding as W } from "@/lib/wedding";
import "./globals.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });
const caps = Cinzel({ weight: ["500", "600"], subsets: ["latin"], variable: "--font-caps", display: "swap" });
const serif = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata: Metadata = {
  title: `${W.first} & ${W.second} · Wedding invitation`,
  description: `Marriage of ${W.firstFull} with ${W.secondFull}, ${W.marriage.venue}, ${W.marriage.place}.`
};

export const viewport: Viewport = { themeColor: "#1d3a2b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${caps.variable} ${serif.variable}`}>
      <head>
        {/* Without JavaScript nothing triggers the scroll reveals, so show everything straight away */}
        <noscript>
          <style>{`.rv, .rv *, .rv *::before, .rv *::after { animation: none !important; }`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
