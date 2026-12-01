import type { Metadata } from 'next';
import { Gloock, Lora, Instrument_Sans } from 'next/font/google';
import './globals.css';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import MotionProvider from '@/components/MotionProvider';

// Display — Gloock (headlines, hero tagline, stat numerals)
const gloock = Gloock({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

// Body — Lora (paragraphs, positioning, quotes)
const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
});

// Utility — Instrument Sans (eyebrows, labels, nav, buttons, tags)
const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-util',
  display: 'swap',
});

const SITE_TITLE = 'Advient Advisors: The human side of AI';
const SITE_DESCRIPTION =
  'Advient helps leadership teams roll out AI that lasts past the pilot, built on 25 years of research into how people come to trust machines. Deepest in pharma, life sciences and healthcare.';
const OG_IMAGE_ALT =
  'Advient Advisors: The human side of AI, from strategy to everyday use. Dr. Cory Kidd, Ph.D.';

export const metadata: Metadata = {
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
        url: '/api/og',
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
        url: '/api/og',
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
    <html
      lang="en"
      className={`${gloock.variable} ${lora.variable} ${instrumentSans.variable}`}
    >
      <head>
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="font-sans antialiased">
        <GoogleAnalytics />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <main id="main">{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}
