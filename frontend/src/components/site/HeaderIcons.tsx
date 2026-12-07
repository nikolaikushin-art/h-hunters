/** Icon set copied from the NK&CO header: one 28x28 grid, 1.9 stroke, round caps. */
const base = {
  width: 25,
  height: 25,
  viewBox: "0 0 28 28",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export const GlobeIcon = () => (
  <svg {...base}>
    <circle cx="14" cy="14" r="9" />
    <ellipse cx="14" cy="14" rx="3.9" ry="9" />
    <path d="M5 14h18" />
  </svg>
);

export const SearchIcon = () => (
  <svg {...base}>
    <circle cx="12.5" cy="12.5" r="7.5" />
    <path d="M18.2 18.2L23.2 23.2" />
  </svg>
);

export const BagIcon = () => (
  <svg {...base}>
    <rect x="5" y="9" width="18" height="14" rx="3.5" />
    <path d="M10 9a4 4 0 0 1 8 0" />
  </svg>
);

export const BurgerIcon = ({ open }: { open: boolean }) => (
  <svg className="hh-burger-svg" width="30" height="19" viewBox="0 0 40 25.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="butt" aria-hidden="true">
    {open ? <path d="M8 2l24 22M32 2L8 24" /> : <path d="M0 3h40M0 12.75h40M0 22.5h40" />}
  </svg>
);

export const ArrowIcon = () => (
  <svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" />
  </svg>
);

/** UAE flag from NK&CO, square corners. */
export const UaeFlag = () => (
  <svg width="26" height="19.5" viewBox="0 0 32 24" aria-hidden="true" focusable="false" style={{ display: "block" }}>
    <rect width="32" height="8" fill="#1f8f4e" />
    <rect y="8" width="32" height="8" fill="#f1f1f1" />
    <rect y="16" width="32" height="8" fill="#1f1f1f" />
    <rect width="9" height="24" fill="#d42f3a" />
  </svg>
);
