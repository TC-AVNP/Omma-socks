export function formatPrice(cents) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export const COUNTRIES = [
  { code: "DE", name: "Deutschland" },
  { code: "AT", name: "Österreich" },
  { code: "CH", name: "Schweiz" },
  { code: "BE", name: "Belgien" },
  { code: "CZ", name: "Tschechien" },
  { code: "DK", name: "Dänemark" },
  { code: "FR", name: "Frankreich" },
  { code: "GB", name: "Großbritannien" },
  { code: "IT", name: "Italien" },
  { code: "LU", name: "Luxemburg" },
  { code: "NL", name: "Niederlande" },
  { code: "PL", name: "Polen" },
  { code: "SE", name: "Schweden" },
  { code: "ES", name: "Spanien" },
  { code: "US", name: "USA" },
  { code: "NO", name: "Norwegen" },
  { code: "FI", name: "Finnland" },
  { code: "PT", name: "Portugal" },
  { code: "IE", name: "Irland" },
  { code: "HU", name: "Ungarn" },
  { code: "SK", name: "Slowakei" },
  { code: "SI", name: "Slowenien" },
  { code: "HR", name: "Kroatien" },
  { code: "RO", name: "Rumänien" },
  { code: "BG", name: "Bulgarien" },
  { code: "GR", name: "Griechenland" },
  { code: "EE", name: "Estland" },
  { code: "LV", name: "Lettland" },
  { code: "LT", name: "Litauen" },
];
