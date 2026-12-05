"use client";

import { useEffect, useState } from "react";

type Petal = { left: number; size: number; dur: number; delay: number; drift: number };

/** Cream petals drifting down over the card. Random, so only made in the browser. */
export default function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = innerWidth < 600 ? 12 : 18;
    setPetals(
      Array.from({ length: n }, () => {
        const dur = 9 + Math.random() * 9;
        return {
          left: Math.random() * 100,
          size: 9 + Math.random() * 9,
          dur,
          delay: 1.2 - Math.random() * dur,
          drift: Math.random() * 80 - 40
        };
      })
    );
  }, []);

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <i
          key={i}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.75}px`,
            animationDuration: `${p.dur.toFixed(1)}s`,
            animationDelay: `${p.delay.toFixed(1)}s`,
            ["--drift" as string]: `${p.drift}px`
          }}
        />
      ))}
    </div>
  );
}
