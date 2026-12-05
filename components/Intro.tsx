"use client";

import { useEffect, useRef, useState } from "react";
import { wedding as W } from "@/lib/wedding";
import { asset } from "@/lib/dates";

/*
  The opening: a church front draws itself in gold, its doors swing open, light pours out and
  the full names appear side by side in the doorway. Then the church fades and the names glide apart,
  the bride's up and the groom's down, landing exactly on the names of the card (see Hero),
  which then plays the rest of itself in. A tap, key or wheel skips straight to the card.

  The overlay shows from the first paint (CSS). When it ends, "landed" goes on <html>, which releases
  the card's own animations. Reduced motion skips the opening; no JavaScript: see app/layout.tsx.
*/
const OPEN_AT = 1750;  // ms after navigation: the gold outlines have drawn in
const FLY_AT = 2600;   // ms after the doors start opening
const FLY_FOR = 1500;  // ms the names take to reach the card

/** Built like ScriptName (same paddings), so its box maps exactly onto the card's name. */
function InName({ name }: { name: string }) {
  return (
    <span className="in-name">
      <span className="in-ink">
        {name.split(/\s+/).map((w, i) => <span key={i} className="in-word">{w}</span>)}
      </span>
    </span>
  );
}

export default function Intro() {
  const ov = useRef<HTMLDivElement>(null);
  const names = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("landed");
      setGone(true);
      return;
    }
    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    const timers: number[] = [];
    let done = false;
    const sleep = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));

    // The card's own names, which the intro names fly onto: [first full name, second full name]
    const targets = () => Array.from(document.querySelectorAll<HTMLElement>(".hero .names > .write"));

    // Same font size as the card's names (so the flight is mostly a glide), smaller only if the row would not fit.
    const fit = () => {
      const row = names.current?.querySelector<HTMLElement>(".in-row");
      const t = targets()[0];
      if (!row || !t) return;
      const fs = parseFloat(getComputedStyle(t).fontSize) || 56;
      row.style.fontSize = `${fs}px`;
      const w = row.getBoundingClientRect().width;
      const max = innerWidth * 0.9;
      if (w > max) row.style.fontSize = `${(fs * max) / w}px`;
    };

    const fly = () => {
      const els = Array.from(names.current?.querySelectorAll<HTMLElement>(".in-name") ?? []);
      const ts = targets();
      els.forEach((el, i) => {
        const t = ts[i];
        if (!t) return;
        const a = el.getBoundingClientRect();
        const b = t.getBoundingClientRect();
        const s = b.height / a.height;
        el.animate(
          [{ transform: "translate(0, 0) scale(1)" }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${s})` }],
          { duration: FLY_FOR, easing: "cubic-bezier(.65, 0, .25, 1)", fill: "forwards" }
        );
      });
      ov.current?.classList.add("out");
      names.current?.classList.add("fly");
      document.documentElement.classList.add("opening"); // the card starts filling in around the gliding names
    };

    const land = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      off();
      root.classList.add("landed");
      setGone(true);
    };

    const skip = () => land();
    const evs = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    const off = () => evs.forEach((e) => window.removeEventListener(e, skip));
    evs.forEach((e) => window.addEventListener(e, skip, { passive: true }));

    (async () => {
      await Promise.race([document.fonts?.ready, sleep(2500)]);
      if (done) return;
      fit();
      await sleep(Math.max(120, OPEN_AT - performance.now()));
      if (done) return;
      ov.current?.classList.add("open");
      names.current?.classList.add("open");
      await sleep(FLY_AT);
      if (done) return;
      fly();
      await sleep(FLY_FOR + 60);
      land();
    })();

    return () => {
      timers.forEach(clearTimeout);
      off();
    };
  }, []);

  if (gone) return null;

  return (
    <>
      <div className="intro-ov" ref={ov} aria-hidden="true">
        <img className="ov-fl ov-tl" src={asset("/assets/floral-tl.webp")} alt="" width={362} height={348} />
        <img className="ov-fl ov-tr" src={asset("/assets/floral-tr.webp")} alt="" width={276} height={335} />
        <img className="ov-fl ov-bl" src={asset("/assets/floral-bl.webp")} alt="" width={480} height={424} />
        <img className="ov-fl ov-br" src={asset("/assets/floral-bl.webp")} alt="" width={480} height={424} />

        <div className="church">
          <div className="ch-zoom">
            <svg className="ch-svg" viewBox="0 0 400 700">
              <defs>
                <linearGradient id="chStone" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fdfaf4" />
                  <stop offset="1" stopColor="#f3ebdc" />
                </linearGradient>
              </defs>
              <g className="ch-fill">
                <path d="M172 230V110a28 28 0 0 1 56 0v120z" fill="url(#chStone)" />
                <rect x="40" y="296" width="320" height="344" fill="url(#chStone)" />
                <path d="M24 300L200 180L376 300z" fill="url(#chStone)" />
                <path d="M28 640h344v14H28zM16 654h368v14H16zM4 668h392v14H4z" fill="#efe5d2" />
              </g>
              <g className="ch-ln" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                <path pathLength={1} d="M200 28v54M185 46h30" strokeWidth="2.2" />
                <path pathLength={1} d="M172 199V110a28 28 0 0 1 56 0v89" />
                <path pathLength={1} d="M192 156v-16a8 8 0 0 1 16 0v16z" />
                <path pathLength={1} d="M24 300L200 180L376 300z" />
                <path pathLength={1} d="M54 292L200 193L346 292" />
                <circle pathLength={1} cx="200" cy="252" r="26" />
                <circle pathLength={1} cx="200" cy="252" r="8" />
                <path pathLength={1} d="M200 244v-18M200 260v18M192 252h-18M208 252h18M194.3 246.3l-12.7-12.7M205.7 257.7l12.7 12.7M205.7 246.3l12.7-12.7M194.3 257.7l-12.7 12.7" />
                <path pathLength={1} d="M30 300h340M40 312h320" />
                <path pathLength={1} d="M40 312V640M360 312V640" />
                <path pathLength={1} d="M52 320h24M54 326h20M57 326v314M71 326v314" />
                <path pathLength={1} d="M324 320h24M326 326h20M329 326v314M343 326v314" />
                <path pathLength={1} d="M86 520V430a10 10 0 0 1 20 0v90zM96 420v100" />
                <path pathLength={1} d="M294 520V430a10 10 0 0 1 20 0v90zM304 420v100" />
                <path pathLength={1} d="M112 640V400a88 88 0 0 1 176 0v240" />
                <path pathLength={1} d="M122 640V400a78 78 0 0 1 156 0v240" />
                <path pathLength={1} d="M193 314l7-10 7 10" />
                <path pathLength={1} d="M28 640h344v14H28zM16 654h368v14H16zM4 668h392v14H4z" />
              </g>
            </svg>
            <div className="ch-inside"><span className="ch-rays" /></div>
            <div className="ch-door l"><i /></div>
            <div className="ch-door r"><i /></div>
          </div>
        </div>
        <div className="ov-glow" />
      </div>

      <div className="intro-names" ref={names} aria-hidden="true">
        <div className="in-row">
          <InName name={W.first.full} />
          <span className="in-amp"><span className="in-ink">&amp;</span></span>
          <InName name={W.second.full} />
        </div>
      </div>
    </>
  );
}
