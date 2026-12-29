import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ButtonLink } from '../components/ui/Button';
import { FadeIn } from '../components/ui/MotionPrimitives';
import { MEGA_MENU_CATEGORIES } from '../data/navigation';

const ACCENT_DOT_CLASSES = {
  coral: 'bg-coral',
  cobalt: 'bg-cobalt',
  lavender: 'bg-lavender',
  butter: 'bg-butter',
} as const;

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: '404' }]} />

      <FadeIn className="mx-auto mt-10 max-w-2xl border border-border bg-alabaster px-6 py-12 text-center shadow-(--maison-shadow-subtle) sm:px-12 sm:py-16">
        <Badge variant="butter" size="md">
          Archive 404
        </Badge>
        <h1 className="mt-4 font-editorial text-4xl font-normal tracking-tight text-ink sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
          The editorial piece or atelier page you requested could not be found.
          Return to the storefront or explore one of our four signature
          collections below.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink to="/" variant="primary" size="md">
            Return Home
          </ButtonLink>
          <ButtonLink
            to="/shop"
            variant="outline"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          >
            Shop All Pieces
          </ButtonLink>
        </div>

        <div className="mt-10 border-t border-border pt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Explore by Category
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {MEGA_MENU_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={category.to}
                className="flex items-center justify-center gap-2 border border-border bg-ivory px-3 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:text-cobalt"
              >
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${ACCENT_DOT_CLASSES[category.accent]}`}
                  aria-hidden="true"
                />
                <span>{category.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
