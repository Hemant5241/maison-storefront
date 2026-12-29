import { AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, ShoppingBag, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useWishlist } from '../../context/WishlistContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import type { Product } from '../../types';
import { formatInr } from '../../utils/currency';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { EditorialImage } from '../ui/EditorialImage';
import { ModalTransition, OverlayBackdrop } from '../ui/MotionPrimitives';

interface QuickViewDialogProps {
  product: Product;
  onClose: () => void;
}

function QuickViewDialog({ product, onClose }: QuickViewDialogProps) {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] ?? { name: 'Atelier Ivory', hex: '#FAF7F2' },
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? 'One Size',
  );

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useFocusTrap({
    isOpen: true,
    containerRef: panelRef,
    initialFocusRef: closeBtnRef,
    onClose,
  });

  const wishlisted = isWishlisted(product.id);
  const isOutOfStock = product.stockStatus === 'out_of_stock';
  const primaryImage = product.images[0];

  const handleAddToCart = () => {
    addItem(product, {
      color: selectedColor,
      size: selectedSize,
      quantity: 1,
      openDrawer: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <OverlayBackdrop onClick={onClose} />

      <ModalTransition className="relative z-10 w-full max-w-3xl overflow-hidden border border-border bg-alabaster shadow-(--maison-shadow-overlay)">
        <div
          ref={panelRef}
          data-testid="quickview-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
          tabIndex={-1}
          className="relative max-h-[90vh] overflow-y-auto outline-none"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-3 right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-ivory/95 text-ink transition-colors hover:border-ink hover:bg-ivory"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="bg-cream md:col-span-6">
              <EditorialImage
                src={primaryImage?.src ?? ''}
                alt={primaryImage?.alt ?? product.name}
                category={product.category}
                aspectRatio="3:4"
                loading="eager"
              />
            </div>

            <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <Badge variant="cream" size="sm">
                    {product.subcategory}
                  </Badge>
                  {product.stockStatus === 'out_of_stock' ? (
                    <Badge variant="error" size="sm">
                      Out of Stock
                    </Badge>
                  ) : product.stockStatus === 'low_stock' ? (
                    <Badge variant="warning" size="sm">
                      Low Stock
                    </Badge>
                  ) : null}
                </div>

                <h2 className="mt-3 font-editorial text-2xl font-medium text-ink sm:text-3xl">
                  {product.name}
                </h2>

                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="tabular-nums text-lg font-semibold text-ink">
                    {formatInr(product.priceInr)}
                  </span>
                  {product.compareAtPriceInr ? (
                    <span className="tabular-nums text-sm text-ink-muted line-through">
                      {formatInr(product.compareAtPriceInr)}
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {product.description}
                </p>

                {/* Color Selection */}
                {product.colors.length > 0 ? (
                  <div className="mt-5">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                      Color:{' '}
                      <span className="text-ink">{selectedColor.name}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.colors.map((color) => {
                        const active = color.name === selectedColor.name;
                        return (
                          <button
                            key={color.name}
                            type="button"
                            data-testid={`pdp-color-${color.name}`}
                            aria-pressed={active}
                            onClick={() => setSelectedColor(color)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors ${
                              active
                                ? 'border-ink bg-ink text-ivory'
                                : 'border-border bg-ivory text-ink hover:border-ink/50'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="h-2.5 w-2.5 rounded-full border border-ink/25"
                              style={{ backgroundColor: color.hex }}
                            />
                            <span>{color.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {/* Size Selection */}
                {product.sizes.length > 0 ? (
                  <div className="mt-4">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                      Size: <span className="text-ink">{selectedSize}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.sizes.map((size) => {
                        const active = size === selectedSize;
                        return (
                          <button
                            key={size}
                            type="button"
                            data-testid={`pdp-size-${size}`}
                            aria-pressed={active}
                            onClick={() => setSelectedSize(size)}
                            className={`min-h-8 min-w-10 cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                              active
                                ? 'border-ink bg-ink text-ivory'
                                : 'border-border bg-ivory text-ink hover:border-ink/50'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-6 space-y-3 border-t border-border pt-5">
                <div className="flex items-center gap-2.5">
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    fullWidth
                    disabled={isOutOfStock}
                    onClick={handleAddToCart}
                    leftIcon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
                  >
                    {isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
                  </Button>

                  <button
                    type="button"
                    aria-label={
                      wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                    }
                    aria-pressed={wishlisted}
                    onClick={() => toggleWishlist(product.id)}
                    className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                      wishlisted
                        ? 'border-coral bg-coral text-ink'
                        : 'border-border bg-ivory text-ink hover:border-ink'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <Link
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center gap-1.5 py-1 text-xs font-medium uppercase tracking-[0.14em] text-ink underline decoration-border underline-offset-4 transition-colors hover:text-cobalt"
                >
                  View Full Details
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </ModalTransition>
    </div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useUI();

  return (
    <AnimatePresence>
      {quickViewProduct ? (
        <QuickViewDialog
          key={quickViewProduct.id}
          product={quickViewProduct}
          onClose={closeQuickView}
        />
      ) : null}
    </AnimatePresence>
  );
}
