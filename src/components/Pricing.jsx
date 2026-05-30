import { useState } from 'react';
import Reveal from './Reveal';
import { Check } from './icons';

const TIERS = [
  {
    id: 'one',
    name: 'One Parent',
    blurb: 'For a single loved one and one caregiver.',
    monthly: 39,
    annual: 33,
    features: [
      'One daily check-in call',
      'Daily notes + weekly summary',
      'One family contact',
      'Gentle flags & trend tracking',
    ],
    cta: 'Start a call plan',
    featured: false,
  },
  {
    id: 'family',
    name: 'Family',
    blurb: 'For siblings sharing the watch.',
    monthly: 59,
    annual: 49,
    features: [
      'Everything in One Parent',
      'Up to 5 family contacts',
      'Shared dashboard & history',
      'Escalation routing & emergency contacts',
      'Add a second parent for $25/mo',
    ],
    cta: 'Set up a daily call',
    featured: true,
  },
  {
    id: 'teams',
    name: 'Care Teams',
    blurb: 'For agencies, senior living & care managers.',
    custom: 'Let’s talk',
    features: [
      'Calls across a full caseload',
      'Roll-up dashboards & alerts',
      'EHR & care-plan integrations',
      'BAA, SSO & audit logging',
    ],
    cta: 'Talk to our team',
    featured: false,
  },
];

function Feature({ children, dark }) {
  return (
    <li className="flex gap-2.5">
      <span className="shrink-0 mt-0.5 text-coral">
        <Check size={16} strokeWidth={2.4} />
      </span>
      <span className={dark ? 'text-on-dark/90' : 'text-body'}>{children}</span>
    </li>
  );
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-24">
      <Reveal className="max-w-2xl mb-8">
        <span className="eyebrow text-coral">Pricing</span>
        <h2 className="display-lg text-ink mt-4">Less than one missed problem costs.</h2>
        <p className="text-[17px] leading-relaxed text-body mt-5">
          The family member sets it up and pays. The parent just answers the phone. Cancel anytime — no
          equipment to return.
        </p>
      </Reveal>

      <Reveal className="mb-10">
        <div className="inline-flex items-center gap-3">
          <div className="inline-flex p-1 rounded-pill bg-surface-card border border-hairline" role="group" aria-label="Billing period">
            {[
              { id: 'monthly', label: 'Monthly' },
              { id: 'annual', label: 'Annual' },
            ].map((opt) => {
              const isAnnual = opt.id === 'annual';
              const on = annual === isAnnual;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setAnnual(isAnnual)}
                  className={`px-4 py-1.5 rounded-pill text-[14px] font-medium transition-colors ${
                    on ? 'bg-canvas text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <span
            className={`text-[13px] font-medium transition-colors ${annual ? 'text-coral' : 'text-muted-soft'}`}
          >
            Save ~15%
          </span>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-3 gap-5 items-start">
        {TIERS.map((tier, i) => {
          const dark = tier.featured;
          const price = tier.custom ? null : annual ? tier.annual : tier.monthly;
          return (
            <Reveal
              key={tier.id}
              delay={i * 80}
              className={`rounded-lg p-8 flex flex-col ${
                dark
                  ? 'bg-dark text-on-dark lg:-mt-3 lg:mb-3'
                  : 'bg-canvas border border-hairline'
              }`}
            >
              <div className="flex items-center justify-between">
                <p className={`text-[18px] font-medium ${dark ? 'text-on-dark' : 'text-ink'}`}>{tier.name}</p>
                {dark && (
                  <span className="text-[11px] font-medium tracking-[0.12em] uppercase px-2.5 py-1 rounded-pill bg-coral text-white">
                    Most chosen
                  </span>
                )}
              </div>
              <p className={`text-[14px] mt-1 ${dark ? 'text-on-dark-soft' : 'text-muted'}`}>{tier.blurb}</p>

              <div className="mt-6 min-h-[3.25rem]">
                {tier.custom ? (
                  <p className={`display-sm ${dark ? 'text-on-dark' : 'text-ink'}`}>{tier.custom}</p>
                ) : (
                  <>
                    <p className={`display-sm ${dark ? 'text-on-dark' : 'text-ink'}`}>
                      ${price}
                      <span className={`text-[16px] font-sans ${dark ? 'text-on-dark-soft' : 'text-muted'}`}>/month</span>
                    </p>
                    <p className={`text-[13px] mt-1 ${dark ? 'text-on-dark-soft' : 'text-muted'}`}>
                      {annual ? 'billed annually' : 'billed monthly'}
                    </p>
                  </>
                )}
              </div>

              <ul className="mt-6 space-y-3 text-[15px] flex-1">
                {tier.features.map((f) => (
                  <Feature key={f} dark={dark}>{f}</Feature>
                ))}
              </ul>

              <a
                href="#start"
                className={`mt-8 inline-flex items-center justify-center h-11 px-5 rounded-md text-[14px] font-medium transition-colors ${
                  dark
                    ? 'bg-coral text-white hover:bg-coral-active'
                    : 'bg-canvas border border-hairline text-ink hover:border-muted-soft'
                }`}
              >
                {tier.cta}
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
