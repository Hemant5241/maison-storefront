import { useId, useState, type FormEvent } from 'react';
import { validateNewsletterEmail } from '../../utils/validation';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { RevealOnScroll } from '../ui/MotionPrimitives';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');
  const inputId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const error = validateNewsletterEmail(email);
    if (error) {
      setStatus('error');
      setFeedback(error);
      return;
    }

    setStatus('success');
    setFeedback(
      `Welcome to the MAISON Journal, ${email.trim()}. (Demo confirmation — no external email sent.)`,
    );
    setEmail('');
  };

  return (
    <section
      aria-labelledby="home-newsletter-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <RevealOnScroll className="border-2 border-ink bg-butter-soft/75 p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Badge variant="coral" size="sm">
              Private Dispatches
            </Badge>
            <h2
              id="home-newsletter-heading"
              className="mt-3 font-editorial text-3xl leading-tight font-medium text-ink sm:text-4xl lg:text-5xl"
            >
              Notes from the{' '}
              <span className="italic font-normal text-cobalt">Atelier.</span>
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink-muted">
              First access to small-batch drops, Mumbai &amp; New Delhi salon
              invitations, and quiet stories from our craftspeople.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form
              data-testid="newsletter-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor={inputId} className="visually-hidden">
                  Email address for MAISON journal
                </label>
                <input
                  id={inputId}
                  data-testid="newsletter-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status !== 'idle') {
                      setStatus('idle');
                      setFeedback('');
                    }
                  }}
                  placeholder="you@example.com"
                  aria-invalid={status === 'error'}
                  className="min-h-12 flex-1 rounded-full border border-ink/30 bg-alabaster px-5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
                />
                <Button
                  type="submit"
                  data-testid="newsletter-submit"
                  variant="primary"
                  size="lg"
                  className="shrink-0"
                >
                  Subscribe
                </Button>
              </div>

              <p
                data-testid="newsletter-feedback"
                role="status"
                aria-live="polite"
                className={`mt-3 min-h-5 text-xs ${
                  status === 'error'
                    ? 'font-medium text-error'
                    : status === 'success'
                      ? 'font-medium text-success'
                      : 'text-ink-muted'
                }`}
              >
                {feedback}
              </p>
            </form>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
