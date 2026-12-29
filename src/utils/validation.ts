import type { CheckoutFieldErrors, CheckoutFormValues } from '../types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIA_PIN_PATTERN = /^\d{6}$/;
const GENERAL_POSTAL_PATTERN = /^[A-Za-z0-9\s-]{4,10}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateNewsletterEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Please enter your email address.';
  }
  if (!isValidEmail(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return null;
}

export function validateCheckoutForm(
  values: CheckoutFormValues,
): CheckoutFieldErrors {
  const errors: CheckoutFieldErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (at least 10 digits).';
  }

  if (values.addressLine1.trim().length < 5) {
    errors.addressLine1 = 'Please enter your street address.';
  }

  if (values.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }

  if (values.state.trim().length < 2) {
    errors.state = 'Please enter your state or region.';
  }

  const postal = values.postalCode.trim();
  const isIndia = values.country.trim().toLowerCase() === 'india';
  if (isIndia) {
    if (!INDIA_PIN_PATTERN.test(postal)) {
      errors.postalCode = 'Please enter a valid 6-digit PIN code.';
    }
  } else if (!GENERAL_POSTAL_PATTERN.test(postal)) {
    errors.postalCode = 'Please enter a valid postal code.';
  }

  if (values.country.trim().length < 2) {
    errors.country = 'Please enter your country.';
  }

  return errors;
}
