import type { DeliveryOption } from '../types';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatInr(amount: number): string {
  if (!Number.isFinite(amount)) {
    return inrFormatter.format(0);
  }
  return inrFormatter.format(Math.round(amount));
}

export function calculateShippingInr(
  subtotalInr: number,
  deliveryOption: DeliveryOption,
): number {
  if (deliveryOption === 'atelier_pickup') {
    return 0;
  }
  if (deliveryOption === 'express') {
    return 650;
  }
  if (subtotalInr <= 0 || subtotalInr >= 5000) {
    return 0;
  }
  return 250;
}
