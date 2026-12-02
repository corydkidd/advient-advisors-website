import Section from './Section';

export default function Background() {
  return (
    <Section id="background" title="Background">
      <div className="split">
        <div className="split-main space-y-6 text-web-body text-ink">
          <p>
            For 25 years I&apos;ve studied how people come to trust and rely on machines,
            starting at the MIT Media Lab well before AI was a boardroom topic. My Ph.D. there
            was in human-robot interaction, and the research has been cited about 7,400
            times.
          </p>
          <p>
            In 2014 I founded Catalia Health. Its robot, Mabu, helped patients manage their
            care at home. Pharmaceutical companies including Pfizer deployed it, and it was
            integrated with major pharmacy chains. Over ten years I took the product from
            R&amp;D through clinical validation to commercial deployment. The company raised
            more than $10M in VC and PE funding along the way, and its AI conversation system
            is covered by 3 US patents.
          </p>
        </div>
        <div className="split-aside">
          <p className="font-display font-medium text-[24px] leading-[1.4] tracking-[-0.01em] text-ink">
            My early research found that people trusted a robot in the room more than the
            same robot on a screen. How AI shows up in someone&apos;s day shapes whether they
            rely on it.
          </p>
        </div>
      </div>
    </Section>
  );
}
