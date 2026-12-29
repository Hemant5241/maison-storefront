import { ArrowLeft, ArrowRight, ShieldAlert, ShoppingBag } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Button, ButtonLink } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { useCart } from '../context/CartContext';
import type {
  CheckoutFieldErrors,
  CheckoutFormValues,
  DeliveryOption,
} from '../types';
import { formatInr } from '../utils/currency';
import { validateCheckoutForm } from '../utils/validation';

const INITIAL_FORM: CheckoutFormValues = {
  fullName: '',
  email: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
  deliveryOption: 'standard',
  notes: '',
};

const DELIVERY_OPTIONS: Array<{
  value: DeliveryOption;
  title: string;
  eta: string;
  description: string;
}> = [
  {
    value: 'standard',
    title: 'Standard Insured Courier',
    eta: '3–5 business days',
    description: 'Complimentary on orders ₹5,000+ (₹250 below ₹5,000).',
  },
  {
    value: 'express',
    title: 'Express Air Courier',
    eta: '1–2 business days',
    description: 'Priority metro air dispatch in signature archive packaging (₹650).',
  },
  {
    value: 'atelier_pickup',
    title: 'Atelier Pickup (Mumbai / Delhi)',
    eta: 'Ready within 24 hours',
    description: 'Complimentary collection at Kala Ghoda or Mehrauli studio (₹0).',
  },
];

export function CheckoutPage() {
  const {
    items,
    subtotalInr,
    calculateShippingInr,
    placeDemoOrder,
  } = useCart();
  const navigate = useNavigate();
  const [values, setValues] = useState<CheckoutFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutFieldErrors>({});
  const formHeadingId = useId();

  const shippingInr = calculateShippingInr(subtotalInr, values.deliveryOption);
  const totalInr = subtotalInr + shippingInr;

  const setField = <K extends keyof CheckoutFormValues>(
    field: K,
    value: CheckoutFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) {
      return;
    }

    const validationErrors = validateCheckoutForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    placeDemoOrder(values);
    navigate('/order-success');
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Bag', to: '/cart' },
            { label: 'Checkout' },
          ]}
        />

        <div className="mt-8 flex flex-col items-center justify-center border border-border bg-alabaster px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-ink">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-5 font-editorial text-3xl font-medium text-ink sm:text-4xl">
            Add a piece before checking out.
          </h1>
          <p className="mt-2 max-w-md text-sm text-ink-muted">
            Your shopping bag is currently empty. Select at least one piece to
            preview the demo checkout experience.
          </p>
          <ButtonLink
            to="/shop"
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            className="mt-7"
          >
            Browse Collection
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shopping Bag', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <header className="mt-5 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-editorial text-4xl font-medium text-ink sm:text-5xl">
            Demo Checkout
          </h1>
          <Badge variant="butter" size="sm">
            No Payment Collected
          </Badge>
        </div>
        <p className="mt-2 text-sm text-ink-muted">
          Complete your shipping details to place a demonstration order. No
          payment card details are requested or processed.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <form
            data-testid="checkout-form"
            aria-labelledby={formHeadingId}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-8 border border-border bg-alabaster p-5 sm:p-8"
          >
            {/* Explicit Demo Notice */}
            <div className="flex items-start gap-3 border border-butter bg-butter-soft p-4 text-xs leading-relaxed text-ink">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
              <p>
                <strong>Demo Storefront Notice:</strong> This checkout validates
                your contact and delivery details locally to generate a sample
                order confirmation. No real payment is taken or transmitted.
              </p>
            </div>

            {/* Section 1: Customer Details */}
            <section aria-labelledby={formHeadingId}>
              <h2
                id={formHeadingId}
                className="font-editorial text-2xl font-medium text-ink"
              >
                1. Client Contact Details
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-fullName"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-fullName"
                    data-testid="checkout-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(e) => setField('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="Ananya Sharma"
                  />
                  {errors.fullName ? (
                    <p role="alert" className="mt-1 text-xs text-error">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    data-testid="checkout-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="ananya@example.com"
                  />
                  {errors.email ? (
                    <p role="alert" className="mt-1 text-xs text-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="checkout-phone"
                    data-testid="checkout-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={values.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="9876543210"
                  />
                  {errors.phone ? (
                    <p role="alert" className="mt-1 text-xs text-error">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>

            {/* Section 2: Shipping Address */}
            <section className="border-t border-border pt-6">
              <h2 className="font-editorial text-2xl font-medium text-ink">
                2. Delivery Address
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-addressLine1"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Address Line 1 *
                  </label>
                  <input
                    id="checkout-addressLine1"
                    data-testid="checkout-addressLine1"
                    name="addressLine1"
                    type="text"
                    autoComplete="address-line1"
                    required
                    value={values.addressLine1}
                    onChange={(e) => setField('addressLine1', e.target.value)}
                    aria-invalid={Boolean(errors.addressLine1)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="18 Rampart Row, Kala Ghoda"
                  />
                  {errors.addressLine1 ? (
                    <p role="alert" className="mt-1 text-xs text-error">
                      {errors.addressLine1}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-addressLine2"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Address Line 2 (Optional)
                  </label>
                  <input
                    id="checkout-addressLine2"
                    data-testid="checkout-addressLine2"
                    name="addressLine2"
                    type="text"
                    autoComplete="address-line2"
                    value={values.addressLine2}
                    onChange={(e) => setField('addressLine2', e.target.value)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="Apartment, studio, or floor"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    City *
                  </label>
                  <input
                    id="checkout-city"
                    data-testid="checkout-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    value={values.city}
                    onChange={(e) => setField('city', e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="Mumbai"
                  />
                  {errors.city ? (
                    <p role="alert" className="mt-1 text-xs text-error">
                      {errors.city}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="checkout-state"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    State / Region *
                  </label>
                  <input
                    id="checkout-state"
                    data-testid="checkout-state"
                    name="state"
                    type="text"
                    autoComplete="address-level1"
                    required
                    value={values.state}
                    onChange={(e) => setField('state', e.target.value)}
                    aria-invalid={Boolean(errors.state)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="Maharashtra"
                  />
                  {errors.state ? (
                    <p role="alert" className="mt-1 text-xs text-error">
                      {errors.state}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="checkout-postalCode"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    PIN / Postal Code *
                  </label>
                  <input
                    id="checkout-postalCode"
                    data-testid="checkout-postalCode"
                    name="postalCode"
                    type="text"
                    autoComplete="postal-code"
                    required
                    value={values.postalCode}
                    onChange={(e) => setField('postalCode', e.target.value)}
                    aria-invalid={Boolean(errors.postalCode)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="400001"
                  />
                  {errors.postalCode ? (
                    <p role="alert" className="mt-1 text-xs text-error">
                      {errors.postalCode}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="checkout-country"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Country *
                  </label>
                  <input
                    id="checkout-country"
                    data-testid="checkout-country"
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    required
                    value={values.country}
                    onChange={(e) => setField('country', e.target.value)}
                    aria-invalid={Boolean(errors.country)}
                    className="mt-1.5 min-h-11 w-full border border-border bg-ivory px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    placeholder="India"
                  />
                  {errors.country ? (
                    <p role="alert" className="mt-1 text-xs text-error">
                      {errors.country}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>

            {/* Section 3: Delivery Method */}
            <fieldset className="border-t border-border pt-6">
              <legend className="font-editorial text-2xl font-medium text-ink">
                3. Delivery Method
              </legend>

              <div className="mt-4 space-y-3">
                {DELIVERY_OPTIONS.map((opt) => {
                  const checked = values.deliveryOption === opt.value;
                  const optionPrice = calculateShippingInr(
                    subtotalInr,
                    opt.value,
                  );

                  return (
                    <label
                      key={opt.value}
                      className={`flex cursor-pointer items-start justify-between gap-4 border p-4 transition-colors ${
                        checked
                          ? 'border-ink bg-cream/70'
                          : 'border-border bg-ivory hover:border-ink/40'
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryOption"
                          value={opt.value}
                          data-testid={`delivery-${opt.value}`}
                          checked={checked}
                          onChange={() => setField('deliveryOption', opt.value)}
                          className="mt-1 h-4 w-4 accent-ink"
                        />
                        <span>
                          <span className="block text-sm font-medium text-ink">
                            {opt.title}
                          </span>
                          <span className="block text-xs text-ink-muted">
                            {opt.eta} &middot; {opt.description}
                          </span>
                        </span>
                      </span>
                      <span className="tabular-nums shrink-0 text-sm font-semibold text-ink">
                        {optionPrice === 0
                          ? 'Complimentary'
                          : formatInr(optionPrice)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Section 4: Notes */}
            <div className="border-t border-border pt-6">
              <label
                htmlFor="checkout-notes"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
              >
                Atelier Gift Note / Delivery Instructions (Optional)
              </label>
              <textarea
                id="checkout-notes"
                data-testid="checkout-notes"
                name="notes"
                rows={3}
                value={values.notes}
                onChange={(e) => setField('notes', e.target.value)}
                placeholder="Include a handwritten card or specific courier timing…"
                className="mt-1.5 w-full border border-border bg-ivory p-3.5 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <Link
                to="/cart"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Return to Bag
              </Link>

              <Button
                type="submit"
                data-testid="checkout-submit"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Place Demo Order
              </Button>
            </div>
          </form>
        </div>

        {/* Summary Sidebar */}
        <aside
          aria-label="Checkout order summary"
          className="h-fit border border-border bg-alabaster p-6 lg:col-span-5 lg:sticky lg:top-24"
        >
          <h2 className="font-editorial text-2xl font-medium text-ink">
            Order Summary ({items.length})
          </h2>

          <ul className="mt-4 divide-y divide-border border-y border-border">
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-3.5 py-3.5">
                <div className="w-16 shrink-0">
                  <EditorialImage
                    src={item.image.src}
                    alt={item.image.alt}
                    category={item.category}
                    aspectRatio="3:4"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-editorial text-lg font-medium text-ink">
                    {item.name}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {item.selectedColor.name} &middot; {item.selectedSize}{' '}
                    &middot; Qty {item.quantity}
                  </p>
                </div>
                <span className="tabular-nums shrink-0 text-sm font-medium text-ink">
                  {formatInr(item.priceInr * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-ink-muted">Subtotal</dt>
              <dd
                data-testid="cart-subtotal"
                className="tabular-nums font-medium text-ink"
              >
                {formatInr(subtotalInr)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-muted">Shipping</dt>
              <dd
                data-testid="cart-shipping"
                className="tabular-nums font-medium text-ink"
              >
                {shippingInr === 0 ? 'Complimentary (₹0)' : formatInr(shippingInr)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3 text-base">
              <dt className="font-medium text-ink">Total</dt>
              <dd
                data-testid="cart-total"
                className="tabular-nums font-semibold text-ink"
              >
                {formatInr(totalInr)}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
