import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import {
  EDITORIAL_DURATION,
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
} from './motionTokens';

export interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.28,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function FadeIn({
  children,
  delay = 0,
  duration = EDITORIAL_DURATION,
  y = 14,
  className,
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function RevealOnScroll({
  children,
  delay = 0,
  duration = EDITORIAL_DURATION,
  y = 18,
  className,
}: RevealOnScrollProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{
        duration: shouldReduceMotion ? 0.01 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerGroupProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
}

export function StaggerGroup({
  children,
  staggerDelay = 0.06,
  className,
}: StaggerGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={EDITORIAL_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: shouldReduceMotion ? 0.01 : EDITORIAL_DURATION,
            ease: EDITORIAL_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface OverlayBackdropProps {
  onClick?: () => void;
  className?: string;
}

export function OverlayBackdrop({ onClick, className = '' }: OverlayBackdropProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      onClick={onClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.22,
        ease: EDITORIAL_EASE,
      }}
      className={`fixed inset-0 bg-ink/35 backdrop-blur-[2px] ${className}`.trim()}
    />
  );
}

export type DrawerSide = 'left' | 'right' | 'top';

export interface DrawerTransitionProps {
  children: ReactNode;
  side?: DrawerSide;
  className?: string;
}

export function DrawerTransition({
  children,
  side = 'right',
  className,
}: DrawerTransitionProps) {
  const shouldReduceMotion = useReducedMotion();

  const hiddenOffset = shouldReduceMotion
    ? { x: 0, y: 0 }
    : side === 'left'
      ? { x: '-100%', y: 0 }
      : side === 'right'
        ? { x: '100%', y: 0 }
        : { x: 0, y: '-16px' };

  return (
    <motion.div
      initial={{ opacity: side === 'top' ? 0 : 1, ...hiddenOffset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: side === 'top' ? 0 : 1, ...hiddenOffset }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.28,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface ModalTransitionProps {
  children: ReactNode;
  className?: string;
}

export function ModalTransition({ children, className }: ModalTransitionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: shouldReduceMotion ? 1 : 0.96,
        y: shouldReduceMotion ? 0 : 8,
      }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{
        opacity: 0,
        scale: shouldReduceMotion ? 1 : 0.97,
        y: shouldReduceMotion ? 0 : 4,
      }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.24,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
