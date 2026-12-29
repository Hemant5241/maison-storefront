import { useState, type SyntheticEvent } from 'react';
import type { CategorySlug } from '../../types';
import {
  CATEGORY_FALLBACK_ACCENTS,
  FALLBACK_IMAGE_SRC,
  resolveAssetPath,
} from '../../utils/imageFallback';

export type EditorialAspectRatio =
  | '3:4'
  | '4:5'
  | '1:1'
  | '4:3'
  | '16:9'
  | 'auto';

export interface EditorialImageProps {
  src: string;
  alt: string;
  aspectRatio?: EditorialAspectRatio;
  category?: CategorySlug;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  className?: string;
  imgClassName?: string;
  imgTestId?: string;
  objectPosition?: 'center' | 'top' | 'bottom';
  decorative?: boolean;
}

const ASPECT_CLASSES: Record<EditorialAspectRatio, string> = {
  '3:4': 'aspect-[3/4]',
  '4:5': 'aspect-[4/5]',
  '1:1': 'aspect-square',
  '4:3': 'aspect-[4/3]',
  '16:9': 'aspect-video',
  auto: '',
};

const OBJECT_POSITION_CLASSES = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
} as const;

export function EditorialImage({
  src,
  alt,
  aspectRatio = '4:5',
  category,
  loading = 'eager',
  decoding = 'async',
  fetchPriority,
  sizes,
  className = '',
  imgClassName = '',
  imgTestId,
  objectPosition = 'center',
  decorative = false,
}: EditorialImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [fallbackSvgFailed, setFallbackSvgFailed] = useState(false);

  const resolvedSrc = resolveAssetPath(src);
  const showFallback = !src || failedSrc === resolvedSrc;
  const displaySrc = showFallback ? FALLBACK_IMAGE_SRC : resolvedSrc;

  const accent = category ? CATEGORY_FALLBACK_ACCENTS[category] : null;
  const bgStyle = accent ? { backgroundColor: accent.bg } : undefined;

  const handleError = () => {
    if (!showFallback) {
      setFailedSrc(resolvedSrc);
    } else {
      setFallbackSvgFailed(true);
    }
  };

  const handleLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    if (event.currentTarget.naturalWidth === 0) {
      if (!showFallback) {
        setFailedSrc(resolvedSrc);
      } else {
        setFallbackSvgFailed(true);
      }
    }
  };

  return (
    <div
      style={bgStyle}
      className={`relative overflow-hidden bg-cream ${ASPECT_CLASSES[aspectRatio]} ${className}`.trim()}
    >
      {fallbackSvgFailed ? (
        <div
          aria-hidden={decorative || undefined}
          className="flex h-full w-full flex-col items-center justify-center border border-border p-4 text-center"
        >
          <span className="font-editorial text-lg tracking-[0.18em] text-ink">
            MAISON
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            {accent ? accent.label : 'Atelier Archive'}
          </span>
        </div>
      ) : (
        <img
          data-testid={imgTestId}
          src={displaySrc}
          alt={decorative ? '' : alt}
          aria-hidden={decorative || undefined}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          sizes={sizes}
          onError={handleError}
          onLoad={handleLoad}
          className={`h-full w-full ${
            showFallback ? 'object-contain p-4' : 'object-cover'
          } ${OBJECT_POSITION_CLASSES[objectPosition]} ${imgClassName}`.trim()}
        />
      )}
    </div>
  );
}
