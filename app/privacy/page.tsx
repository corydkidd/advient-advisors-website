import Link from 'next/link';
import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <section className="frame pt-14 lg:pt-20">
        <div className="split">
          <div className="split-main">
            <h1 className="font-display font-semibold text-ink text-[40px] leading-[1.12] tracking-[-0.02em] md:text-[52px] mb-4">
              Privacy policy
            </h1>
            <p className="font-ui text-web-caption text-mute mb-12">Last updated: December 2026</p>

            <div className="space-y-10 text-[18px] leading-[1.6] text-ink">
              {/* Introduction */}
              <section>
                <p className="text-slate">
                  Advient Advisors LLC is my consulting firm. In this policy, &quot;I,&quot;
                  &quot;me&quot; and &quot;my&quot; mean Advient Advisors LLC. I&apos;m committed to
                  protecting your privacy, and this Privacy Policy explains how I collect, use,
                  and safeguard your information when you visit my website at advientadvisors.com.
                </p>
              </section>

              {/* Data Collection */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  Information I collect
                </h2>
                <div className="space-y-6 text-slate">
                  <div>
                    <h3 className="font-ui text-web-ui font-semibold text-ink mb-2">
                      Information you provide
                    </h3>
                    <ul className="list-disc pl-6 space-y-2 text-slate">
                      <li>
                        <strong>Email addresses:</strong> When you sign up to access publications or
                        subscribe to updates, I collect your email address.
                      </li>
                      <li>
                        <strong>Contact information:</strong> When you reach out via email, I
                        collect the information you provide in your correspondence.
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-ui text-web-ui font-semibold text-ink mb-2">
                      Information collected automatically
                    </h3>
                    <ul className="list-disc pl-6 space-y-2 text-slate">
                      <li>
                        <strong>Analytics data:</strong> I use Google Analytics to collect
                        information about how visitors use my website, including pages visited,
                        time spent on site, and referring sources.
                      </li>
                      <li>
                        <strong>Device information:</strong> Browser type, operating system, and
                        device type for optimizing your experience.
                      </li>
                      <li>
                        <strong>Cookies:</strong> Google Analytics uses cookies to distinguish
                        visitors and measure how the site is used.
                      </li>
                      <li>
                        <strong>IP addresses:</strong> Google Analytics and my hosting provider,
                        Vercel, log the IP addresses of visitors as part of providing their
                        services.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* How I use data */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  How I use your information
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-slate">
                  <li>
                    To provide access to publications and downloadable resources you request
                  </li>
                  <li>To send occasional updates about new AI insights and publications</li>
                  <li>To respond to your inquiries and provide customer support</li>
                  <li>To improve my website and services based on usage patterns</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </section>

              {/* Third Party Services */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  Third-party services
                </h2>
                <p className="text-slate">
                  I use the following third-party services to operate my website:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate">
                  <li>
                    <strong>Buttondown:</strong> Email newsletter service for storing subscriber
                    email addresses and sending updates. View their{' '}
                    <a
                      href="https://buttondown.com/legal/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      privacy policy
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Google Analytics:</strong> Website analytics service. View their{' '}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      privacy policy
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Vercel:</strong> Website hosting service. View their{' '}
                    <a
                      href="https://vercel.com/legal/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      privacy policy
                    </a>
                    .
                  </li>
                </ul>
              </section>

              {/* GDPR Rights */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  Your rights (GDPR)
                </h2>
                <p className="text-slate">
                  If you are located in the European Economic Area (EEA) or UK, you have the
                  following rights regarding your personal data:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate">
                  <li>
                    <strong>Right to access:</strong> Request a copy of the personal data I hold
                    about you.
                  </li>
                  <li>
                    <strong>Right to rectification:</strong> Request correction of inaccurate
                    personal data.
                  </li>
                  <li>
                    <strong>Right to erasure:</strong> Request deletion of your personal data
                    (&quot;right to be forgotten&quot;).
                  </li>
                  <li>
                    <strong>Right to restrict processing:</strong> Request that I limit how I use
                    your data.
                  </li>
                  <li>
                    <strong>Right to data portability:</strong> Request your data in a
                    machine-readable format.
                  </li>
                  <li>
                    <strong>Right to withdraw consent:</strong> Withdraw your consent at any time
                    where I rely on consent to process your data.
                  </li>
                </ul>
                <p className="text-slate">
                  To exercise any of these rights, please email me at{' '}
                  <a
                    href="mailto:cory@advientadvisors.com"
                    className="link"
                  >
                    cory@advientadvisors.com
                  </a>
                  .
                </p>
              </section>

              {/* CAN-SPAM Compliance */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  Email communications (CAN-SPAM compliance)
                </h2>
                <p className="text-slate">
                  I comply with the CAN-SPAM Act. When you subscribe to my email list:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate">
                  <li>Every email includes a clear unsubscribe link</li>
                  <li>Unsubscribe requests are honored within 10 business days</li>
                  <li>I will never sell or rent your email address to third parties</li>
                  <li>My emails include my physical mailing address</li>
                </ul>
              </section>

              {/* Data retention */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  Data retention
                </h2>
                <p className="text-slate">
                  I retain your email address for as long as you remain subscribed to my mailing
                  list. If you unsubscribe, your email will be removed from my active list within
                  10 business days. Analytics data is retained according to my Google Analytics data
                  retention settings.
                </p>
              </section>

              {/* Security */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  Data security
                </h2>
                <p className="text-slate">
                  I implement appropriate technical and organizational measures to protect your
                  personal data against unauthorized access, alteration, disclosure, or destruction.
                  This includes using HTTPS encryption for all data transmission and working only
                  with reputable third-party service providers.
                </p>
              </section>

              {/* Contact */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  Contact
                </h2>
                <p className="text-slate">
                  If you have any questions about this Privacy Policy or wish to exercise your data
                  rights, please contact me:
                </p>
                <div className="text-slate">
                  <p>
                    <strong className="text-ink">Advient Advisors LLC</strong>
                  </p>
                  <p>Dr. Cory Kidd</p>
                  <p>Berkeley, CA 94702</p>
                  <p>
                    Email:{' '}
                    <a
                      href="mailto:cory@advientadvisors.com"
                      className="link"
                    >
                      cory@advientadvisors.com
                    </a>
                  </p>
                </div>
              </section>

              {/* Changes */}
              <section>
                <h2 className="font-display font-semibold text-[24px] leading-[1.2] text-ink pt-3 mb-4 border-t-2 border-ink">
                  Changes to this policy
                </h2>
                <p className="text-slate">
                  I may update this Privacy Policy from time to time. Any changes will be posted on
                  this page with an updated &quot;Last updated&quot; date. I encourage you to
                  review this Privacy Policy periodically.
                </p>
              </section>

              {/* Back Link */}
              <div className="pt-6 border-t border-rule-hair font-ui text-web-ui">
                <Link href="/" className="link">
                  Back to the homepage
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
