import { wedding as W } from "@/lib/wedding";
import { monthGrid, monthName, parseWall, weekday } from "@/lib/dates";

/** January 2027 with the engagement day filled (the highlighted event) and the wedding day ringed. Days pop in one by one. */
export default function MonthCalendar() {
  const main = W.engagement;
  const other = W.wedding;
  const hi = parseWall(main.date);
  const lo = parseWall(other.date);
  const { first, days } = monthGrid(hi.y, hi.m);
  const loHere = lo.y === hi.y && lo.m === hi.m;

  const cells: React.ReactNode[] = [];
  for (let i = 0; i < first; i++) cells.push(<span key={`b${i}`} />);
  for (let n = 1; n <= days; n++) {
    const kind = n === hi.d ? "hi" : loHere && n === lo.d ? "lo" : "";
    cells.push(
      <span
        key={n}
        className={`cal-d ${kind}`}
        style={{ "--i": n } as React.CSSProperties}
        aria-label={kind ? `${n}, ${kind === "hi" ? main.name : other.name}` : undefined}
      >
        {n}
      </span>
    );
  }

  return (
    <div className="cal" aria-label="Calendar">
      <p className="cal-month">{monthName(hi)} {hi.y}</p>
      <div className="cal-grid">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((h) => <span key={h} className="cal-h">{h}</span>)}
        {cells}
      </div>
      <ul className="cal-key">
        <li><i className="key hi" />{main.name}, {weekday(hi)} {hi.d}</li>
        {loHere && <li><i className="key lo" />{other.name}, {weekday(lo)} {lo.d}</li>}
      </ul>
    </div>
  );
}
