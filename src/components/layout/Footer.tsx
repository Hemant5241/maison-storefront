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
      className="border-t border-border bg-cream text-ink"
    >
      <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 sm:col-span-2 lg:col-span-4">
            <Link
              to="/"
              className="inline-block font-editorial text-2xl font-semibold tracking-[0.16em] text-ink"
            >
              MAISON
            </Link>
            <p className="mt-2 font-editorial text-lg italic text-ink">
              Luxury, with a little more life.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
              A contemporary luxury fashion and lifestyle house crafting vibrant
              wardrobe foundations, heirloom jewellery, and tactile objects from
              our Mumbai and New Delhi ateliers.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ivory px-3 py-1 text-[11px] font-medium text-ink">
                <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
                Mumbai Flagship
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ivory px-3 py-1 text-[11px] font-medium text-ink">
                <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
                New Delhi Atelier
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:col-span-2 sm:grid-cols-3 lg:col-span-5">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="min-w-0">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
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
                          className="break-words text-ink-muted transition-colors hover:text-cobalt"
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

          <div className="min-w-0 sm:col-span-2 lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Atelier Dispatch
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Seasonal lookbooks, limited studio editions, and private trunk
              show invitations.
            </p>
            <form
              data-testid="newsletter-form"
              noValidate
              onSubmit={handleSubmit}
              aria-labelledby={emailInputRef}
              className="mt-4 space-y-2.5"
            >
              <label
                id={emailInputRef}
                htmlFor={emailId}
                className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
              >
                Email Address
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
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
                    className="h-11 w-full rounded-full border border-border bg-alabaster pl-10 pr-4 text-base text-ink placeholder:text-ink-muted/70 focus:border-ink sm:text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  data-testid="newsletter-submit"
                  className="shrink-0"
                >
                  Subscribe
                </Button>
              </div>
              <p
                id={feedbackId}
                data-testid="newsletter-feedback"
                role="status"
                aria-live="polite"
                className={`min-h-5 text-xs leading-snug ${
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} MAISON Atelier. Luxury, with a
            little more life.
          </p>
          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
