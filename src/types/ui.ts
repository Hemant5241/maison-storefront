export type OverlayType = 'cart' | 'mobile' | 'search' | 'mega' | 'quickview' | null;

export type ToastTone = 'neutral' | 'success' | 'warning' | 'error';

export interface ToastState {
  id: string;
  message: string;
  tone?: ToastTone;
}
