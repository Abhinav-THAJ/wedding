"use client";

import { useEffect, useState } from "react";
import { wedding as W } from "@/lib/wedding";
import { instant, longDate, pad2, parseWall } from "@/lib/dates";

type Parts = { days: string; hours: string; mins: string; secs: string } | null;

function partsUntil(target: number): Parts {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return { days: String(Math.floor(s / 86400)), hours: pad2(Math.floor(s / 3600) % 24), mins: pad2(Math.floor(s / 60) % 60), secs: pad2(s % 60) };
}

/** Live countdown to the engagement. Each number slides in fresh when it changes (keyed by value). */
export default function Countdown() {
  const eng = parseWall(W.engagement.date);
  const target = instant(eng, W.utcOffset);
  const [parts, setParts] = useState<Parts | "loading">("loading");

  useEffect(() => {
    setParts(partsUntil(target));
    const id = setInterval(() => {
      const p = partsUntil(target);
      setParts(p);
      if (!p) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (parts === null) {
    const sameDay = Date.now() - target < 12 * 3600000;
    return <p className="timer-done">{sameDay ? "Today is the day!" : `Engaged on ${longDate(eng)}. Thank you for your blessings.`}</p>;
  }

  const p = parts === "loading" ? { days: "–", hours: "–", mins: "–", secs: "–" } : parts;
  const units: [string, string][] = [[p.days, "Days"], [p.hours, "Hours"], [p.mins, "Minutes"], [p.secs, "Seconds"]];

  return (
    <div className="timer" role="timer" aria-label={`${p.days} days, ${p.hours} hours, ${p.mins} minutes to go`}>
      {units.map(([v, label], i) => (
        <div key={label} className="unit" style={{ "--i": i } as React.CSSProperties}>
          <span className="num-wrap"><b key={v} className="num">{v}</b></span>
          <span className="lbl">{label}</span>
        </div>
      ))}
    </div>
  );
}
