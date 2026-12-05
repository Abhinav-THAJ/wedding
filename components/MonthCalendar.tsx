import { wedding as W } from "@/lib/wedding";
import { monthGrid, monthName, parseWall, weekday } from "@/lib/dates";

/** January 2027 with the marriage day filled and the engagement day ringed. Days pop in one by one. */
export default function MonthCalendar() {
  const wed = parseWall(W.marriage.date);
  const eng = parseWall(W.engagement.date);
  const { first, days } = monthGrid(wed.y, wed.m);
  const engHere = eng.y === wed.y && eng.m === wed.m;

  const cells: React.ReactNode[] = [];
  for (let i = 0; i < first; i++) cells.push(<span key={`b${i}`} />);
  for (let d = 1; d <= days; d++) {
    const kind = d === wed.d ? "wed" : engHere && d === eng.d ? "eng" : "";
    cells.push(
      <span
        key={d}
        className={`cal-d ${kind}`}
        style={{ "--i": d } as React.CSSProperties}
        aria-label={kind ? `${d}, ${kind === "wed" ? W.marriage.name : W.engagement.name}` : undefined}
      >
        {d}
      </span>
    );
  }

  return (
    <div className="cal" aria-label="Calendar">
      <p className="cal-month">{monthName(wed)} {wed.y}</p>
      <div className="cal-grid">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((h) => <span key={h} className="cal-h">{h}</span>)}
        {cells}
      </div>
      <ul className="cal-key">
        <li><i className="key wed" />{W.marriage.name}, {weekday(wed)} {wed.d}</li>
        {engHere && <li><i className="key eng" />{W.engagement.name}, {weekday(eng)} {eng.d}</li>}
      </ul>
    </div>
  );
}
