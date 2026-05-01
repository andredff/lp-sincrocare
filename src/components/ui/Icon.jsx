export function Icon({ name, className = "h-5 w-5", strokeWidth = 1.8 }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const icons = {
    arrow: (
      <svg {...common}>
        <path d="M7 17 17 7" />
        <path d="M9 7h8v8" />
      </svg>
    ),
    smile: (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M8.7 13.4c1.6 2 5 2 6.6 0" />
        <path d="M9 9.5h.1" />
        <path d="M15 9.5h.1" />
      </svg>
    ),
    moon: (
      <svg {...common}>
        <path d="M18 14.5A7 7 0 0 1 9.5 6a7.2 7.2 0 1 0 8.5 8.5Z" />
      </svg>
    ),
    food: (
      <svg {...common}>
        <path d="M7 4v16" />
        <path d="M5 4v5a2 2 0 0 0 4 0V4" />
        <path d="M15 4v16" />
        <path d="M15 4c2.4 1 3.8 3.1 3.8 6.1H15" />
      </svg>
    ),
    school: (
      <svg {...common}>
        <path d="m12 4 8 4.2-8 4.2-8-4.2L12 4Z" />
        <path d="M6.5 10.2V15c1.8 1.5 3.6 2.2 5.5 2.2s3.7-.7 5.5-2.2v-4.8" />
      </svg>
    ),
    calendar: (
      <svg {...common}>
        <rect x="5" y="6" width="14" height="13" rx="2" />
        <path d="M8 4v4" />
        <path d="M16 4v4" />
        <path d="M5 10h14" />
      </svg>
    ),
    activity: (
      <svg {...common}>
        <path d="M4 13h4l2-5 4 9 2-4h4" />
        <rect x="4" y="5" width="16" height="14" rx="3" opacity=".28" />
      </svg>
    ),
    message: (
      <svg {...common}>
        <path d="M5 6h14v9H9l-4 4V6Z" />
        <path d="M8.5 10h7" />
        <path d="M8.5 12.8h4" />
      </svg>
    ),
    clipboard: (
      <svg {...common}>
        <rect x="6" y="5" width="12" height="15" rx="2" />
        <path d="M9 5.5A3 3 0 0 1 12 3a3 3 0 0 1 3 2.5" />
        <path d="M9 10h6" />
        <path d="M9 14h4" />
      </svg>
    ),
    family: (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <circle cx="16" cy="9" r="2.4" />
        <path d="M4.5 19c.5-3 2.2-5 4.5-5s4 2 4.5 5" />
        <path d="M13.7 15.2c2.2.2 3.6 1.6 4.1 3.8" />
      </svg>
    ),
    bars: (
      <svg {...common}>
        <path d="M5 19V9" />
        <path d="M10 19V5" />
        <path d="M15 19v-7" />
        <path d="M20 19V8" />
      </svg>
    ),
    shield: (
      <svg {...common}>
        <path d="M12 3 19 6v5.4c0 4-2.8 7.3-7 8.6-4.2-1.3-7-4.6-7-8.6V6l7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    ),
    brain: (
      <svg {...common}>
        <path d="M9 5.2a3 3 0 0 0-3 3c0 .6.2 1.2.5 1.7A3.7 3.7 0 0 0 6 16.6" />
        <path d="M15 5.2a3 3 0 0 1 3 3c0 .6-.2 1.2-.5 1.7a3.7 3.7 0 0 1 .5 6.7" />
        <path d="M9 5.2c0-1.2 1.3-2.2 3-2.2s3 1 3 2.2V19c0 1.1-1.3 2-3 2s-3-.9-3-2V5.2Z" />
        <path d="M9 12h6" />
      </svg>
    ),
    trend: (
      <svg {...common}>
        <path d="M4 17 9 12l3 3 7-8" />
        <path d="M15 7h4v4" />
      </svg>
    ),
    chat: (
      <svg {...common}>
        <path d="M7 15.5 4 19V6.5A2.5 2.5 0 0 1 6.5 4h8A2.5 2.5 0 0 1 17 6.5v6.5a2.5 2.5 0 0 1-2.5 2.5H7Z" />
        <path d="M17 9h1.5A1.5 1.5 0 0 1 20 10.5V18l-2.5-2.5" />
      </svg>
    ),
    folder: (
      <svg {...common}>
        <path d="M4 7.5h6l1.7 2H20v8A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-10Z" />
        <path d="M4 10h16" />
      </svg>
    ),
    heartHand: (
      <svg {...common}>
        <path d="M17.5 5.5a3 3 0 0 0-4.3 0L12 6.7l-1.2-1.2a3 3 0 1 0-4.3 4.2L12 15l5.5-5.3a3 3 0 0 0 0-4.2Z" />
        <path d="M4 18h5l3 2 4-2h4" />
      </svg>
    ),
    lock: (
      <svg {...common}>
        <rect x="6" y="10" width="12" height="10" rx="2" />
        <path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" />
      </svg>
    ),
    droplet: (
      <svg {...common}>
        <path d="M12 3s6 6.4 6 10.2A6 6 0 0 1 6 13.2C6 9.4 12 3 12 3Z" />
      </svg>
    ),
    leaf: (
      <svg {...common}>
        <path d="M20 5c-7.8.2-12.8 4.3-14 12 7.2-.5 12-4.7 14-12Z" />
        <path d="M6 17c3.7-3.9 7.3-6.1 11-7" />
      </svg>
    ),
    bell: (
      <svg {...common}>
        <path d="M18 16H6l1.2-1.8V10a4.8 4.8 0 0 1 9.6 0v4.2L18 16Z" />
        <path d="M10 19h4" />
      </svg>
    ),
    alert: (
      <svg {...common}>
        <path d="m12 4 9 16H3L12 4Z" />
        <path d="M12 9v5" />
        <path d="M12 17h.1" />
      </svg>
    ),
    mail: (
      <svg {...common}>
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="m5 8 7 5 7-5" />
      </svg>
    ),
    phone: (
      <svg {...common}>
        <path d="M8 4h8l1 3-2.5 1.5a11 11 0 0 0 1 2.2 12 12 0 0 0 1.8 2l2.4-1.4 1.3 2.7c-.8 2-2.4 3.3-4.6 3.8-3.3-.7-6.1-2.6-8.4-5.9C5.7 9.4 4.9 6.7 5.6 4.6L8 4Z" />
      </svg>
    ),
    location: (
      <svg {...common}>
        <path d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2" />
      </svg>
    ),
  };

  return icons[name] || icons.smile;
}
