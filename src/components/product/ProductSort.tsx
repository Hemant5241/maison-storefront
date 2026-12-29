import { useId } from 'react';
import type { SortOption } from '../../types';

export interface ProductSortProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Alphabetical (A–Z)' },
];

export function ProductSort({ value, onChange }: ProductSortProps) {
  const selectId = useId();

  return (
    <div className="flex min-w-0 max-w-full items-center gap-2">
      <label
        htmlFor={selectId}
        className="hidden text-xs font-medium uppercase tracking-[0.14em] text-ink-muted sm:inline"
      >
        Sort
      </label>
      <select
        id={selectId}
        data-testid="sort-select"
        aria-label="Sort products"
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
        className="min-h-10 min-w-0 max-w-full cursor-pointer rounded-full border border-border bg-alabaster px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink focus:border-ink focus:outline-none sm:px-4"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
