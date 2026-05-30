import { useState } from 'react';
import Reveal from './Reveal';
import { Check, Phone, Replay } from './icons';

const TIMES = ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM'];

export default function CTA() {
  const [name, setName] = useState('');
  const [time, setTime] = useState('8:00 AM');
  const [booked, setBooked] = useState(false);

  const who = name.trim() || 'your parent';

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setBooked(true);
  };

  return (
    <section id="start" className="mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-24">
      <Reveal className="rounded-xl bg-coral text-white px-7 sm:px-14 py-14 sm:py-16 text-center">
        <h2 className="display-lg max-w-2xl mx-auto">Start with tomorrow morning’s call.</h2>
        <p className="text-[17px] leading-relaxed text-white/90 mt-5 max-w-xl mx-auto">
          Set it up in five minutes today. Your parent gets their first warm check-in tomorrow — and you get
          the first picture by the end of the week.
        </p>

        <div className="mt-9 max-w-md mx-auto text-left">
          {!booked ? (
            <form onSubmit={submit} className="rounded-xl bg-canvas text-ink p-5 sm:p-6">
              <label className="block text-[13px] font-medium text-body-strong" htmlFor="cta-name">
                Who are we calling?
              </label>
              <input
                id="cta-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your parent’s first name"
                className="mt-1.5 w-full h-11 px-3.5 rounded-md bg-surface-soft border border-hairline text-[15px] text-ink placeholder:text-muted-soft focus:outline-none focus:border-coral transition-colors"
              />

              <p className="block text-[13px] font-medium text-body-strong mt-4 mb-1.5">Morning call time</p>
              <div className="flex flex-wrap gap-2">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={time === t}
                    onClick={() => setTime(t)}
                    className={`px-3.5 py-2 rounded-pill text-[13px] font-medium border transition-colors ${
                      time === t
                        ? 'bg-coral border-coral text-white'
                        : 'bg-canvas border-hairline text-body hover:border-muted-soft'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-md bg-surface-soft border border-hairline p-3.5 flex items-start gap-2.5">
                <span className="shrink-0 mt-0.5 w-7 h-7 rounded-pill bg-coral/15 grid place-items-center text-coral">
                  <Phone size={15} />
                </span>
                <p className="text-[13px] leading-relaxed text-body">
                  Tomorrow at <span className="font-medium text-ink">{time}</span>, WellRing will call{' '}
                  <span className="font-medium text-ink">{who}</span> for a warm morning check-in.
                </p>
              </div>

              <button
                type="submit"
                disabled={!name.trim()}
                className="mt-5 w-full inline-flex items-center justify-center h-12 px-7 rounded-md bg-coral text-white text-[15px] font-medium hover:bg-coral-active disabled:bg-coral-disabled disabled:text-muted disabled:cursor-not-allowed transition-colors"
              >
                Book the first call
              </button>
            </form>
          ) : (
            <div className="rounded-xl bg-canvas text-ink p-6 sm:p-7 text-center">
              <span className="mx-auto w-12 h-12 rounded-pill bg-success/15 grid place-items-center text-success">
                <Check size={24} strokeWidth={2.4} />
              </span>
              <p className="font-display text-[22px] text-ink mt-4">You’re all set.</p>
              <p className="text-[15px] leading-relaxed text-body mt-2">
                {who}’s first check-in is booked for <span className="font-medium text-ink">tomorrow at {time}</span>.
                You’ll get the first daily note right after.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBooked(false);
                  setName('');
                }}
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-coral hover:text-coral-active transition-colors"
              >
                <Replay size={14} /> Set up another call
              </button>
            </div>
          )}
        </div>

        <p className="text-[13px] text-white/75 mt-6">First week free · No equipment · Cancel anytime</p>
      </Reveal>
    </section>
  );
}
