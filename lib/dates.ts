// Dates are kept as the venue's wall-clock time, so every visitor sees
// "17 January, 3.00 pm" whatever their own time zone, and server and
// browser render identical text.

export type WallClock = { y: number; m: number; d: number; h: number; min: number };

export function parseWall(s: string): WallClock {
  const [date, time = "00:00"] = s.split("T");
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  return { y, m, d, h, min };
}

const asUTC = (w: WallClock) => new Date(Date.UTC(w.y, w.m - 1, w.d, w.h, w.min));
const fmt = (w: WallClock, opts: Intl.DateTimeFormatOptions) =>
  asUTC(w).toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });

export const monthName = (w: WallClock) => fmt(w, { month: "long" });
export const weekday = (w: WallClock) => fmt(w, { weekday: "long" });
export const weekdayShort = (w: WallClock) => fmt(w, { weekday: "short" });

export function ordinal(n: number) {
  const s = n % 100 >= 11 && n % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] || "th";
  return `${n}${s}`;
}

export const longDate = (w: WallClock) => `${ordinal(w.d)} ${monthName(w)} ${w.y}`;
export const time12 = (w: WallClock, sep = ".") => `${w.h % 12 || 12}${sep}${String(w.min).padStart(2, "0")} ${w.h < 12 ? "am" : "pm"}`;
export const pad2 = (n: number) => String(n).padStart(2, "0");

/** The real moment (ms since epoch) of a wall-clock time at a UTC offset like "+05:30". */
export function instant(w: WallClock, utcOffset: string) {
  const sign = utcOffset.startsWith("-") ? -1 : 1;
  const [oh, om] = utcOffset.replace(/[+-]/, "").split(":").map(Number);
  return asUTC(w).getTime() - sign * (oh * 60 + (om || 0)) * 60000;
}

/** "20270117T150000" for calendar links (local time, used with a time zone id). */
export const stamp = (w: WallClock) => `${w.y}${pad2(w.m)}${pad2(w.d)}T${pad2(w.h)}${pad2(w.min)}00`;

export function addHours(w: WallClock, hours: number): WallClock {
  const d = new Date(asUTC(w).getTime() + hours * 3600000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), min: d.getUTCMinutes() };
}

/** Monday-first month grid: leading blanks count and number of days. */
export function monthGrid(y: number, m: number) {
  const first = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return { first, days };
}

export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;
