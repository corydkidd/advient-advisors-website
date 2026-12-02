// A homepage section: 3px ledger rule, sentence-case head, then content.
export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="frame mt-24 lg:mt-28">
      <div className="border-t-[3px] border-ink pt-8">
        <h2 className="font-display font-semibold text-ink text-[32px] leading-[1.15] tracking-[-0.02em] md:text-[38px] mb-10">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
