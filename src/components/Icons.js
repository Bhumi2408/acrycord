const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export const ArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronDown = (p) => (
  <svg {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Sun = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const CloudRain = (p) => (
  <svg {...base} {...p}>
    <path d="M7 15a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 7.5a3.75 3.75 0 0 1 .5 7.47" />
    <path d="M8 18l-1 2M12 18l-1 2M16 18l-1 2" />
  </svg>
);

export const Layers = (p) => (
  <svg {...base} {...p}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
  </svg>
);

export const Droplet = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />
    <path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" />
  </svg>
);

export const ShieldCheck = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
    <path d="m8.75 12 2.25 2.25 4.25-4.5" />
  </svg>
);

export const Spool = (p) => (
  <svg {...base} {...p}>
    <rect x="6" y="3" width="12" height="3" rx="1.5" />
    <rect x="6" y="18" width="12" height="3" rx="1.5" />
    <path d="M7.5 6v12M16.5 6v12M7.5 9l9-1M7.5 12l9-1M7.5 15l9-1M7.5 18l9-1" />
  </svg>
);

export const SunCloud = (p) => (
  <svg {...base} {...p}>
    <path d="M12 2v2M5.6 4.6l1.4 1.4M18.4 4.6 17 6M3 11h2M19 11h2" />
    <path d="M8.2 11a4 4 0 0 1 7.6 0" />
    <path d="M7 20a3.5 3.5 0 0 1-.4-6.98 5 5 0 0 1 9.6.48A3.25 3.25 0 0 1 17 20H7Z" />
  </svg>
);

export const Palette = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.75-.9 1.75-1.75 0-.45-.17-.83-.45-1.13-.28-.3-.45-.68-.45-1.12 0-.97.78-1.75 1.75-1.75h2.1A4.3 4.3 0 0 0 21 11c0-4.4-4-8-9-8Z" />
    <circle cx="7.5" cy="11.5" r="1" />
    <circle cx="10" cy="7.5" r="1" />
    <circle cx="14.5" cy="7.5" r="1" />
    <circle cx="17" cy="11" r="1" />
  </svg>
);
