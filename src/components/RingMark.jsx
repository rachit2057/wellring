// WellRing mark: concentric "ring" arcs around a coral dot
// (a phone ring + a ring of care). Original glyph — not the Anthropic spike.
export default function RingMark({ size = 26, stroke = '#141413' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <circle cx="13" cy="13" r="3" fill="#cc785c" />
      <path
        d="M13 5.5a7.5 7.5 0 0 1 7.5 7.5M13 2a11 11 0 0 1 11 11"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M13 20.5A7.5 7.5 0 0 1 5.5 13M13 24A11 11 0 0 1 2 13"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
