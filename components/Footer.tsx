import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="frame mt-24">
      <div className="border-t-2 border-ink pt-6 pb-14 font-ui text-web-caption text-slate">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
          <div>
            <div className="font-display font-semibold text-[16px] tracking-[-0.015em] text-ink">
              Advient Advisors
            </div>
            <div className="mt-1">Cory Kidd, Ph.D. · Principal</div>
          </div>
          <div className="md:text-right">
            Berkeley, CA ·{' '}
            <a href="mailto:cory@advientadvisors.com" className="link">
              cory@advientadvisors.com
            </a>{' '}
            ·{' '}
            <a
              href="https://www.linkedin.com/in/coryk"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t border-rule-hair text-mute">
          © 2026 Advient Advisors LLC ·{' '}
          <Link href="/privacy" className="link">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
