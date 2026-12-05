"use client";

import { useEffect, useState } from "react";
import { wedding as W } from "@/lib/wedding";
import { instant, longDate, parseWall } from "@/lib/dates";

/** "Engagement is on…" until the day, then "Engagement was on…", as on the printed card. */
export default function EngagementLine() {
  const eng = parseWall(W.engagement.date);
  const [past, setPast] = useState(false);
  useEffect(() => { setPast(Date.now() > instant(parseWall(W.engagement.date), W.utcOffset)); }, []);

  return (
    <p className="eng-line a-up" style={{ "--d": "5.3s" } as React.CSSProperties}>
      <span>Engagement {past ? "was" : "is"} on {longDate(eng)}</span>
      <em>{W.engagement.venue}, {W.engagement.place}</em>
    </p>
  );
}
