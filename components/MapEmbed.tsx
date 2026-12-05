"use client";

import { useEffect, useRef, useState } from "react";

/** Google map that only loads when it comes near the screen. */
export default function MapEmbed({ query, title }: { query: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setShow(true); return; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setShow(true); io.disconnect(); } }, { rootMargin: "500px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="map" ref={ref}>
      {show && (
        <iframe
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`}
        />
      )}
    </div>
  );
}
