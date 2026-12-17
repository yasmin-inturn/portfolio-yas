import { BRAND_PATHS } from './brandPaths'

const LINE_ICONS = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9v11h14V9" /><path d="M10 20v-6h4v6" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5" /></>,
  projects: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 12.5h18" /></>,
  check: <path d="m5 12.5 4.500 4.500L19 7.500" />,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  external: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
  download: <><path d="M12 4v11" /><path d="m7 11 5 5 5-5" /><path d="M5 20h14" /></>,
  pin: <><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
  cap: <><path d="M2 9.5 12 5l10 4.500L12 14 2 9.500Z" /><path d="M6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500" /><path d="M22 9.500V15" /></>,
  people: <><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20c0-3.500 2.900-5.500 6.500-5.500s6.500 2 6.500 5.500" /><path d="M16 4.800a3.500 3.500 0 0 1 0 6.400" /><path d="M18 15c2.200.700 3.500 2.500 3.500 5" /></>,
  code: <><path className="code-left" d="m7.500 7-5 5 5 5" /><path className="code-right" d="m16.500 7 5 5-5 5" /><path d="m13.800 4.500-3.600 15" /></>,
  camera: <><rect x="2.500" y="6.500" width="13" height="11" rx="2.500" /><path d="m15.500 10.500 6-3.500v10l-6-3.500" /><circle className="camera-rec" cx="6.500" cy="10" r="1.200" fill="currentColor" stroke="none" /></>,
  alien: <><path d="M12 2.500c-5 0-8.500 3.300-8.500 8 0 5.200 5.300 11 8.500 11s8.500-5.800 8.500-11c0-4.700-3.500-8-8.500-8Z" /><path className="alien-eyes" fill="currentColor" stroke="none" d="M6 10.200c2.800-.300 4.700 1.400 4.900 4.100C8.100 14.600 6.200 12.900 6 10.200ZM18 10.200c-2.800-.300-4.700 1.400-4.900 4.100 2.800.300 4.700-1.400 4.900-4.100Z" /><path d="M10.800 18h2.400" /></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.500h.01M7 16.500h.01" /></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
  database: <><ellipse cx="12" cy="5.500" rx="8" ry="3" /><path d="M4 5.500v13c0 1.700 3.600 3 8 3s8-1.300 8-3v-13" /><path d="M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3" /></>,
  deploy: <><path d="M12 15V4" /><path d="m7.500 8.500 4.500-4.500 4.500 4.500" /><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></>,
  eye: <><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  plug: <><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v4" /></>,
  tool: <path d="M14.500 6.500a4.500 4.500 0 0 1 5.800-1.800l-2.800 2.800 1 2 2 1 1.200-2.500a4.500 4.500 0 0 1-6.200 5.500L8 21a2.500 2.500 0 0 1-3.600-3.600l7.600-7.500a4.500 4.500 0 0 1 2.500-3.400Z" />,
  sparkle: <path d="M12 3c.800 5 3.500 8 9 9-5.500 1-8.200 4-9 9-.800-5-3.500-8-9-9 5.500-1 8.200-4 9-9Z" />,
  waves: <path d="M2 8c2.500-2.500 4.500-2.500 6.700 0s4.200 2.500 6.600 0 4.200-2.500 6.700 0M2 16c2.500-2.500 4.500-2.500 6.700 0s4.200 2.500 6.600 0 4.200-2.500 6.700 0" />,
  schema: <><rect x="9" y="3" width="6" height="5" rx="1" /><rect x="3" y="16" width="6" height="5" rx="1" /><rect x="15" y="16" width="6" height="5" rx="1" /><path d="M12 8v4M6 16v-4h12v4" /></>,
  bank: <path d="M3 9.500 12 4l9 5.500H3ZM5.500 10v7M10 10v7M14 10v7M18.500 10v7M3 20h18" />,
  bug: <><rect x="7" y="8" width="10" height="12" rx="5" /><path d="M9 8a3 3 0 0 1 6 0M3 13h4M17 13h4M4 20l3.500-2.500M20 20l-3.500-2.500M4 7l3.500 2.500M20 7l-3.500 2.500M12 12v8" /></>,
  support: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="2.500" y="13" width="4.500" height="6" rx="2" /><rect x="17" y="13" width="4.500" height="6" rx="2" /><path d="M19 19c0 1.500-1.500 2.500-4 2.500" /></>,
  moon: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 6.8 6.8 0 0 0 20 14.5Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" /></>,
}

const LINKEDIN = 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z'

export default function Icon({ name, size = 18 }) {
  const brand = name === 'linkedin' ? LINKEDIN : BRAND_PATHS[name]
  if (brand) {
    return (
      <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={brand} />
      </svg>
    )
  }
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {LINE_ICONS[name]}
    </svg>
  )
}
