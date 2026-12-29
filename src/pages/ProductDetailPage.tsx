import { Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProductGallery } from '../components/product/ProductGallery';
import { RelatedProducts } from '../components/product/RelatedProducts';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Button, ButtonLink } from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { getCategoryBySlug } from '../data/categories';
import { getProductBySlug } from '../data/products';
import type { Product } from '../types';
import { formatInr } from '../utils/currency';

function ProductDetailContent({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const category = getCategoryBySlug(product.category);

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] ?? { name: 'Atelier Ivory', hex: '#FAF7F2' },
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? 'One Size',
  );
  const [quantity, setQuantity] = useState(1);

  const wishlisted = isWishlisted(product.id);
  const isOutOfStock = product.stockStatus === 'out_of_stock';

  const handleAddToCart = () => {
    addItem(product, {
      color: selectedColor,
      size: selectedSize,
      quantity,
      openDrawer: true,
    });
  };

  return (
    <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          ...(category
            ? [{ label: category.name, to: `/category/${category.slug}` }]
            : []),
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <ProductGallery
            images={product.images}
            productName={product.name}
            category={product.category}
          />
        </div>

        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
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
            ) : (
              <Badge variant="success" size="sm">
                In Stock
              </Badge>
            )}
          </div>

          <h1 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl lg:text-5xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-baseline gap-3">
            <span className="tabular-nums text-2xl font-semibold text-ink">
              {formatInr(product.priceInr)}
            </span>
            {product.compareAtPriceInr ? (
              <span className="tabular-nums text-base text-ink-muted line-through">
                {formatInr(product.compareAtPriceInr)}
              </span>
            ) : null}
            <span className="text-xs text-ink-muted">Inclusive of all taxes</span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            {product.description}
          </p>

          {/* Colors */}
          {product.colors.length > 0 ? (
            <div className="mt-7 border-t border-border pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                Color: <span className="text-ink">{selectedColor.name}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = color.name === selectedColor.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      data-testid={`pdp-color-${color.name}`}
                      aria-pressed={active}
                      onClick={() => setSelectedColor(color)}
                      className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                        active
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-border bg-alabaster text-ink hover:border-ink/50'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 rounded-full border border-ink/25"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Sizes */}
          {product.sizes.length > 0 ? (
            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                Size: <span className="text-ink">{selectedSize}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      data-testid={`pdp-size-${size}`}
                      aria-pressed={active}
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-10 min-w-12 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                        active
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-border bg-alabaster text-ink hover:border-ink/50'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Quantity + Primary Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-12 items-center rounded-full border border-border bg-alabaster px-1">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-cream"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="tabular-nums min-w-8 text-center text-sm font-medium text-ink">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-cream"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <Button
              type="button"
              data-testid="pdp-add-to-cart"
              variant="primary"
              size="lg"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
              leftIcon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
              className="min-w-[190px] flex-1"
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
            </Button>

            <button
              type="button"
              data-testid="pdp-wishlist-toggle"
              aria-label={
                wishlisted ? 'Remove from wishlist' : 'Save to wishlist'
              }
              aria-pressed={wishlisted}
              onClick={() => toggleWishlist(product.id)}
              className={`flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                wishlisted
                  ? 'border-coral bg-coral text-ink'
                  : 'border-border bg-alabaster text-ink hover:border-ink'
              }`}
            >
              <Heart
                className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Craft Details */}
          <div className="mt-8 border-t border-border pt-6">
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-ink">
              Atelier Craft &amp; Specifications
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-cobalt"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Shipping assurance */}
          <div className="mt-6 grid grid-cols-1 gap-3 border border-border bg-cream/65 p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 text-xs text-ink-muted">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
              <span>
                Complimentary standard shipping across India on orders of ₹5,000+
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-ink-muted">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                aria-hidden="true"
              />
              <span>
                14-day complimentary exchanges &amp; Mumbai / Delhi atelier pickup
              </span>
            </div>
          </div>
        </div>
      </div>

      <RelatedProducts product={product} />
    </div>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-16 text-center sm:px-6 lg:px-10">
        <Badge variant="coral" size="sm">
          Piece Unavailable
        </Badge>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-ink">
          This piece could not be found.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted">
          The requested item may have moved in the archive. Browse our current
          atelier collection to find similar pieces.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/shop" variant="primary" size="md">
            Explore Collection
          </ButtonLink>
          <ButtonLink to="/" variant="secondary" size="md">
            Return Home
          </ButtonLink>
        </div>
      </div>
    );
  }

  return <ProductDetailContent key={product.id} product={product} />;
}
