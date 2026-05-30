import { useState } from 'react';
import Reveal from './Reveal';

const ROWS = [
  {
    said: '“Oh, I slept fine.”',
    tone: 'amber',
    notice: 'Third morning this week she mentioned waking at 3 AM. A bad night is normal; a pattern is worth a question.',
  },
  {
    said: '“I’m eating, don’t fuss.”',
    tone: 'amber',
    notice: 'Skipped breakfast 4 of the last 7 days. Appetite is trending down — the kind of slow change a weekly call never catches.',
  },
  {
    said: '“Nothing hurts, really.”',
    tone: 'coral',
    notice: 'Mentioned her hip “acting up” twice this week. First time it’s ever come up. Flagged for the family, gently.',
  },
  {
    said: '“I don’t want to be a bother.”',
    tone: 'coral',
    notice: 'Hasn’t left the house in 5 days and the calls are shorter than usual. Connection, not just data.',
  },
];

export default function SilentNegotiation() {
  const [open, setOpen] = useState(() => ROWS.map(() => false));
  const allOpen = open.every(Boolean);

  const toggle = (i) => setOpen((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  const revealAll = () => setOpen(ROWS.map(() => !allOpen));

  return (
    <section id="negotiation" className="bg-surface-soft border-y border-hairline">
      <div className="mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-24">
        <Reveal className="max-w-2xl">
          <span className="eyebrow text-coral">The silent negotiation</span>
          <h2 className="display-lg text-ink mt-4">Two people, each protecting the other from worry.</h2>
          <p className="text-[17px] leading-relaxed text-body mt-5">
            The parent minimizes problems to keep their independence. The family asks surface questions to avoid
            feeling intrusive. Both hang up satisfied — and neither says the thing that would change the care
            plan. The pattern holds, right up until it can’t.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
            <p className="text-[14px] text-muted">Tap a line to hear what WellRing hears underneath it.</p>
            <button
              type="button"
              onClick={revealAll}
              className="text-[14px] font-medium text-coral hover:text-coral-active transition-colors"
            >
              {allOpen ? 'Hide all' : 'Reveal all'}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-hairline rounded-xl overflow-hidden border border-hairline">
            <div className="bg-surface-soft px-6 sm:px-8 pt-7 pb-3">
              <p className="eyebrow text-muted">What the call sounds like</p>
            </div>
            <div className="bg-surface-card px-6 sm:px-8 pt-7 pb-3 hidden md:block">
              <p className="eyebrow text-coral">What WellRing quietly notices</p>
            </div>

            {ROWS.map((row, i) => (
              <RowPair key={i} row={row} open={open[i]} onToggle={() => toggle(i)} />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-7" delay={80}>
          <p className="text-[15px] text-muted max-w-2xl">
            WellRing doesn’t put your parent on the spot or replace your call. It just listens for the drift
            underneath “I’m fine” — and hands you the one thing worth asking about.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function RowPair({ row, open, onToggle }) {
  const dot = row.tone === 'coral' ? 'bg-coral' : 'bg-amber';
  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="bg-surface-soft px-6 sm:px-8 py-5 text-left flex items-center justify-between gap-4 hover:bg-surface-card/60 transition-colors"
      >
        <span className="font-display text-[20px] text-ink leading-snug">{row.said}</span>
        <span
          className={`shrink-0 text-[12px] font-medium px-2.5 py-1 rounded-pill border transition-colors ${
            open ? 'border-hairline text-muted' : 'border-coral/40 text-coral'
          }`}
        >
          {open ? 'Heard' : 'Listen'}
        </span>
      </button>
      <div className="bg-surface-card px-6 sm:px-8 py-5 flex items-start gap-3">
        <span className={`shrink-0 mt-1.5 w-1.5 h-1.5 rounded-pill ${dot}`} />
        <p
          className={`text-[15px] leading-relaxed text-body transition-all duration-500 ${
            open ? 'opacity-100 blur-0' : 'opacity-50 blur-[5px] select-none'
          }`}
        >
          {row.notice}
        </p>
      </div>
    </>
  );
}
