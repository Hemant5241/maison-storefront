import { motion, useReducedMotion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { EDITORIAL_EASE } from './motionTokens';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'coral'
  | 'cobalt';

export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

export interface ButtonProps
  extends BaseButtonProps,
    Omit<
      ButtonHTMLAttributes<HTMLButtonElement>,
      | 'children'
      | 'className'
      | 'onAnimationStart'
      | 'onDrag'
      | 'onDragStart'
      | 'onDragEnd'
    > {}

export type ButtonLinkProps = BaseButtonProps &
  Omit<LinkProps, 'className' | 'children'> & {
    external?: boolean;
    disabled?: boolean;
  };

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-ivory border border-ink hover:bg-ink/90',
  secondary: 'bg-cream text-ink border border-border hover:bg-ivory',
  outline:
    'bg-transparent text-ink border border-ink hover:bg-ink hover:text-ivory',
  ghost: 'bg-transparent text-ink border border-transparent hover:bg-cream',
  coral: 'bg-coral text-ink border border-coral hover:brightness-95',
  cobalt: 'bg-cobalt text-ivory border border-cobalt hover:bg-cobalt/90',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-4 py-1.5 text-xs tracking-[0.08em]',
  md: 'min-h-11 px-6 py-2.5 text-sm tracking-[0.04em]',
  lg: 'min-h-12 px-7 py-3 text-sm tracking-[0.06em]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2';

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const isDisabled = disabled || isLoading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      whileHover={isDisabled || shouldReduceMotion ? undefined : { y: -1 }}
      whileTap={
        isDisabled || shouldReduceMotion ? undefined : { scale: 0.985 }
      }
      transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`.trim()}
      {...rest}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </motion.button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  external = false,
  to,
  className = '',
  children,
  ...rest
}: ButtonLinkProps) {
  const shouldReduceMotion = useReducedMotion();
  const isInactive = disabled || isLoading;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${
    SIZE_CLASSES[size]
  } ${fullWidth ? 'w-full' : ''} ${
    isInactive ? 'pointer-events-none opacity-50' : ''
  } transition-transform ${
    shouldReduceMotion ? '' : 'hover:-translate-y-0.5 active:scale-[0.985]'
  } ${className}`.trim();

  const content = (
    <>
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </>
  );

  if (external && typeof to === 'string') {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={isInactive || undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      to={to}
      aria-disabled={isInactive || undefined}
      className={classes}
      {...rest}
    >
      {content}
    </Link>
  );
}
