import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import type { CategorySlug, ProductImage } from '../../types';
import { EditorialImage } from '../ui/EditorialImage';
import { EDITORIAL_EASE } from '../ui/motionTokens';

export interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  category: CategorySlug;
}

export function ProductGallery({
  images,
  productName,
  category,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const safeImages =
    images.length > 0
      ? images
      : [{ src: '/images/fallback-editorial.svg', alt: productName }];
  const clampedIndex = activeIndex < safeImages.length ? activeIndex : 0;
  const activeImage = safeImages[clampedIndex] ?? safeImages[0];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden border border-border bg-alabaster p-2 sm:p-3">
        <motion.div
          key={activeImage.src}
          initial={{ opacity: shouldReduceMotion ? 1 : 0.72 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.2,
            ease: EDITORIAL_EASE,
          }}
        >
          <EditorialImage
            imgTestId="pdp-gallery-main"
            src={activeImage.src}
            alt={activeImage.alt || productName}
            category={category}
            aspectRatio="3:4"
            loading="eager"
            fetchPriority="high"
          />
        </motion.div>
      </div>

      {safeImages.length > 1 ? (
        <div
          data-testid="pdp-gallery-thumbs"
          className="grid grid-cols-4 gap-3 sm:grid-cols-5"
        >
          {safeImages.map((image, index) => {
            const isActive = index === clampedIndex;
            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                data-testid={`pdp-thumbnail-${index}`}
                aria-label={`View image ${index + 1} of ${productName}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer overflow-hidden border p-1 transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                  isActive
                    ? 'border-ink bg-alabaster'
                    : 'border-border bg-cream opacity-75 hover:opacity-100'
                }`}
              >
                <EditorialImage
                  src={image.src}
                  alt={image.alt || `${productName} view ${index + 1}`}
                  category={category}
                  aspectRatio="3:4"
                  loading="eager"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
