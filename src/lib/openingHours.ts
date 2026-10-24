import { Dictionary } from "@/i18n/dictionaries";
import { OpeningHour } from "@/types";

export type OpeningHoursLine = { label: string; value: string };
type HoursLabels = Dictionary["hours"];

function formatRange(h: OpeningHour, labels: HoursLabels) {
  return h.closed ? labels.closed : `${h.open ?? ""} – ${h.close ?? ""}`;
}

/** Collapses to a single "every day" line when all seven days share the same hours. */
export function formatOpeningHours(hours: OpeningHour[] | undefined, labels: HoursLabels): OpeningHoursLine[] {
  if (!hours || hours.length === 0) return [];

  const first = formatRange(hours[0], labels);
  const uniform = hours.length === 7 && hours.every((h) => formatRange(h, labels) === first);
  if (uniform) return [{ label: labels.everyDay, value: first }];

  return hours.map((h) => ({ label: labels.days[h.day] ?? h.day, value: formatRange(h, labels) }));
}

/** Merges consecutive days with identical hours into ranges ("Mon – Fri"). Fits the info strip where seven rows won't. */
export function groupOpeningHours(hours: OpeningHour[] | undefined, labels: HoursLabels): OpeningHoursLine[] {
  if (!hours || hours.length === 0) return [];

  const first = formatRange(hours[0], labels);
  if (hours.length === 7 && hours.every((h) => formatRange(h, labels) === first)) return [{ label: labels.everyDay, value: first }];

  const groups: { from: OpeningHour["day"]; to: OpeningHour["day"]; value: string }[] = [];
  for (const h of hours) {
    const value = formatRange(h, labels);
    const last = groups[groups.length - 1];
    if (last && last.value === value) last.to = h.day;
    else groups.push({ from: h.day, to: h.day, value });
  }

  return groups.map((g) => ({
    label: g.from === g.to ? labels.daysShort[g.from] : `${labels.daysShort[g.from]} – ${labels.daysShort[g.to]}`,
    value: g.value,
  }));
}
