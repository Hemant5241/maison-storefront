import { AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import { SEARCH_SUGGESTIONS } from '../../data/navigation';
import { PRODUCTS } from '../../data/products';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { formatInr } from '../../utils/currency';
import { Badge } from '../ui/Badge';
import { EditorialImage } from '../ui/EditorialImage';
import { DrawerTransition, OverlayBackdrop } from '../ui/MotionPrimitives';

interface SearchOverlayDialogProps {
  onClose: () => void;
}

function SearchOverlayDialog({ onClose }: SearchOverlayDialogProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  useFocusTrap({
    isOpen: true,
    containerRef: panelRef,
    initialFocusRef: inputRef,
    onClose,
  });

  const trimmed = query.trim();

  const matchingProducts = useMemo(() => {
    if (!trimmed) {
      return [];
    }
    const lower = trimmed.toLowerCase();
    return PRODUCTS.filter((product) => {
      const text = [
        product.name,
        product.shortDescription,
        product.category,
        product.subcategory,
        ...product.tags,
        ...product.colors.map((c) => c.name),
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(lower);
    }).slice(0, 6);
  }, [trimmed]);

  const matches = useMemo(() => {
    if (!trimmed) {
      return SEARCH_SUGGESTIONS;
    }
    const lower = trimmed.toLowerCase();
    return SEARCH_SUGGESTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(lower) ||
        item.description.toLowerCase().includes(lower) ||
        item.tag.toLowerCase().includes(lower),
    );
  }, [trimmed]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmed) {
      return;
    }
    onClose();
    navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="fixed inset-0 z-50">
      <OverlayBackdrop onClick={onClose} />

      <DrawerTransition
        side="top"
        className="relative z-10 max-h-[85vh] w-full overflow-y-auto border-b border-border bg-alabaster shadow-(--maison-shadow-overlay)"
      >
        <div
          ref={panelRef}
          id="maison-search-overlay"
          data-testid="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search MAISON"
          tabIndex={-1}
          className="mx-auto max-w-[960px] px-4 py-6 outline-none sm:px-6 sm:py-8 lg:px-10"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
              Search Atelier
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <search className="mt-4">
            <form
              onSubmit={handleSubmit}
              className="flex flex-wrap items-center gap-2.5 border-b border-ink pb-3 sm:flex-nowrap"
            >
              <Search
                className="h-5 w-5 shrink-0 text-ink-muted"
                aria-hidden="true"
              />
              <label htmlFor={inputId} className="visually-hidden">
                Search MAISON pieces and collections
              </label>
              <input
                ref={inputRef}
                id={inputId}
                data-testid="search-input"
                type="search"
                name="q"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search silk, rings, leather totes, ceramics…"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="search"
                className="min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-ink-muted/75 focus:outline-none sm:text-lg"
              />
              {query.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:bg-cream hover:text-ink"
                >
                  Clear
                </button>
              ) : null}
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-full bg-ink px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-ink/90"
              >
                Search
              </button>
            </form>
          </search>

          <div data-testid="search-results" className="mt-6">
            {trimmed ? (
              <Link
                to={`/shop?q=${encodeURIComponent(trimmed)}`}
                onClick={onClose}
                className="mb-5 flex items-center justify-between border border-border bg-ivory px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                <span>
                  Search full collection for &ldquo;{trimmed}&rdquo;
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ) : null}

            {trimmed && matchingProducts.length > 0 ? (
              <div className="mb-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                  Matching Pieces
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {matchingProducts.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-3 border border-border bg-ivory p-2.5 transition-colors hover:border-ink"
                      >
                        <div className="w-14 shrink-0">
                          <EditorialImage
                            src={product.images[0]?.src ?? ''}
                            alt={product.images[0]?.alt ?? product.name}
                            category={product.category}
                            aspectRatio="3:4"
                            loading="eager"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-editorial text-base font-medium text-ink group-hover:text-cobalt">
                            {product.name}
                          </p>
                          <p className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                            {product.subcategory}
                          </p>
                          <p className="mt-1 tabular-nums text-xs font-semibold text-ink">
                            {formatInr(product.priceInr)}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              {trimmed ? 'Matching Curations' : 'Curated Searches & Categories'}
            </p>

            {matches.length > 0 ? (
              <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {matches.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="group flex h-full flex-col justify-between border border-border bg-ivory p-3.5 transition-colors hover:border-ink"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-editorial text-lg font-medium text-ink transition-colors group-hover:text-cobalt">
                          {item.label}
                        </span>
                        <Badge variant="cream" size="sm">
                          {item.tag}
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : !matchingProducts.length ? (
              <p className="mt-3 text-sm text-ink-muted">
                No matches found for &ldquo;{trimmed}&rdquo;. Press Enter to
                search all pieces in the shop.
              </p>
            ) : null}
          </div>
        </div>
      </DrawerTransition>
    </div>
  );
}

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUI();

  return (
    <AnimatePresence>
      {isSearchOpen ? (
        <SearchOverlayDialog key="maison-search" onClose={closeSearch} />
      ) : null}
    </AnimatePresence>
  );
}
