const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

/* ----------------------------- applications ---------------------------- */

export const ChairIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M6 4v10M6 9h11M17 9v5M5 14h13M7 14l-1 6M16 14l1 6M6 17h11" />
  </svg>
);

export const DiningIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 6h18M5 6l-1.5 14M19 6l1.5 14M9 6v4h6V6" />
  </svg>
);

export const SofaIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M5 10V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2" />
    <path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4Z" />
    <path d="M6 18v2M18 18v2" />
  </svg>
);

export const PatioIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v18M3.5 9 12 4l8.5 5H3.5Z" />
    <path d="M5 21v-5h4l1 5M19 21v-5h-4l-1 5M8 21h8" />
  </svg>
);

/* -------------------------------- contact ------------------------------- */

export const PinIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

export const PhoneIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M5 3h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 5.1 5.1l1.4-2.3L19 13.5V17a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </svg>
);

export const MailIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6 8.5 7 8.5-7M3.5 18l6-5.5M20.5 18l-6-5.5" />
  </svg>
);

export const WhatsAppIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-.9.8a5 5 0 0 1-2.3-2.3l.8-.9-1-2L9.5 8Z" />
  </svg>
);

export const ChevronRight = (p) => (
  <svg {...base} {...p}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const TargetIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" />
    <path d="m13.5 10.5 6-6M17 3.5l2.5 1 1 2.5" />
  </svg>
);

export const HandshakeIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M2.5 11 6 7.5l3 1 3-2 3.5 1.5L21.5 11" />
    <path d="m6 7.5-3.5 6L7 18l1.5-1.5M21.5 11 17 16.5l-2-1.5" />
    <path d="m9.5 12 3 3M8 13.5l3 3M11 10.5l3.5 3.5a1.4 1.4 0 0 1-2 2" />
  </svg>
);

export const CheckCircleIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.3 2.7 2.7L16.2 9.4" />
  </svg>
);

export const RopeTwistIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M2 15c3-6 5-6 7 0s4 6 7 0 4-6 6 0" />
    <path d="M2 9c3 6 5 6 7 0s4-6 7 0 4 6 6 0" opacity="0.55" />
  </svg>
);

export const SendIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z" />
  </svg>
);
