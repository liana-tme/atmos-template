/*
 * Icon: small line icons on a 24 × 24 grid, 1.5 lines with round ends, in the current text colour.
 * Size comes from className (e.g. size-icon). New icons: lines only, same grid and line.
 * Some icons are based on Lucide (ISC license); its license text is in LICENSES.md next to this file.
 */
const paths = {
  // a stack of data: a cylinder with a ring around its middle
  database: (
    <>
      <ellipse cx="12" cy="7" rx="8" ry="3.5" />
      <path d="M4 7v5c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5V7" />
      <path d="M4 12v5c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5v-5" />
    </>
  ),
  // a line chart: two axes and a rising, dipping line
  "chart-line": (
    <>
      <path d="M3.5 4v15.5H21" />
      <path d="m3.5 15 5.5-5 5 4 6.5-6" />
    </>
  ),
  // a gauge: a half dial on a base with its needle
  gauge: (
    <>
      <path d="M3 17a9 9 0 0 1 18 0v1H3z" />
      <path d="m12 14 4-5" />
      <path d="M7 12.5 8 13.4M12 8v1.3" />
    </>
  ),
  /* ---- small interface icons (app window mockup) ---- */
  // a battery, nearly empty
  "battery-low": (
    <>
      <rect x="2.5" y="7" width="17" height="10" rx="2" />
      <path d="M22 11v2M6 10.5v3" />
    </>
  ),
  // wireless signal: three arcs over a dot
  wifi: (
    <>
      <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0" />
      <path d="M12 19.5h.01" />
    </>
  ),
  // a magnifying glass
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  // a page split into a header and two panes
  layout: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
      <path d="M3.5 9.5h17M9.5 9.5v10" />
    </>
  ),
  // a heartbeat line
  pulse: <path d="M2.5 12h4l2.5-6 5 12 2.5-6h5" />,
  // a rising line with an arrow
  "chart-line-up": (
    <>
      <path d="M3.5 4v15.5H21" />
      <path d="m6.5 15 4.5-4.5 3 3 6-6M16 7.5h4v4" />
    </>
  ),
  // a page with a folded corner and lines of text
  "file-text": (
    <>
      <path d="M14 3.5H6.5a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V8z" />
      <path d="M14 3.5V8h4.5M9 12.5h6M9 16h6" />
    </>
  ),
  // one four-pointed spark
  sparkle: <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" />,
  // a cog
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
      <circle cx="12" cy="12" r="6.5" />
    </>
  ),
  // a light bulb
  lightbulb: (
    <>
      <path d="M9 17.5h6M10 21h4" />
      <path d="M9 17.5c0-2.5-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5.5-3 8" />
    </>
  ),
  // a paper clip
  paperclip: <path d="m20 11.5-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15 6.9" />,
  // a data stack with a turning arrow (restore)
  "database-backup": (
    <>
      <ellipse cx="11" cy="6" rx="7" ry="3" />
      <path d="M4 6v12c0 1.7 3.1 3 7 3M18 6v4M4 12c0 1.7 3.1 3 7 3" />
      <path d="M21 17.5a3.5 3.5 0 1 1-1-2.5M21 13.5V15h-1.5" />
    </>
  ),
  // a big spark with a small one
  sparkles: (
    <>
      <path d="M10 4c.5 4 2 5.5 6 6-4 .5-5.5 2-6 6-.5-4-2-5.5-6-6 4-.5 5.5-2 6-6z" />
      <path d="M18 14.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5z" />
    </>
  ),
  // an arrow pointing up
  "arrow-up": <path d="M12 19.5v-15M5.5 11 12 4.5l6.5 6.5" />,
  /* ---- feature list icons ---- */
  // two people, one behind the other
  users: (
    <>
      <circle cx="10" cy="8" r="5" />
      <path d="M2 21a8 8 0 0 1 16 0" />
      <path d="M16.5 3.3a5 5 0 0 1 0 9.4M22 21a8 8 0 0 0-4-6.9" />
    </>
  ),
  // a cloud with an exclamation mark under it
  "cloud-alert": (
    <>
      <path d="M17 18h.5a4.5 4.5 0 0 0 0-9h-1.8A7 7 0 1 0 4 15.3" />
      <path d="M12 12v4M12 20h.01" />
    </>
  ),
  // a round speech bubble with three dots
  "message-more": (
    <>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
      <path d="M8 12h.01M12 12h.01M16 12h.01" />
    </>
  ),
  // a tick leaving an open circle
  "circle-check": (
    <>
      <path d="M21.8 10A10 10 0 1 1 17 3.3" />
      <path d="m9 11 3 3L22 4" />
    </>
  ),
  // a ringing bell
  "bell-ring": (
    <>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0M22 8c0-2.3-.8-4.3-2-6M4 2C2.8 3.7 2 5.7 2 8" />
    </>
  ),
  // a stop-sign shape with an exclamation mark
  "octagon-alert": (
    <>
      <path d="M8.7 2h6.6L22 8.7v6.6L15.3 22H8.7L2 15.3V8.7z" />
      <path d="M12 8v4M12 16h.01" />
    </>
  ),
  /* ---- small interface icons (feature pictures) ---- */
  // an arrow pointing right
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  // an arrow pointing up and right
  "arrow-up-right": <path d="M7 17 17 7M7 7h10v10" />,
  // a tick
  check: <path d="M20 6 9 17l-5-5" />,
  // a plus
  plus: <path d="M12 5v14M5 12h14" />,
  // a cross
  close: <path d="M18 6 6 18M6 6l12 12" />,
  // a map pin over a folded map
  "map-pinned": (
    <>
      <path d="M18 8c0 4.5-6 9-6 9s-6-4.5-6-9a6 6 0 0 1 12 0" />
      <circle cx="12" cy="8" r="2" />
      <path d="M8.7 15 3.5 16.5v5l5.3-1.8 6.4 1.8 5.3-1.8v-5L17.3 15" />
    </>
  ),
  // a clipboard with a short list
  "clipboard-list": (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
    </>
  ),
  // an eye inside four corner marks
  "scan-eye": (
    <>
      <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
      <circle cx="12" cy="12" r="1" />
      <path d="M18.9 12.3a1 1 0 0 0 0-.6 7.5 7.5 0 0 0-13.8 0 1 1 0 0 0 0 .6 7.5 7.5 0 0 0 13.8 0" />
    </>
  ),
  // a calendar with a tick in its corner
  "calendar-check": (
    <>
      <path d="M8 2v4M16 2v4M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8M3 10h18" />
      <path d="m16 20 2 2 4-4" />
    </>
  ),
  // an exclamation mark in a circle
  "circle-alert": (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </>
  ),
  /* ---- capability icons ---- */
  // three stacked sheets
  layers: (
    <>
      <path d="M12.8 2.2a2 2 0 0 0-1.6 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0l8.6-3.9a1 1 0 0 0 0-1.8z" />
      <path d="m2 12 9.2 4.2a2 2 0 0 0 1.6 0L22 12M2 17l9.2 4.2a2 2 0 0 0 1.6 0L22 17" />
    </>
  ),
  // a brain seen from above, split in two halves
  brain: (
    <>
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M12 5v13M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
    </>
  ),
  // a screen with a phone beside it
  "monitor-phone": (
    <>
      <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8M10 19v-3.96M7 19h5" />
      <rect x="16" y="12" width="6" height="10" rx="2" />
      <path d="M19 18h.01" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  );
}
