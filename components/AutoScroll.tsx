"use client";

import { useEffect } from "react";

const SPEED = 32;          // pixels per second: a slow, readable glide
const START_AFTER = 6500;  // ms: without the church intro, let the card play in first
const AFTER_INTRO = 2600;  // ms after the names land on the card: let its details arrive first
const RESUME_AFTER = 2300; // ms after the page has come to rest
const DRIFT = 3;           // px: the page moved more than this on its own, so the guest is scrolling

/**
 * Slowly scrolls the page by itself, and always gives way to the guest. Any touch, click, wheel
 * or key press stops it at once, and so does any scrolling it didn't do itself. A fast swipe keeps
 * its full glide: the 2.3 seconds only start once the page has stopped moving, then it carries on
 * from there. It also waits while the guest is typing (RSVP) or using the map, and stops at the bottom.
 */
export default function AutoScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    history.scrollRestoration = "manual";

    let held = false;   // a finger or mouse button is down, or a field/map has focus
    const root = document.documentElement;
    let waitingIntro = !root.classList.contains("landed");
    let waitUntil = waitingIntro ? Infinity : performance.now() + START_AFTER;
    let pos = window.scrollY;  // where auto-scroll last put the page
    let seen = window.scrollY; // where the page was on the previous frame
    let last = 0;
    let raf = 0;

    const hold = () => { held = true; };
    const release = () => { held = false; waitUntil = performance.now() + RESUME_AFTER; };
    const nudge = () => { waitUntil = performance.now() + RESUME_AFTER; }; // wheel / keys: pause, then resume
    const onFocusIn = (e: FocusEvent) => { if ((e.target as Element).matches?.("input, textarea, select")) hold(); };
    const onFocusOut = (e: FocusEvent) => { if ((e.target as Element).matches?.("input, textarea, select")) release(); };
    // Tapping into the map iframe moves focus out of this page.
    const onBlur = () => hold();
    const onFocus = () => release();

    const tick = (now: number) => {
      const dt = Math.min(now - (last || now), 50) / 1000;
      last = now;
      if (waitingIntro && root.classList.contains("landed")) {
        waitingIntro = false;
        waitUntil = now + AFTER_INTRO;
      }
      const y = window.scrollY;
      const resting = now >= waitUntil && !held;
      if (resting && Math.abs(y - pos) > DRIFT) {
        // The page moved without us (a swipe, fling, scrollbar drag or link jump): step aside
        waitUntil = now + RESUME_AFTER;
      } else if (!resting && Math.abs(y - seen) > 0.5) {
        // Still gliding from the guest's swipe: start the 2.3 s only once it has stopped
        waitUntil = Math.max(waitUntil, now + RESUME_AFTER);
      }
      seen = y;

      if (held || now < waitUntil) {
        pos = y; // pick up from wherever the guest leaves it
      } else {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (pos < max - 1) {
          pos = Math.min(max, pos + SPEED * dt);
          window.scrollTo({ top: pos, behavior: "instant" });
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const opts = { passive: true } as const;
    const listeners: [EventTarget, string, EventListener][] = [
      [window, "touchstart", hold],
      [window, "touchmove", hold],
      [window, "touchend", release],
      [window, "touchcancel", release],
      [window, "mousedown", hold],
      [window, "mouseup", release],
      [window, "wheel", nudge],
      [window, "keydown", nudge],
      [window, "blur", onBlur],
      [window, "focus", onFocus],
      [document, "focusin", onFocusIn as EventListener],
      [document, "focusout", onFocusOut as EventListener]
    ];
    listeners.forEach(([t, ev, fn]) => t.addEventListener(ev, fn, opts));
    return () => {
      cancelAnimationFrame(raf);
      listeners.forEach(([t, ev, fn]) => t.removeEventListener(ev, fn));
    };
  }, []);

  return null;
}
