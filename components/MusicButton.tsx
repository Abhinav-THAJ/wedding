"use client";

import { useEffect, useRef, useState } from "react";
import { wedding as W } from "@/lib/wedding";
import { asset } from "@/lib/dates";

const VOLUME = 0.7;
// Browsers only let sound start after one of these (a tap, click or key press)
const GESTURES = ["pointerdown", "pointerup", "touchend", "keydown", "click"] as const;

/**
 * Background music from lib/wedding.ts `music`, looping while the page is open.
 * It tries to start straight away; where the browser blocks that (most phones), it starts on the
 * guest's first tap anywhere, with a small "Tap for music" hint until then. The button pauses and
 * resumes it, and the music rests while the page is in the background.
 */
export default function MusicButton() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const userPaused = useRef(false);
  const [on, setOn] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    if (!W.music) return;
    const a = new Audio(asset(W.music));
    a.loop = true;
    a.preload = "auto";
    audio.current = a;

    let fade = 0;
    const fadeIn = () => {
      clearInterval(fade);
      a.volume = 0;
      fade = window.setInterval(() => {
        a.volume = Math.min(VOLUME, a.volume + VOLUME / 20);
        if (a.volume >= VOLUME) clearInterval(fade);
      }, 100);
    };

    const onPlay = () => { setOn(true); setBlocked(false); };
    const onPause = () => setOn(false);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);

    const start = (e?: Event) => {
      // the music button handles its own taps
      if (e && (e.target as Element | null)?.closest?.(".music")) return;
      if (userPaused.current || !a.paused) return;
      a.play().then(() => { fadeIn(); off(); }).catch(() => setBlocked(true));
    };
    const off = () => GESTURES.forEach((g) => window.removeEventListener(g, start, true));
    GESTURES.forEach((g) => window.addEventListener(g, start, { capture: true, passive: true }));
    start();

    let restAfterHidden = false;
    const onVisibility = () => {
      if (document.hidden) {
        if (!a.paused) { restAfterHidden = true; a.pause(); }
      } else if (restAfterHidden && !userPaused.current) {
        restAfterHidden = false;
        a.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      off();
      clearInterval(fade);
      document.removeEventListener("visibilitychange", onVisibility);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.pause();
    };
  }, []);

  if (!W.music) return null;

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      userPaused.current = false;
      a.volume = VOLUME;
      a.play().catch(() => {});
    } else {
      userPaused.current = true;
      a.pause();
    }
  };

  return (
    <>
      {blocked && !on && (
        <button className="music-hint" type="button" onClick={toggle}>Tap for music</button>
      )}
      <button className={`music${on ? " on" : ""}`} type="button" onClick={toggle} aria-pressed={on} aria-label={on ? "Pause music" : "Play music"}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
          {!on && <path d="M4 4l16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
        </svg>
      </button>
    </>
  );
}
