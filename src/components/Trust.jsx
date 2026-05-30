import Reveal from './Reveal';

const CARDS = [
  {
    title: 'They know it’s WellRing',
    body: 'Every call is introduced. Your parent always knows who’s calling and why — and can decline, reschedule, or stop any time.',
  },
  {
    title: 'They decide what’s shared',
    body: 'The family sees patterns and gentle flags — not a word-for-word transcript of everything said. Privacy and reassurance, together.',
  },
  {
    title: 'Serious words get a human',
    body: 'If a call surfaces something urgent, WellRing escalates to the contacts you choose — and can route to emergency help when it’s warranted.',
  },
];

export default function Trust() {
  return (
    <section className="bg-surface-soft border-y border-hairline">
      <div className="mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-24">
        <Reveal className="max-w-2xl">
          <span className="eyebrow text-coral">Consent, not surveillance</span>
          <h2 className="display-lg text-ink mt-4">The fastest way to lose a parent’s trust is to spy on them.</h2>
          <p className="text-[17px] leading-relaxed text-body mt-5">
            WellRing only works if the person picking up the phone wants to. So consent is built into the
            product, not bolted on as fine print.
          </p>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 80} className="rounded-lg bg-canvas border border-hairline p-7">
              <h3 className="font-display text-[20px] text-ink">{c.title}</h3>
              <p className="text-[15px] leading-relaxed text-body mt-3">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
