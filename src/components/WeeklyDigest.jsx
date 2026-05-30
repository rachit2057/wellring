import { useState } from 'react';
import Reveal from './Reveal';
import { useInView } from '../hooks/useInView';
import { AlertTriangle, Check } from './icons';

const SIGNALS = [
  {
    id: 'sleep',
    label: 'Sleep',
    status: 'Watch · waking early',
    statusTone: 'amber',
    bars: [80, 70, 45, 40, 38, 65, 72],
    tones: ['teal', 'teal', 'amber', 'amber', 'amber', 'teal', 'teal'],
    note: {
      tone: 'amber',
      title: 'One thing worth a conversation',
      body: 'Sleep slipped midweek and her hip came up twice — both new. Not urgent, but the kind of thing worth raising while it’s still small.',
    },
  },
  {
    id: 'appetite',
    label: 'Appetite',
    status: 'Steady',
    statusTone: 'muted',
    bars: [70, 75, 68, 72, 78, 74, 76],
    tones: ['teal', 'teal', 'teal', 'teal', 'teal', 'teal', 'teal'],
    note: {
      tone: 'teal',
      title: 'Appetite is holding',
      body: 'Three meals most days and no skipped breakfasts this week. A reliable anchor — nothing here needs a nudge.',
    },
  },
  {
    id: 'spirits',
    label: 'Spirits',
    status: 'Bright',
    statusTone: 'teal',
    bars: [60, 72, 80, 78, 85, 82, 88],
    tones: ['teal', 'teal', 'teal', 'teal', 'teal', 'teal', 'teal'],
    note: {
      tone: 'teal',
      title: 'Spirits are up',
      body: 'Longer calls, more plans mentioned, and bridge club came up twice. The kind of week you’d want to hear about, too.',
    },
  },
];

const statusClass = {
  amber: 'text-amber',
  teal: 'text-teal',
  muted: 'text-on-dark-soft',
};

function SignalRow({ signal, active, animate, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`w-full text-left rounded-lg px-3 py-2.5 -mx-3 transition-colors ${
        active ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
      }`}
    >
      <div className="flex items-center justify-between text-[13px] mb-1.5">
        <span className="text-on-dark font-medium">{signal.label}</span>
        <span className={statusClass[signal.statusTone]}>{signal.status}</span>
      </div>
      <div className="flex items-end gap-1.5 h-9">
        {signal.bars.map((h, i) => (
          <span
            key={i}
            className={`flex-1 rounded-xs ${signal.tones[i] === 'amber' ? 'bg-amber/80' : 'bg-teal/70'}`}
            style={{
              height: animate ? `${h}%` : '4%',
              transition: `height 0.7s cubic-bezier(0.2,0.6,0.2,1) ${i * 60}ms`,
            }}
          />
        ))}
      </div>
    </button>
  );
}

export default function WeeklyDigest() {
  const [cardRef, cardIn] = useInView({ threshold: 0.25 });
  const [selected, setSelected] = useState('sleep');
  const active = SIGNALS.find((s) => s.id === selected) ?? SIGNALS[0];
  const noteAmber = active.note.tone === 'amber';

  return (
    <section id="digest" className="mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-24">
      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-center">
        <Reveal>
          <span className="eyebrow text-coral">The weekly picture</span>
          <h2 className="display-lg text-ink mt-4">Aging at home never came with an operating manual.</h2>
          <p className="text-[17px] leading-relaxed text-body mt-5">
            So WellRing builds one, quietly, a morning at a time. The daily calls become trends. The trends
            become a shared view the whole family reads the same way — the closest thing to a manual for the
            most unscripted job there is.
          </p>
          <ul className="mt-7 space-y-3 text-[15px] text-body-strong">
            <li className="flex gap-3"><span className="text-coral">—</span> Five everyday signals, tracked gently over time.</li>
            <li className="flex gap-3"><span className="text-coral">—</span> Plain-language notes, never raw transcripts.</li>
            <li className="flex gap-3"><span className="text-coral">—</span> One flag when it matters, and silence when it doesn’t.</li>
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <div ref={cardRef} className="rounded-xl bg-dark p-6 sm:p-8 text-on-dark">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-display text-[20px] text-on-dark">This week with Margaret</p>
                <p className="text-[13px] text-on-dark-soft mt-0.5">Mar 24 – Mar 30 · 7 of 7 calls completed</p>
              </div>
              <span className="text-[12px] font-medium px-2.5 py-1 rounded-pill bg-teal/15 text-teal">Mostly steady</span>
            </div>

            <p className="text-[12px] text-on-dark-soft mt-4 mb-1">Tap a signal to read its note.</p>
            <div className="space-y-1.5">
              {SIGNALS.map((s) => (
                <SignalRow
                  key={s.id}
                  signal={s}
                  active={s.id === selected}
                  animate={cardIn}
                  onSelect={() => setSelected(s.id)}
                />
              ))}
            </div>

            <div className="mt-6 rounded-lg bg-dark-elevated p-4 flex items-start gap-3">
              <span
                className={`shrink-0 mt-0.5 w-7 h-7 rounded-pill grid place-items-center ${
                  noteAmber ? 'bg-amber/20 text-amber' : 'bg-teal/20 text-teal'
                }`}
              >
                {noteAmber ? <AlertTriangle size={15} strokeWidth={2.2} /> : <Check size={15} strokeWidth={2.4} />}
              </span>
              <div>
                <p className="text-[14px] font-medium text-on-dark">{active.note.title}</p>
                <p className="text-[13px] leading-relaxed text-on-dark-soft mt-1">{active.note.body}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
