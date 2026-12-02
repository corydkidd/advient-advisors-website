import Image from 'next/image';
import Section from './Section';

export default function Background() {
  return (
    <Section id="background" title="Background">
      <div className="split">
        <div className="split-main space-y-6 text-web-body text-ink">
          <p>
            I spent 16 years as founder and CEO of two AI companies, answering to a board and
            to customers in hospitals, pharmacies and pharma. Getting people to use what my
            companies built was how the business survived, so that&apos;s where I start with
            every client.
          </p>
          <p>
            One of them was Catalia Health. Its robot, Mabu, helped patients manage their care
            at home, and pharma companies including Pfizer deployed it. I took it from R&amp;D
            through clinical validation to commercial deployment.
          </p>
          <p>
            My Ph.D. is from the MIT Media Lab, in human-robot interaction. My early research
            found that people trusted a robot in the room more than the same robot on a
            screen. How AI shows up in someone&apos;s day shapes whether they rely on it.
          </p>
        </div>

        {/* A single straight portrait, shown whole: no crop, no filter. */}
        <figure className="split-aside">
          <Image
            src="/images/cory-kidd-headshot.jpg"
            alt="Portrait of Cory Kidd"
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="w-full h-auto"
          />
          <figcaption className="mt-3 font-ui text-web-caption text-slate">
            Cory Kidd, Ph.D. · Principal, Advient Advisors
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
