import type { Metadata } from 'next';
// Self-hosted Advient 2026 faces (no build- or run-time call to Google Fonts)
import '@fontsource/bitter/400.css';
import '@fontsource/bitter/500.css';
import '@fontsource/bitter/600.css';
import '@fontsource/public-sans/400.css';
import '@fontsource/public-sans/600.css';
import '@fontsource/dm-mono/400.css';
import './globals.css';
import GoogleAnalytics from '@/components/GoogleAnalytics';

const SITE_TITLE = 'Advient Advisors: The human side of AI';
const SITE_DESCRIPTION =
  'AI strategy, adoption, and hands-on builds for leadership teams, from an MIT-trained AI scientist with 25 years building AI systems. Deepest in pharma, life sciences, healthcare and other regulated industries.';
const OG_IMAGE_ALT =
  'Advient Advisors. The human side of AI, from strategy to everyday use. Cory Kidd, Ph.D., Principal.';

export const metadata: Metadata = {
  // Absolute base so the share image resolves to the live site for LinkedIn and others
  metadataBase: new URL('https://www.advientadvisors.com'),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'AI adoption',
    'AI advisory',
    'AI strategy',
    'human-AI trust',
    'pharma AI',
    'life sciences AI',
    'healthcare AI',
    'MIT Media Lab',
  ],
  authors: [{ name: 'Dr. Cory Kidd' }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://www.advientadvisors.com',
    siteName: 'Advient Advisors',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/api/og?v=2026',
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/api/og?v=2026',
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="font-body">
        <GoogleAnalytics />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
