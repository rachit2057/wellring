import Reveal from './Reveal';
import { Phone, Activity, FileText } from './icons';

const STEPS = [
  {
    icon: Phone,
    step: 'Step one',
    title: 'A call that feels like a call',
    body: 'Every morning at a time they choose, WellRing rings. A warm, unhurried voice asks how they slept, whether anything hurts, what they ate, and what’s on for the day. No buttons. No app. No learning curve.',
  },
  {
    icon: Activity,
    step: 'Step two',
    title: 'Listening for what changes',
    body: 'One answer is just a morning. WellRing follows the pattern across days — sleep, appetite, pain, mood, plans — and knows the difference between a rough night and a real trend.',
  },
  {
    icon: FileText,
    step: 'Step three',
    title: 'A summary you can act on',
    body: 'Each day, a short note in plain language. Each week, the shape of things. And when something’s worth a real conversation, a gentle flag — never a blaring alarm.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-24">
      <Reveal className="max-w-2xl mb-12">
        <span className="eyebrow text-coral">How it works</span>
        <h2 className="display-lg text-ink mt-4">A morning call, a listening ear, a clear note.</h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.title} delay={i * 80} className="rounded-lg bg-surface-card p-8">
              <div className="w-11 h-11 rounded-md bg-canvas border border-hairline grid place-items-center text-coral">
                <Icon size={22} />
              </div>
              <p className="eyebrow text-muted-soft mt-6">{s.step}</p>
              <h3 className="font-display text-[22px] text-ink mt-1.5">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-body mt-3">{s.body}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
