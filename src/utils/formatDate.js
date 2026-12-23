/** « 3 octobre 2026 », from « 2026-10-03 », the same day in every time zone. */
export function formatDate(isoDay, lang) {
  return new Date(`${isoDay}T00:00:00Z`).toLocaleDateString(lang, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
