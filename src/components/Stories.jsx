import Reveal from './Reveal';

const STORIES = [
  {
    quote:
      '“I used to call Dad and we’d both pretend everything was fine. Now I already know how his week went — so I can just be his daughter again.”',
    initial: 'R',
    name: 'Renée K.',
    detail: 'Daughter · two time zones away',
  },
  {
    quote:
      '“I didn’t want one more gadget. But it’s just a nice call in the morning, and it’s gotten my kids to stop hovering. That’s the part I like.”',
    initial: 'H',
    name: 'Harold M.',
    detail: '81 · still mows his own lawn',
  },
];

export default function Stories() {
  return (
    <section id="stories" className="bg-surface-soft border-y border-hairline">
      <div className="mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-24">
        <Reveal className="max-w-2xl mb-12">
          <span className="eyebrow text-coral">Two voices</span>
          <h2 className="display-lg text-ink mt-4">The same call, from both ends of the line.</h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          {STORIES.map((s, i) => (
            <Reveal as="figure" key={s.name} delay={i * 80} className="rounded-lg bg-canvas border border-hairline p-8">
              <blockquote className="font-display text-[24px] leading-snug text-ink">{s.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-pill bg-surface-strong grid place-items-center font-display text-[16px] text-ink">
                  {s.initial}
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-ink">{s.name}</p>
                  <p className="text-[13px] text-muted">{s.detail}</p>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
