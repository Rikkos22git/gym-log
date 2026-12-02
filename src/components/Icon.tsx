import { useId, type ReactNode } from 'react'

/** One authored icon set: 24px grid, 1.75 stroke, round caps. Decorative by default.
 *  Outline everywhere; the five tab icons also have a filled form for the tab bar. */
const paths = {
  today: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4M12 13.2v4.6M9.7 15.5h4.6" />
    </>
  ),
  history: (
    <>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
      <path d="M4.5 4.5V9H9M12 8v4.3l2.8 1.7" />
    </>
  ),
  progress: (
    <>
      <path d="M4 4v16h16" />
      <path d="M7.5 15.5l3.5-4 3 2.5 5-6.5" />
    </>
  ),
  workouts: (
    <>
      <path d="M4 9.5v5M7 7v10M17 7v10M20 9.5v5M7 12h10" />
    </>
  ),
  settings: (
    <>
      <path d="M5 7h9M18 7h1M5 17h1M10 17h9" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  chevronRight: <path d="M9.5 6l6 6-6 6" />,
  chevronLeft: <path d="M14.5 6l-6 6 6 6" />,
  more: (
    <>
      <circle cx="6" cy="12" r="1.1" fill="currentColor" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" />
      <circle cx="18" cy="12" r="1.1" fill="currentColor" />
    </>
  ),
  trash: <path d="M5 7h14M10 7V5h4v2M7 7l.8 12h8.4L17 7M10.5 10.5v5M13.5 10.5v5" />,
  check: <path d="M5.5 12.5l4 4 9-9" />,
  close: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  up: <path d="M6 14.5l6-6 6 6" />,
  down: <path d="M6 9.5l6 6 6-6" />,
  play: <path d="M8 5.5v13l10-6.5z" fill="currentColor" />,
  list: (
    <>
      <path d="M9.5 7h10M9.5 12h10M9.5 17h10" />
      <circle cx="5" cy="7" r="1.1" fill="currentColor" />
      <circle cx="5" cy="12" r="1.1" fill="currentColor" />
      <circle cx="5" cy="17" r="1.1" fill="currentColor" />
    </>
  ),
  upload: <path d="M12 15V4.5M7.5 9L12 4.5 16.5 9M4.5 14.5v3a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5v-3" />,
  download: <path d="M12 4.5V15M7.5 10.5L12 15l4.5-4.5M4.5 14.5v3a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5v-3" />,
  plate: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="8.75" />
      <path d="M8.25 12.25l2.6 2.6 4.9-5.1" />
    </>
  ),
  trendUp: <path d="M4 16.5l5.5-5.5 3.5 3.5L20 7.5M15 7.5h5v5" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
} as const

/** Filled tab-bar forms: `shape` is solid, `cut` strokes are knocked out of it. */
const filled: Partial<Record<keyof typeof paths, { shape: ReactNode; cut?: ReactNode }>> = {
  today: {
    shape: (
      <>
        <rect x="3" y="4.5" width="18" height="16.5" rx="3.5" />
        <rect x="6.75" y="2.25" width="2.5" height="5" rx="1.25" />
        <rect x="14.75" y="2.25" width="2.5" height="5" rx="1.25" />
      </>
    ),
    cut: <path d="M3 9.75h18M12 12.75v5M9.5 15.25h5M6.75 6.5h2.5M14.75 6.5h2.5" />,
  },
  history: {
    shape: <circle cx="12" cy="12" r="9.5" />,
    cut: <path d="M12 7.25v5l3.25 2" />,
  },
  progress: {
    shape: <rect x="3" y="3" width="18" height="18" rx="4.5" />,
    cut: <path d="M7 15.5l3.5-4 3 2.5 3.75-4.75" />,
  },
  workouts: {
    shape: (
      <>
        <rect x="2.25" y="9" width="3" height="6" rx="1.1" />
        <rect x="5.75" y="6" width="3.75" height="12" rx="1.4" />
        <rect x="14.5" y="6" width="3.75" height="12" rx="1.4" />
        <rect x="18.75" y="9" width="3" height="6" rx="1.1" />
        <rect x="9" y="10.9" width="6" height="2.2" />
      </>
    ),
  },
  settings: {
    shape: (
      <>
        <rect x="3.5" y="5.9" width="17" height="2.2" rx="1.1" />
        <rect x="3.5" y="15.9" width="17" height="2.2" rx="1.1" />
        <circle cx="15.5" cy="7" r="3.25" />
        <circle cx="8.5" cy="17" r="3.25" />
      </>
    ),
    cut: (
      <>
        <circle cx="15.5" cy="7" r="3.25" />
        <circle cx="8.5" cy="17" r="3.25" />
      </>
    ),
  },
}

export type IconName = keyof typeof paths

export function Icon({ name, size = 24, className, fill = false }: { name: IconName; size?: number; className?: string; fill?: boolean }) {
  const maskId = `icon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const solid = fill ? filled[name] : undefined
  if (solid)
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <g fill="#fff">{solid.shape}</g>
          {solid.cut && (
            <g fill="none" stroke="#000" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
              {solid.cut}
            </g>
          )}
        </mask>
        <rect width="24" height="24" fill="currentColor" mask={`url(#${maskId})`} />
      </svg>
    )
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}
