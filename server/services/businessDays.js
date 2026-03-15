const GERMAN_HOLIDAYS_2026 = [
  "2026-01-01", "2026-04-03", "2026-04-06", "2026-05-01",
  "2026-05-14", "2026-05-25", "2026-10-03", "2026-12-25", "2026-12-26",
];

const GERMAN_HOLIDAYS_2027 = [
  "2027-01-01", "2027-03-26", "2027-03-29", "2027-05-01",
  "2027-05-06", "2027-05-17", "2027-10-03", "2027-12-25", "2027-12-26",
];

const HOLIDAYS = new Set([...GERMAN_HOLIDAYS_2026, ...GERMAN_HOLIDAYS_2027]);

function isBusinessDay(date) {
  const day = date.getDay();
  if (day === 0 || day === 6) return false;
  const iso = date.toISOString().split("T")[0];
  return !HOLIDAYS.has(iso);
}

export function addBusinessDays(startDate, days) {
  const result = new Date(startDate);
  let added = 0;
  while (added < days) {
    result.setDate(result.getDate() + 1);
    if (isBusinessDay(result)) {
      added++;
    }
  }
  return result;
}

export function calculateShippingDueBy(transactionDate, hasCustomItems) {
  const start = new Date(transactionDate);
  const businessDays = hasCustomItems ? 10 : 3;
  return addBusinessDays(start, businessDays).toISOString().split("T")[0];
}
