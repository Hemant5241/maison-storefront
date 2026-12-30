import { ArrowUp, Mail } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import { FOOTER_COLUMNS } from '../../data/navigation';
import { prefersReducedMotion } from '../../hooks/useScrollState';
import { validateNewsletterEmail } from '../../utils/validation';
import { Button } from '../ui/Button';

export function Footer() {
  const { showToast } = useUI();
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);

  const emailId = useId();
  const feedbackId = useId();
  const emailInputRef = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const error = validateNewsletterEmail(email);
    if (error) {
      setFeedback({ type: 'error', message: error });
      const inputEl = document.getElementById(emailId);
      if (inputEl instanceof HTMLInputElement) {
        inputEl.focus();
      }
      return;
    }

    setFeedback({
      type: 'success',
      message:
        'Thank you — your address is registered for MAISON Atelier dispatches (demo).',
    });
    setEmail('');
    showToast('Subscribed to MAISON Atelier dispatches (demo).', 'success');
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (feedback?.type === 'error' && !validateNewsletterEmail(value)) {
      setFeedback(null);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      data-testid="footer"
      className="border-t border-ink/15 bg-cream text-ink"
    >
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Compact Brand Column */}
          <div className="min-w-0 lg:col-span-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 lg:block">
              <Link
                to="/"
                className="inline-block font-editorial text-2xl font-semibold tracking-[0.16em] text-ink"
              >
                MAISON
              </Link>
              <p className="font-editorial text-sm italic text-ink-muted lg:mt-1 lg:text-base">
                Luxury, with a little more life.
              </p>
            </div>

            <p className="mt-2 hidden text-xs leading-relaxed text-ink-muted lg:block">
              Vibrant wardrobe foundations, 18k vermeil, and hand-thrown
              stoneware crafted across Mumbai and New Delhi.
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ivory px-2.5 py-0.5 text-[10px] font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                Mumbai
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ivory px-2.5 py-0.5 text-[10px] font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden="true" />
                New Delhi
              </span>
            </div>
          </div>

          {/* 2-col compact on mobile -> 3-col on sm+ */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:col-span-5">
            {FOOTER_COLUMNS.map((column, colIdx) => (
              <div
                key={column.title}
                className={`min-w-0 ${colIdx === 2 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <h2 className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-ink sm:text-xs">
                  {column.title}
                </h2>
                <ul
                  className={
                    colIdx === 2
                      ? 'mt-2 grid grid-cols-2 gap-x-5 gap-y-1.5 text-xs sm:mt-3 sm:block sm:space-y-2 sm:text-sm'
                      : 'mt-2 space-y-1.5 text-xs sm:mt-3 sm:space-y-2 sm:text-sm'
                  }
                >
                  {column.links.map((item) => (
                    <li key={`${column.title}-${item.label}`}>
                      {item.external ? (
                        <a
                          href={item.to}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-words text-ink-muted transition-colors hover:text-cobalt"
                        >
                          {item.label}
                        </a>
                      ) : item.isMailto ? (
                        <a
                          href={item.to}
                          className="break-all text-ink-muted transition-colors hover:text-cobalt"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          to={item.to}
                          className="break-words text-ink-muted transition-colors hover:text-cobalt"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Compact Dispatch Newsletter */}
          <div className="min-w-0 border-t border-border/80 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <h2 className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-ink sm:text-xs">
              Atelier Dispatch
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Seasonal drops &amp; Mumbai / Delhi studio invitations.
            </p>
            <form
              data-testid="newsletter-form"
              noValidate
              onSubmit={handleSubmit}
              aria-labelledby={emailInputRef}
              className="mt-3"
            >
              <label
                id={emailInputRef}
                htmlFor={emailId}
                className="visually-hidden"
              >
                Email Address
              </label>
              <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                <div className="relative min-w-0 flex-1">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    id={emailId}
                    data-testid="newsletter-email"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(event) => handleEmailChange(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    inputMode="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    required
                    aria-invalid={feedback?.type === 'error' ? true : undefined}
                    aria-describedby={feedback ? feedbackId : undefined}
                    className="h-10 w-full rounded-full border border-border bg-alabaster pl-9 pr-3 text-xs text-ink placeholder:text-ink-muted/70 focus:border-ink sm:text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  data-testid="newsletter-submit"
                  className="h-10 shrink-0 px-4"
                >
                  Subscribe
                </Button>
              </div>
              <p
                id={feedbackId}
                data-testid="newsletter-feedback"
                role="status"
                aria-live="polite"
                className={`mt-1.5 min-h-4 text-xs leading-snug ${
                  feedback?.type === 'error'
                    ? 'font-medium text-error'
                    : feedback?.type === 'success'
                      ? 'font-medium text-success'
                      : 'text-ink-muted'
                }`}
              >
                {feedback ? feedback.message : ''}
              </p>
            </form>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 pr-14 text-[11px] text-ink-muted sm:mt-8 sm:pt-5 sm:pr-14 sm:text-xs lg:pr-0">
          <p>&copy; {new Date().getFullYear()} MAISON Atelier</p>
          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
