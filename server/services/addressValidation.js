import {
  DELIVERABLE_COUNTRIES,
  validatePostalCode,
} from "../config/shipping-rates.js";

const GERMAN_POSTAL_RANGES = [
  [1001, 99998],
];

export function validateAddress({ street, city, postalCode, country }) {
  const errors = [];

  if (!country || country.trim().length < 2) {
    errors.push("errors.selectCountry");
  } else if (!DELIVERABLE_COUNTRIES.includes(country.toUpperCase())) {
    errors.push("errors.notDeliverable");
  }

  if (!street || street.trim().length < 5) {
    errors.push("errors.streetRequired");
  } else if (!/\d/.test(street)) {
    errors.push("errors.houseNumberRequired");
  }

  if (!city || city.trim().length < 2) {
    errors.push("errors.cityRequired");
  }

  if (!postalCode || postalCode.trim().length < 3) {
    errors.push("errors.postalCodeRequired");
  } else if (country && !validatePostalCode(country.toUpperCase(), postalCode)) {
    errors.push("errors.postalCodeInvalid");
  }

  if (
    country &&
    country.toUpperCase() === "DE" &&
    postalCode &&
    /^\d{5}$/.test(postalCode.trim())
  ) {
    const code = parseInt(postalCode.trim(), 10);
    if (code < 1001 || code > 99998) {
      errors.push("errors.postalCodeInvalid");
    }
  }

  return errors;
}
