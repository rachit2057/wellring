import { useState } from 'react';
import RingMark from './RingMark';
import { Menu, X } from './icons';

const LINKS = [
  { href: '#negotiation', label: 'The problem' },
  { href: '#how', label: 'How it works' },
  { href: '#two-people', label: "Who it's for" },
  { href: '#pricing', label: 'Pricing' },
  { href: '#stories', label: 'Stories' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-canvas/90 backdrop-blur border-b border-hairline-soft">
      <nav className="mx-auto max-w-content h-16 px-5 sm:px-8 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 text-ink">
          <RingMark />
          <span className="font-display text-[22px] tracking-[-0.01em] text-ink">WellRing</span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-[14px] font-medium text-body">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#" className="hidden sm:inline-block text-[14px] font-medium text-ink hover:text-coral transition-colors px-2">
            Sign in
          </a>
          <a
            href="#start"
            className="inline-flex items-center justify-center h-10 px-5 rounded-md bg-coral text-white text-[14px] font-medium hover:bg-coral-active transition-colors"
          >
            Set up a daily call
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-hairline text-ink"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-canvas border-b border-hairline">
          <div className="px-5 py-4 flex flex-col text-[16px] font-medium text-ink">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="py-3" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#" className="py-3 text-body" onClick={() => setOpen(false)}>
              Sign in
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
