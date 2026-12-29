import { ANNOUNCEMENT_ITEMS } from '../../data/navigation';

export function AnnouncementBar() {
  return (
    <div
      data-testid="announcement-bar"
      className="border-b border-ink/10 bg-ink px-3 py-2 text-center text-[11px] font-medium tracking-[0.12em] text-ivory sm:px-6 sm:text-xs lg:px-10"
    >
      <p className="mx-auto max-w-[1360px] leading-snug">
        <span>{ANNOUNCEMENT_ITEMS[0]}</span>
        <span className="mx-2.5 hidden text-butter md:inline" aria-hidden="true">
          &bull;
        </span>
        <span className="hidden md:inline">{ANNOUNCEMENT_ITEMS[1]}</span>
        <span className="mx-2.5 hidden text-coral lg:inline" aria-hidden="true">
          &bull;
        </span>
        <span className="hidden font-editorial text-sm italic tracking-[0.06em] lg:inline">
          Luxury, with a little more life.
        </span>
      </p>
    </div>
  );
}
