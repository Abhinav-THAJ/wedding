import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { wedding as W } from "@/lib/wedding";
import { longDate, parseWall } from "@/lib/dates";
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
  title: `${W.first.name} & ${W.second.name} · Wedding invitation`,
  description: `Wedding of ${W.first.full} with ${W.second.full}. Engagement on ${longDate(parseWall(W.engagement.date))} at ${W.engagement.venue}, ${W.engagement.place}; wedding on ${longDate(parseWall(W.wedding.date))} at ${W.wedding.venue}, ${W.wedding.place}.`
};

export const viewport: Viewport = { themeColor: "#1d3a2b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${caps.variable} ${serif.variable}`}>
      <head>
        {/* Without JavaScript nothing triggers the church opening or the scroll reveals, so show the card straight away */}
        <noscript>
          <style>{`.rv, .rv *, .rv *::before, .rv *::after { animation: none !important; }
.intro-ov, .intro-names { display: none !important; }
.hero, .hero *, .hero *::before, .hero *::after { animation-play-state: running !important; }
.petals, .hero .names .write { visibility: visible !important; }`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
