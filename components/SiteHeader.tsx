import Link from 'next/link';
import { BOOKING_URL } from '@/lib/links';

// Ruled site header: the wordmark (Bitter 600, mixed case, unboxed) and two links.
export default function SiteHeader() {
  return (
    <header className="frame">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-7 pb-5 border-b-2 border-ink">
        <Link
          href="/"
          className="font-display font-semibold text-[26px] leading-[1.1] tracking-[-0.02em] text-ink no-underline"
        >
          Advient Advisors
        </Link>
        <nav aria-label="Site" className="flex gap-7 font-ui text-web-ui">
          <Link href="/publications" className="link">
            Publications
          </Link>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link">
            Talk with Cory
          </a>
        </nav>
      </div>
    </header>
  );
}
