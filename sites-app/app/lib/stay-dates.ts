const DAY = 86_400_000;

function calendarDay(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value ? timestamp : null;
}

/** Calendar nights, independent of browser timezone or daylight-saving changes. */
export function stayDates(arrival: string, checkout: string, today: string) {
  const start = calendarDay(arrival);
  const end = calendarDay(checkout);
  const earliest = calendarDay(today)!;
  const validArrival = start !== null && start >= earliest;
  const base = validArrival ? start : earliest;
  const date = (offset: number) => new Date(base + offset * DAY).toISOString().slice(0, 10);
  const nights = start !== null && end !== null ? (end - start) / DAY : null;
  return { min: date(1), max: validArrival ? date(30) : undefined,
    nights: validArrival && nights !== null && nights >= 1 && nights <= 30 ? nights : null };
}
