import { useState } from 'react';
import Reveal from './Reveal';
import RingMark from './RingMark';
import { Check, Phone, PhoneOff, AlertTriangle } from './icons';

const PARENT_POINTS = [
  'A warm voice, not a monitor. Conversations, not interrogations.',
  'Nothing to charge, install, wear, or remember.',
  'They choose the time of day, and what gets shared.',
  'Someone to tell about the garden, the grandkids, the day.',
];

const FAMILY_POINTS = [
  'Know they’re okay before you even ask.',
  'Catch the slow changes a weekly phone call hides.',
  'Stop interrogating. Start connecting.',
  'One shared place to keep siblings aligned — no group-text chaos.',
];

function Bullet({ children }) {
  return (
    <li className="flex items-start gap-3 text-[15px] text-body-strong">
      <span className="shrink-0 mt-0.5 w-6 h-6 rounded-pill bg-coral/15 grid place-items-center text-coral">
        <Check size={14} strokeWidth={2.4} />
      </span>
      {children}
    </li>
  );
}

export default function TwoPeople() {
  const [view, setView] = useState('parent');
  const isParent = view === 'parent';

  return (
    <section id="two-people" className="bg-surface-soft border-y border-hairline">
      <div className="mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-24">
        <Reveal className="max-w-2xl">
          <span className="eyebrow text-coral">Built for two people</span>
          <h2 className="display-lg text-ink mt-4">
            The person who pays and the person who picks up are rarely the same.
          </h2>
          <p className="text-[17px] leading-relaxed text-body mt-5">
            A family member buys WellRing for peace of mind. A parent lives with it every morning. Those two
            people want very different things — so we built for both, on purpose.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div className="inline-flex p-1 rounded-pill bg-surface-strong border border-hairline" role="tablist" aria-label="Audience">
            {[
              { id: 'parent', label: 'For your parent' },
              { id: 'family', label: 'For the family' },
            ].map((t) => {
              const active = view === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setView(t.id)}
                  className={`px-5 py-2 rounded-pill text-[14px] font-medium transition-colors ${
                    active ? 'bg-canvas text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center">
          {isParent ? (
            <>
              <Reveal key="parent-copy">
                <p className="display-md text-ink">“It’s just a phone call.”</p>
                <p className="text-[16px] leading-relaxed text-body mt-4 max-w-md">
                  WellRing should feel like a friend who checks in — not a device that watches. Independence stays
                  exactly where it belongs: with them.
                </p>
                <ul className="mt-6 space-y-3.5">
                  {PARENT_POINTS.map((p) => (
                    <Bullet key={p}>{p}</Bullet>
                  ))}
                </ul>
              </Reveal>
              <Reveal key="parent-art" delay={80} className="rounded-xl bg-surface-card border border-hairline p-8 sm:p-10">
                <div className="mx-auto max-w-xs rounded-xl bg-canvas border border-hairline p-7 text-center">
                  <p className="eyebrow text-muted-soft">Incoming call · 8:00 AM</p>
                  <div className="mx-auto mt-5 w-16 h-16 rounded-pill bg-coral/15 grid place-items-center">
                    <RingMark size={30} />
                  </div>
                  <p className="font-display text-[22px] text-ink mt-4">WellRing</p>
                  <p className="text-[14px] text-muted mt-1">Your morning check-in</p>
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="w-12 h-12 rounded-pill bg-success grid place-items-center text-white">
                      <Phone size={20} fill="currentColor" strokeWidth={0} />
                    </span>
                    <span className="w-12 h-12 rounded-pill bg-surface-card border border-hairline grid place-items-center text-error">
                      <PhoneOff size={20} />
                    </span>
                  </div>
                </div>
              </Reveal>
            </>
          ) : (
            <>
              <Reveal key="family-copy">
                <p className="display-md text-ink">Peace of mind, without the hovering.</p>
                <p className="text-[16px] leading-relaxed text-body mt-4 max-w-md">
                  You can’t call five times a day, and you shouldn’t have to. WellRing gives you the signal you’re
                  straining to hear — so your own calls can be about love, not logistics.
                </p>
                <ul className="mt-6 space-y-3.5">
                  {FAMILY_POINTS.map((p) => (
                    <Bullet key={p}>{p}</Bullet>
                  ))}
                </ul>
              </Reveal>
              <Reveal key="family-art" delay={80} className="rounded-xl bg-surface-card border border-hairline p-8 sm:p-10">
                <div className="space-y-3">
                  <div className="rounded-lg bg-canvas border border-hairline p-4 flex items-start gap-3">
                    <span className="shrink-0 w-9 h-9 rounded-md bg-coral/15 grid place-items-center">
                      <RingMark size={18} />
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-ink">Mom’s morning check-in</p>
                      <p className="text-[13px] leading-relaxed text-body mt-0.5">
                        Good call today — chatty, ate well, looking forward to bridge club. All steady.{' '}
                        <span className="text-success font-medium">Nothing to do.</span>
                      </p>
                      <p className="text-[12px] text-muted-soft mt-1.5">Today · 8:09 AM</p>
                    </div>
                  </div>
                  <div className="rounded-lg bg-canvas border border-hairline p-4 flex items-start gap-3">
                    <span className="shrink-0 w-9 h-9 rounded-md bg-amber/15 grid place-items-center text-amber">
                      <AlertTriangle size={18} strokeWidth={2.2} />
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-ink">A conversation worth having</p>
                      <p className="text-[13px] leading-relaxed text-body mt-0.5">
                        Sleep has been off three mornings running, and her hip came up for the first time. Might be
                        worth a gentle ask this weekend.
                      </p>
                      <p className="text-[12px] text-muted-soft mt-1.5">Weekly pattern · flagged</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
