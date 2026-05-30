import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { Check, Play, Replay, AlertTriangle } from './icons';

const SCRIPT = [
  { who: 'wr', text: 'Good morning, Margaret. How did you sleep last night?' },
  { who: 'm', text: 'Oh, fine I suppose. Up a bit early again. Nothing to fuss over.' },
  { who: 'wr', text: 'That’s alright. Did your hip bother you getting up?' },
  { who: 'm', text: 'A little, maybe. I’ll be fine once I get moving.' },
  { who: 'wr', text: 'Anything nice planned today?' },
  { who: 'm', text: 'Bridge club this afternoon, if the weather holds.' },
];

const TRUST = ['Consent-first by design', 'HIPAA-aware data handling', 'No wearables, no installs', 'Works on any landline or cell'];

function Bubble({ msg }) {
  const isParent = msg.who === 'm';
  return (
    <div className={`flex gap-3 ${isParent ? 'flex-row-reverse' : ''}`}>
      <span
        className={`shrink-0 w-7 h-7 rounded-pill grid place-items-center text-[11px] font-semibold ${
          isParent ? 'bg-coral/20 text-coral' : 'bg-dark-elevated text-on-dark-soft'
        }`}
      >
        {isParent ? 'M' : 'WR'}
      </span>
      <p
        className={`text-[14px] leading-relaxed px-3.5 py-2.5 rounded-lg ${
          isParent
            ? 'bg-dark-elevated text-on-dark rounded-tr-sm'
            : 'bg-dark-soft text-on-dark/90 rounded-tl-sm'
        }`}
      >
        {msg.text}
      </p>
    </div>
  );
}

export default function Hero() {
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(SCRIPT.length); // idle shows the full call

  useEffect(() => {
    if (!playing) return undefined;
    if (step < SCRIPT.length) {
      const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 350 : 1050);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPlaying(false), 700); // settle, then return to idle
    return () => clearTimeout(t);
  }, [playing, step]);

  const play = () => {
    if (playing) return;
    setStep(0);
    setPlaying(true);
  };

  const visible = playing ? SCRIPT.slice(0, step) : SCRIPT;
  const summaryShown = playing ? step >= SCRIPT.length : true;
  const typing = playing && step < SCRIPT.length;

  return (
    <section className="mx-auto max-w-content px-5 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        {/* Left: words */}
        <Reveal>
          <span className="eyebrow text-coral">Daily check-in calls &middot; aging at home</span>
          <h1 className="display-xl text-ink mt-5">
            Between &ldquo;I&rsquo;m fine&rdquo; and an emergency, there are a hundred quiet mornings.
          </h1>
          <p className="text-[18px] sm:text-[19px] leading-relaxed text-body-strong mt-6 max-w-xl">
            WellRing calls your parent every morning with a warm, natural conversation &mdash; then turns what
            they share into a clear picture for the people who love them. So the talk that usually waits for a
            crisis can happen months earlier.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#start"
              className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-coral text-white text-[15px] font-medium hover:bg-coral-active transition-colors"
            >
              Set up a daily call
            </a>
            <a
              href="#digest"
              className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-canvas border border-hairline text-ink text-[15px] font-medium hover:border-muted-soft transition-colors"
            >
              See a sample summary
            </a>
          </div>
          <p className="mt-6 text-[14px] text-muted flex items-center gap-2">
            <span className="text-success">
              <Check size={18} strokeWidth={2.2} />
            </span>
            No app for your parent to learn. They just answer the phone.
          </p>
        </Reveal>

        {/* Right: the signature artifact — one call becomes two views */}
        <Reveal delay={100}>
          <div className="rounded-xl bg-dark p-6 sm:p-7 text-on-dark">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="relative flex w-2.5 h-2.5">
                  <span className="ring-pulse absolute inline-flex h-full w-full rounded-pill bg-teal" />
                  <span className="relative inline-flex rounded-pill h-2.5 w-2.5 bg-teal" />
                </span>
                <span className="text-[13px] font-medium text-on-dark-soft">
                  {typing ? 'On the call…' : 'Today’s call · 8:02 AM · 6 min'}
                </span>
              </div>
              <button
                type="button"
                onClick={play}
                disabled={playing}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1 rounded-pill bg-dark-elevated text-on-dark hover:text-white disabled:opacity-60 transition-colors"
              >
                {playing ? <Replay size={13} /> : <Play size={11} />}
                {playing ? 'Playing' : 'Play the call'}
              </button>
            </div>

            <div className="mt-6 space-y-3.5 min-h-[210px]">
              {visible.map((m, i) => (
                <Bubble key={i} msg={m} />
              ))}
              {typing && (
                <div className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-pill bg-dark-elevated grid place-items-center text-[11px] font-semibold text-on-dark-soft">
                    {SCRIPT[step]?.who === 'm' ? 'M' : 'WR'}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3.5 py-3 rounded-lg bg-dark-soft">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="typing-dot w-1.5 h-1.5 rounded-pill bg-on-dark-soft"
                        style={{ animationDelay: `${d * 0.18}s` }}
                      />
                    ))}
                  </span>
                </div>
              )}
            </div>

            <div
              className={`mt-6 pt-5 border-t border-white/10 transition-opacity duration-500 ${
                summaryShown ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <p className="eyebrow text-on-dark-soft mb-3">What the family sees</p>
              <div className="rounded-lg bg-dark-elevated p-4">
                <div className="flex items-start gap-3">
                  <span className="shrink-0 mt-0.5 w-6 h-6 rounded-pill bg-amber/20 grid place-items-center text-amber">
                    <AlertTriangle size={14} strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="text-[14px] font-medium text-on-dark">Sleep worth a gentle ask</p>
                    <p className="text-[13px] leading-relaxed text-on-dark-soft mt-1">
                      3rd morning this week she mentioned waking early. Hip came up for the first time. Mood and
                      appetite steady.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-[13px] text-muted">
            One call. Two people. A picture neither would have surfaced alone.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-16 sm:mt-20 pt-8 border-t border-hairline">
        <p className="text-center eyebrow text-muted-soft mb-6">
          Built with families, geriatric nurses, and the people receiving the calls
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[14px] font-medium text-muted">
          {TRUST.map((t, i) => (
            <span key={t} className="flex items-center gap-10">
              {i > 0 && <span className="hidden sm:inline text-hairline -ml-5">&middot;</span>}
              {t}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
