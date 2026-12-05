"use client";

import { useEffect, useRef, useState } from "react";
import { wedding as W } from "@/lib/wedding";
import { asset } from "@/lib/dates";

/** Appears only when lib/wedding.ts sets `music`. Plays only when tapped. */
export default function MusicButton() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!W.music) return;
    const a = new Audio(asset(W.music));
    a.loop = true;
    audio.current = a;
    return () => a.pause();
  }, []);

  if (!W.music) return null;

  const toggle = async () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) { try { await a.play(); setOn(true); } catch {} }
    else { a.pause(); setOn(false); }
  };

  return (
    <button className={`music${on ? " on" : ""}`} type="button" onClick={toggle} aria-pressed={on} aria-label={on ? "Pause music" : "Play music"}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </button>
  );
}
