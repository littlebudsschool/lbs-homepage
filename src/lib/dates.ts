const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', timeZone: 'UTC' });
const monthYear = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** "12 December 2024", "4 & 5 January 2025" or "30 January – 2 February 2025". */
export function formatEventDates(start: Date, end?: Date): string {
  if (!end || isoDay(start) === isoDay(end)) return full.format(start);
  const sameMonth = start.getUTCFullYear() === end.getUTCFullYear() && start.getUTCMonth() === end.getUTCMonth();
  if (!sameMonth) return `${full.format(start)} – ${full.format(end)}`;
  const consecutive = end.getTime() - start.getTime() === 86_400_000;
  return `${day.format(start)}${consecutive ? ' & ' : ' – '}${day.format(end)} ${monthYear.format(start)}`;
}

/** Calendar day of a date-only value, as YYYY-MM-DD. */
export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Today's calendar day in the given time zone, as YYYY-MM-DD. */
export function todayIn(timeZone: string, now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

const shortMonthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' });

/** The two parts of the date badge on an event: "12" and "Dec". */
export function dateBadge(date: Date): { day: string; month: string } {
  return { day: day.format(date), month: shortMonthFormat.format(date) };
}
