// Minimal inline icon set (Lucide-equivalent, 24x24, currentColor stroke).
const Svg = ({ size = 24, fill = 'none', strokeWidth = 1.8, children, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

export const Phone = (p) => (
  <Svg {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </Svg>
);
export const Activity = (p) => (
  <Svg {...p}>
    <path d="M3 12h3l2.5-7 4 14 2.5-7H21" />
  </Svg>
);
export const FileText = (p) => (
  <Svg {...p}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" />
    <path d="M9 13h6M9 17h4" />
  </Svg>
);
export const Check = (p) => (
  <Svg {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Svg>
);
export const AlertTriangle = (p) => (
  <Svg {...p}>
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    <path d="M12 9v4M12 17h.01" />
  </Svg>
);
export const Menu = (p) => (
  <Svg {...p} strokeWidth={2}>
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </Svg>
);
export const X = (p) => (
  <Svg {...p} strokeWidth={2}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </Svg>
);
export const Play = (p) => (
  <Svg {...p} fill="currentColor" strokeWidth={0}>
    <path d="M6 3.5 20 12 6 20.5z" />
  </Svg>
);
export const Replay = (p) => (
  <Svg {...p}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </Svg>
);
export const ArrowRight = (p) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);
export const PhoneOff = (p) => (
  <Svg {...p}>
    <path d="M10.7 13.3a16 16 0 0 1-2.6-3.4L9.4 8.5a2 2 0 0 0 .45-2.1c-.34-.91-.57-1.85-.7-2.81A2 2 0 0 0 7.1 2h-3a2 2 0 0 0-2 2.1 19.8 19.8 0 0 0 2 7.5" />
    <path d="M14.5 14.6a16 16 0 0 0 3.4 2.6c.3.2.7.1 1-.1l1.3-1.3a2 2 0 0 1 2.1-.45c.91.34 1.85.57 2.81.7" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </Svg>
);
