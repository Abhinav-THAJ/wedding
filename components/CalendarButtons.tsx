"use client";

import { wedding as W } from "@/lib/wedding";
import { addHours, parseWall, stamp } from "@/lib/dates";
import { Icon } from "./Ornaments";

export default function CalendarButtons() {
  const M = W.marriage;
  const start = parseWall(M.date);
  const end = addHours(start, M.durationHours || 3);
  const title = `Marriage of ${W.firstFull} & ${W.secondFull}`;
  const where = [M.venue, M.place].filter(Boolean).join(", ");
  const google =
    "https://calendar.google.com/calendar/render?" +
    new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${stamp(start)}/${stamp(end)}`, location: where, ctz: W.timezone }).toString();

  const saveIcs = () => {
    const now = new Date();
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding-invitation//EN", "BEGIN:VEVENT",
      `UID:${stamp(start)}-marriage@invitation`,
      `DTSTAMP:${now.toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART;TZID=${W.timezone}:${stamp(start)}`, `DTEND;TZID=${W.timezone}:${stamp(end)}`,
      `SUMMARY:${title}`, `LOCATION:${where.replace(/,/g, "\\,")}`,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "vibina-jose-wedding.ics" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  return (
    <>
      <div className="actions">
        <a className="btn" href={M.maps} target="_blank" rel="noopener"><Icon id="pin" />Directions</a>
        <a className="btn" href={google} target="_blank" rel="noopener"><Icon id="cal" />Add to Calendar</a>
      </div>
      <button className="text-btn" type="button" onClick={saveIcs}>iPhone or Outlook? Save the calendar file</button>
    </>
  );
}
