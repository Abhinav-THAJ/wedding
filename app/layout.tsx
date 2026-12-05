import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { wedding as W } from "@/lib/wedding";
import { addHours, asset, longDate, parseWall, pad2, time12, weekday, type WallClock } from "@/lib/dates";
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

const E = W.engagement;
const M = W.wedding;
const eng = parseWall(E.date);
const wed = parseWall(M.date);
const couple = `${W.first.full} & ${W.second.full}`;

const title = `${W.first.name} & ${W.second.name} · Engagement Invitation`;
const description =
  `You're invited to the engagement of ${couple} on ${weekday(eng)}, ${longDate(eng)} at ${time12(eng)}, ` +
  `${E.venue}, ${E.place}. Followed by the wedding on ${weekday(wed)}, ${longDate(wed)}, ${M.venue}, ${M.place}.`;
// The share picture (public/og.jpg): 1200×630 JPEG, which WhatsApp, Facebook, Telegram and X all show large.
const shareImage = { url: "og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: `Engagement invitation of ${couple}` };

export const metadata: Metadata = {
  metadataBase: new URL(W.siteUrl),
  title,
  description,
  applicationName: `${W.first.name} & ${W.second.name}`,
  keywords: [W.first.full, W.second.full, "engagement", "wedding", "invitation", E.venue, E.place, M.venue, M.place],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "./",
    siteName: `${W.first.name} & ${W.second.name}`,
    title,
    description,
    locale: "en_IN",
    images: [shareImage]
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  icons: {
    icon: [
      { url: asset("/favicon.ico"), sizes: "16x16 32x32 48x48" },
      { url: asset("/icon-192.png"), type: "image/png", sizes: "192x192" },
      { url: asset("/icon-512.png"), type: "image/png", sizes: "512x512" }
    ],
    apple: [{ url: asset("/apple-touch-icon.png"), sizes: "180x180" }]
  },
  appleWebApp: { title: `${W.first.name} & ${W.second.name}`, statusBarStyle: "default" },
  formatDetection: { telephone: false, address: false, date: false, email: false },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { themeColor: "#1d3a2b", width: "device-width", initialScale: 1 };

// The engagement as a schema.org Event, so search engines can show its date and place
const iso = (w: WallClock) => `${w.y}-${pad2(w.m)}-${pad2(w.d)}T${pad2(w.h)}:${pad2(w.min)}:00${W.utcOffset}`;
const eventLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `Engagement of ${couple}`,
  description,
  startDate: iso(eng),
  endDate: iso(addHours(eng, E.durationHours)),
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: E.venue,
    address: { "@type": "PostalAddress", addressLocality: E.place, addressRegion: "Kerala", addressCountry: "IN" }
  },
  image: [new URL("og.jpg", W.siteUrl).href],
  url: W.siteUrl
};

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
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
