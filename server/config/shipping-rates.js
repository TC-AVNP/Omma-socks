export const SHIPPING_ZONES = {
  DE: {
    name: "Deutschland",
    countries: ["DE"],
    fee_cents: 499,
    delivery_days: "2-4 Werktage",
  },
  EU: {
    name: "EU",
    countries: [
      "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR",
      "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL",
      "PT", "RO", "SK", "SI", "ES", "SE", "CH", "NO", "LI",
    ],
    fee_cents: 999,
    delivery_days: "5-10 Werktage",
  },
  INT: {
    name: "International",
    countries: null,
    fee_cents: 1499,
    delivery_days: "10-21 Werktage",
  },
};

export const DELIVERABLE_COUNTRIES = [
  "DE", "AT", "CH", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR",
  "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO",
  "SK", "SI", "ES", "SE", "NO", "LI", "GB", "US", "CA", "AU", "JP", "KR",
  "NZ", "SG", "HK", "TW", "IL", "TR", "BA", "RS", "ME", "MK", "AL", "XK",
  "MD", "UA", "BY", "RU", "IS", "FO", "AD", "MC", "SM", "VA",
];

export const POSTAL_CODE_PATTERNS = {
  DE: /^\d{5}$/,
  AT: /^\d{4}$/,
  CH: /^\d{4}$/,
  FR: /^\d{5}$/,
  IT: /^\d{5}$/,
  NL: /^\d{4}\s?[A-Z]{2}$/i,
  BE: /^\d{4}$/,
  PL: /^\d{2}-\d{3}$/,
  CZ: /^\d{3}\s?\d{2}$/,
  ES: /^\d{5}$/,
  PT: /^\d{4}-\d{3}$/,
  SE: /^\d{3}\s?\d{2}$/,
  DK: /^\d{4}$/,
  NO: /^\d{4}$/,
  GB: /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i,
  US: /^\d{5}(-\d{4})?$/,
};

export function getShippingZone(countryCode) {
  for (const [zone, config] of Object.entries(SHIPPING_ZONES)) {
    if (config.countries && config.countries.includes(countryCode)) {
      return { zone, ...config };
    }
  }
  return { zone: "INT", ...SHIPPING_ZONES.INT };
}

export function validatePostalCode(countryCode, postalCode) {
  const pattern = POSTAL_CODE_PATTERNS[countryCode];
  if (!pattern) return true;
  return pattern.test(postalCode.trim());
}
