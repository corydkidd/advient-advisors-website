'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import { SELECTED_RESEARCH, SCHOLAR_URL } from '@/lib/research';

interface Publication {
  id: string;
  title: string;
  description: string;
  filename: string;
  pages?: number;
}

// Publication data: add PDFs here (files live in /public/publications)
const publications: Publication[] = [];

export default function PublicationPage() {
  const hasGuides = publications.length > 0;
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Check session storage on mount
  useEffect(() => {
    const unlocked = sessionStorage.getItem('publication-access');
    if (unlocked === 'true') {
      setIsUnlocked(true);
    }
  }, []);

  const handleDownload = (pub: Publication) => {
    const subscriberEmail = sessionStorage.getItem('publication-email');

    // Fire tracking request (don't block the download)
    if (subscriberEmail) {
      fetch('/api/track-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: subscriberEmail, publicationId: pub.id }),
      }).catch(() => {}); // Tracking is best-effort; never block the download
    }

    // Trigger the download
    const link = document.createElement('a');
    link.href = `/publications/${pub.filename}`;
    link.download = pub.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    if (!consent) {
      setError('Please agree to the privacy policy to continue');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Couldn't subscribe. Please try again.");
      }

      // Success - unlock access and store email for download tracking
      sessionStorage.setItem('publication-access', 'true');
      sessionStorage.setItem('publication-email', email);
      setSuccess(true);

      setIsUnlocked(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SiteHeader />
      <section className="frame pt-14 lg:pt-20">
        <div className="split">
          <div className="split-main">
            <h1 className="font-display font-semibold text-ink text-[40px] leading-[1.12] tracking-[-0.02em] md:text-[52px]">
              Publications
            </h1>
            <p className="mt-6 max-w-[32em] text-web-body text-slate">
              {hasGuides ? (
                <>
                  Practical guides I&apos;ve written from 25 years of building and rolling out
                  AI. They&apos;re free. I ask for an email address first.
                </>
              ) : (
                <>
                  Research papers from my time at MIT and before. Practical guides are on the
                  way.
                </>
              )}
            </p>
          </div>

          {/* The email gate only appears while there are guides to unlock */}
          {hasGuides && (
          <div className="split-aside">
            {!isUnlocked ? (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink">
                  Get the guides
                </h2>
                <p className="mt-2 font-ui text-web-ui text-slate">
                  Enter your email and the downloads will appear here. I&apos;ll send an
                  occasional note when there&apos;s something new.
                </p>

                <label htmlFor="email" className="block mt-6 font-ui text-web-caption font-semibold text-ink">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="field mt-1.5"
                  disabled={isLoading || success}
                  autoComplete="email"
                />

                <div className="mt-5 flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#24425F]"
                    disabled={isLoading || success}
                  />
                  <label htmlFor="consent" className="font-ui text-web-caption text-slate">
                    I agree to the{' '}
                    <Link href="/privacy" className="link" target="_blank">
                      privacy policy
                    </Link>{' '}
                    and to receive occasional updates.
                  </label>
                </div>

                {error && (
                  <p role="alert" className="mt-4 font-ui text-web-caption font-semibold text-ink">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isLoading || success}
                  className="btn btn-primary mt-6 w-full"
                >
                  {isLoading ? 'Subscribing…' : 'Get the guides'}
                </button>
              </form>
            ) : publications.length > 0 ? (
              <div>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pb-3 border-b-2 border-ink">
                  Guides
                </h2>
                <ul>
                  {publications.map((pub) => (
                    <li key={pub.id} className="py-5 border-b border-rule-hair">
                      <h3 className="text-[20px] leading-[1.3] text-ink">{pub.title}</h3>
                      <p className="mt-2 text-[17px] leading-[1.55] text-slate">
                        {pub.description}
                      </p>
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2 font-ui text-web-caption">
                        {pub.pages && (
                          <span className="text-mute">{pub.pages} pages · PDF</span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDownload(pub)}
                          className="link font-semibold bg-transparent border-0 p-0 cursor-pointer"
                        >
                          Download PDF
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="font-ui text-web-ui text-slate">
                New guides are on the way. Check back, or watch your inbox.
              </p>
            )}
          </div>
          )}
        </div>
      </section>

      {/* Selected research: a ruled list, most cited first */}
      <section id="research" className="frame mt-20 lg:mt-28">
        <div className="pt-6 border-t-[3px] border-ink">
          <h2 className="font-display font-semibold text-ink text-[30px] leading-[1.2] tracking-[-0.015em] md:text-[36px]">
            Selected research
          </h2>
          <ol className="mt-8 border-t-2 border-ink">
            {SELECTED_RESEARCH.map((paper, i) => (
              <li
                key={`${paper.title}-${i}`}
                className="py-5 border-b border-rule-hair lg:grid lg:grid-cols-[1fr_auto] lg:gap-10"
              >
                <div>
                  <h3 className="text-[20px] leading-[1.35] text-ink">
                    {paper.url ? (
                      <a href={paper.url} target="_blank" rel="noopener noreferrer" className="link">
                        {paper.title}
                      </a>
                    ) : (
                      paper.title
                    )}
                  </h3>
                  <p className="mt-1.5 font-ui text-web-ui text-slate">{paper.authors}</p>
                  <p className="mt-0.5 font-ui text-web-caption text-mute">{paper.venue}</p>
                </div>
                <div className="mt-2 lg:mt-1 figure text-steel text-[15px]">{paper.year}</div>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-ui text-web-ui">
            {SCHOLAR_URL ? (
              <a href={SCHOLAR_URL} target="_blank" rel="noopener noreferrer" className="link">
                The full list is on Google Scholar
              </a>
            ) : (
              <span className="text-slate">
                The full list is on Google Scholar [Cory: Google Scholar profile link]
              </span>
            )}
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
