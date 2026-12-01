// Icone a tratto del walkthrough e del canvas "Pagine interne" (stile lucide, disegnate inline).
type P = { size?: number; className?: string; stroke?: string; width?: number };

function Svg({ size = 18, className = "r-ico", stroke = "currentColor", width = 2.2, children }: P & { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

export const IArrow = (p: P) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const IBack = (p: P) => <Svg {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></Svg>;
export const IExternal = (p: P) => (
  <Svg {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></Svg>
);
export const IPhone = (p: P) => (
  <Svg width={2} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </Svg>
);
export const IBurger = (p: P) => <Svg size={20} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>;
export const IClose = (p: P) => <Svg size={20} width={2.4} {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>;
export const ICheck = (p: P) => <Svg size={34} width={2.4} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>;
export const IMail = (p: P) => <Svg {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 6L2 7" /></Svg>;

// Card dei servizi
export const IPlan = (p: P) => (
  <Svg size={112} width={1.2} {...p}>
    <path d="M9 3h6v3H9z" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M8 12l2.5 2.5L16 9" />
  </Svg>
);
export const ISeal = (p: P) => (
  <Svg size={112} width={1.2} {...p}>
    <circle cx="12" cy="9" r="6" />
    <path d="M9 14.5L7.5 22l4.5-2.5 4.5 2.5-1.5-7.5" />
    <path d="M9.5 9l1.8 1.8L14.8 7.3" />
  </Svg>
);

// Pagine interne
export const IStethoscope = (p: P) => (
  <Svg size={26} width={1.9} {...p}>
    <path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
    <path d="M8 15a6 6 0 0 0 12 0v-3" />
    <circle cx="20" cy="10" r="2" />
  </Svg>
);
export const IHeartPulse = (p: P) => (
  <Svg size={26} width={1.9} {...p}>
    <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" />
    <path d="M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3" />
  </Svg>
);
export const IWalk = (p: P) => (
  <Svg size={26} width={1.9} {...p}>
    <circle cx="13" cy="4" r="2" />
    <path d="M9 21l2-6 3 3v3" />
    <path d="M6 12l3-4 4 1 3 3 3 1" />
    <path d="M11 15l-1-6" />
  </Svg>
);
export const ITalk = (p: P) => (
  <Svg size={26} width={1.9} {...p}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
    <path d="M15.8 9.2a2.5 2.5 0 0 0-3.5 0l-.3.4-.4-.3a2.4 2.4 0 1 0-3.2 3.6l3.6 3.5 3.6-3.5c1.2-1.2 1.1-2.7.2-3.7" />
  </Svg>
);
export const IUtensils = (p: P) => (
  <Svg size={28} width={1.9} stroke="#0D7045" {...p}>
    <path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7" />
  </Svg>
);
export const IShirt = (p: P) => (
  <Svg size={28} width={1.9} stroke="#0D7045" {...p}>
    <path d="M20.4 3.5L16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.2a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.4-2.2z" />
  </Svg>
);
export const IScissors = (p: P) => (
  <Svg size={28} width={1.9} stroke="#0D7045" {...p}>
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12" />
  </Svg>
);
export const IUsers = (p: P) => (
  <Svg size={28} width={1.9} stroke="#0D7045" {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
  </Svg>
);
export const IDoc = (p: P) => (
  <Svg size={30} width={1.9} {...p}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M8 13h8M8 17h5" />
  </Svg>
);
export const ISealSmall = (p: P) => (
  <Svg size={56} width={1.5} stroke="#9EDDB6" {...p}>
    <circle cx="12" cy="9" r="6" />
    <path d="M9 14.5L7.5 22l4.5-2.5 4.5 2.5-1.5-7.5" />
    <path d="M9.5 9l1.8 1.8L14.8 7.3" />
  </Svg>
);

/** Segnaposto sulla mappa */
export function Pin({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 46 58" className={className}>
      <path d="M23 2C11.4 2 2 11.2 2 22.6 2 38 23 56 23 56s21-18 21-33.4C44 11.2 34.6 2 23 2z" fill="#0D7045" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="23" cy="22" r="7.5" fill="#FFFFFF" />
    </svg>
  );
}
