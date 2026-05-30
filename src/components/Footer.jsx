import RingMark from './RingMark';

const COLS = [
  {
    title: 'Product',
    links: [
      { href: '#how', label: 'How it works' },
      { href: '#two-people', label: 'Who it’s for' },
      { href: '#digest', label: 'The weekly picture' },
      { href: '#pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '#', label: 'About' },
      { href: '#stories', label: 'Stories' },
      { href: '#', label: 'Careers' },
      { href: '#', label: 'Care Teams' },
    ],
  },
  {
    title: 'Trust',
    links: [
      { href: '#', label: 'Privacy & consent' },
      { href: '#', label: 'Security' },
      { href: '#', label: 'HIPAA' },
      { href: '#', label: 'Contact' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-on-dark-soft">
      <div className="mx-auto max-w-content px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <a href="#top" className="flex items-center gap-2.5 text-on-dark">
              <RingMark size={24} stroke="#faf9f5" />
              <span className="font-display text-[22px] text-on-dark">WellRing</span>
            </a>
            <p className="text-[14px] leading-relaxed mt-4 max-w-xs">
              A warm call every morning. A clear picture every week. The closest thing to an operating manual
              for aging at home.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <p className="text-[13px] font-semibold text-on-dark mb-4">{col.title}</p>
              <ul className="space-y-2.5 text-[14px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-on-dark transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-muted-soft">
          <p>© {year} WellRing, Inc. Not a medical or emergency service.</p>
          <p>Made for the people who answer, and the people who worry.</p>
        </div>
      </div>
    </footer>
  );
}
