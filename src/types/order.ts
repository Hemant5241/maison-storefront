import type { CartItem, DeliveryOption } from './cart';

export interface CheckoutCustomer {
  fullName: string;
  email: string;
  phone: string;
}

export interface ShippingAddress {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CheckoutFormValues {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  deliveryOption: DeliveryOption;
  notes: string;
}

export type CheckoutFieldErrors = Partial<Record<keyof CheckoutFormValues, string>>;

export interface Order {
  orderId: string;
  createdAt: string;
  customer: CheckoutCustomer;
  shippingAddress: ShippingAddress;
  deliveryOption: DeliveryOption;
  notes?: string;
  items: CartItem[];
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  isDemoOrder: true;
}
