import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ButtonLink } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { useCart } from '../context/CartContext';
import type { DeliveryOption } from '../types';
import { formatInr } from '../utils/currency';

const DELIVERY_LABELS: Record<DeliveryOption, string> = {
  standard: 'Standard Insured Courier',
  express: 'Express Air Courier',
  atelier_pickup: 'Atelier Pickup (Mumbai / Delhi)',
};

export function OrderSuccessPage() {
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return (
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-16 text-center sm:px-6 lg:px-10">
        <Badge variant="cream" size="sm">
          Order Lookup
        </Badge>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-ink">
          No recent order found.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted">
          Place an order through the demo checkout to view your confirmation
          receipt here.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/shop" variant="primary" size="md">
            Shop Collection
          </ButtonLink>
          <ButtonLink to="/" variant="secondary" size="md">
            Return Home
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
          { label: 'Order Confirmation' },
        ]}
      />

      <section
        data-testid="order-success-banner"
        className="mt-5 border border-border bg-cobalt-soft p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <CheckCircle2
              className="mt-1 h-7 w-7 shrink-0 text-success"
              aria-hidden="true"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success" size="sm">
                  Demo Order Confirmed
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
                  <Sparkles className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                  No payment was processed
                </span>
              </div>

              <h1 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Thank you, {lastOrder.customer.fullName}.
              </h1>
              <p className="mt-1.5 text-sm text-ink-muted">
                Your demonstration order has been recorded locally for preview.
                No real charge or external transaction occurred.
              </p>
            </div>
          </div>

          <div className="border border-border bg-alabaster px-4 py-3 text-left sm:text-right">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              Reference Number
            </p>
            <p
              data-testid="order-id"
              className="mt-0.5 font-mono text-base font-semibold text-ink"
            >
              {lastOrder.orderId}
            </p>
          </div>
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Customer & Shipping */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-border bg-alabaster p-6">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Client &amp; Delivery Details
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Recipient
                </dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {lastOrder.customer.fullName}
                </dd>
                <dd className="text-ink-muted">{lastOrder.customer.email}</dd>
                <dd className="text-ink-muted">{lastOrder.customer.phone}</dd>
              </div>

              <div className="border-t border-border pt-3">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Shipping Address
                </dt>
                <dd className="mt-0.5 text-ink">
                  {lastOrder.shippingAddress.addressLine1}
                </dd>
                {lastOrder.shippingAddress.addressLine2 ? (
                  <dd className="text-ink">
                    {lastOrder.shippingAddress.addressLine2}
                  </dd>
                ) : null}
                <dd className="text-ink">
                  {lastOrder.shippingAddress.city},{' '}
                  {lastOrder.shippingAddress.state}{' '}
                  {lastOrder.shippingAddress.postalCode}
                </dd>
                <dd className="text-ink">{lastOrder.shippingAddress.country}</dd>
              </div>

              <div className="border-t border-border pt-3">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Delivery Method
                </dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {DELIVERY_LABELS[lastOrder.deliveryOption]}
                </dd>
              </div>

              {lastOrder.notes ? (
                <div className="border-t border-border pt-3">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Atelier Note
                  </dt>
                  <dd className="mt-0.5 text-ink-muted">{lastOrder.notes}</dd>
                </div>
              ) : null}
            </dl>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink
              to="/shop"
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Continue Shopping
            </ButtonLink>
            <ButtonLink to="/" variant="secondary" size="md">
              Return Home
            </ButtonLink>
          </div>
        </div>

        {/* Ordered Pieces */}
        <div className="border border-border bg-alabaster p-6 lg:col-span-7">
          <h2 className="font-editorial text-2xl font-medium text-ink">
            Pieces in This Order ({lastOrder.items.length})
          </h2>

          <ul className="mt-4 divide-y divide-border border-y border-border">
            {lastOrder.items.map((item) => (
              <li key={item.key} className="flex items-center gap-4 py-4">
                <div className="w-16 shrink-0">
                  <EditorialImage
                    src={item.image.src}
                    alt={item.image.alt}
                    category={item.category}
                    aspectRatio="3:4"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-editorial text-xl font-medium text-ink">
                    {item.name}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {item.selectedColor.name} &middot; {item.selectedSize}{' '}
                    &middot; Qty {item.quantity}
                  </p>
                </div>
                <span className="tabular-nums shrink-0 text-sm font-semibold text-ink">
                  {formatInr(item.priceInr * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-ink-muted">Subtotal</dt>
              <dd
                data-testid="cart-subtotal"
                className="tabular-nums font-medium text-ink"
              >
                {formatInr(lastOrder.subtotalInr)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-muted">Shipping</dt>
              <dd
                data-testid="cart-shipping"
                className="tabular-nums font-medium text-ink"
              >
                {lastOrder.shippingInr === 0
                  ? 'Complimentary (₹0)'
                  : formatInr(lastOrder.shippingInr)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3 text-base">
              <dt className="font-medium text-ink">Total (Demo)</dt>
              <dd
                data-testid="cart-total"
                className="tabular-nums font-semibold text-ink"
              >
                {formatInr(lastOrder.totalInr)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
