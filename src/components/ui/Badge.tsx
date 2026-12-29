import type { ReactNode } from 'react';

export type BadgeVariant =
  | 'ivory'
  | 'cream'
  | 'ink'
  | 'coral'
  | 'lavender'
  | 'cobalt'
  | 'butter'
  | 'success'
  | 'warning'
  | 'error';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  className?: string;
}

const BADGE_VARIANT_CLASSES: Record<BadgeVariant, string> = {
  ivory: 'bg-ivory text-ink border-border',
  cream: 'bg-cream text-ink border-border',
  ink: 'bg-ink text-ivory border-ink',
  coral: 'bg-coral-soft text-ink border-coral/40',
  lavender: 'bg-lavender-soft text-ink border-lavender/50',
  cobalt: 'bg-cobalt text-ivory border-cobalt',
  butter: 'bg-butter-soft text-ink border-butter',
  success: 'bg-success text-ivory border-success',
  warning: 'bg-warning text-ivory border-warning',
  error: 'bg-error text-ivory border-error',
};

const BADGE_SIZE_CLASSES = {
  sm: 'px-2.5 py-0.5 text-[10px] tracking-[0.12em]',
  md: 'px-3 py-1 text-[11px] tracking-[0.12em]',
} as const;

export function Badge({
  children,
  variant = 'cream',
  size = 'md',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium uppercase leading-none ${BADGE_VARIANT_CLASSES[variant]} ${BADGE_SIZE_CLASSES[size]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
