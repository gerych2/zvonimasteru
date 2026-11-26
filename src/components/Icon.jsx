const PATHS = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  roller: <><path d="M4 4h12v5H4z" /><path d="M16 6.5h3v5h-8v3" /><path d="M10 14.5h2V21h-2z" /></>,
  house: <><path d="M3 21h18" /><path d="M5 21V8l7-5 7 5v13" /><path d="M9 21v-6h6v6" /><path d="M9 10h6" /></>,
  pen: <><path d="M3 21l3.5-1 12-12-2.5-2.5-12 12z" /><path d="M14.5 6.5l2.5 2.5" /><path d="M14 21h7" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
}

export default function Icon({ name, className = '' }) {
  return (
    <svg className={`ico ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}

export function Logo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect x="3" y="6" width="20" height="31" rx="3" fill="none" stroke="#141414" strokeWidth="3" />
      <circle cx="13" cy="32" r="1.6" fill="#141414" />
      <path d="M19 4h15a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-6l-6 5v-5h-3a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#FFD60A" stroke="#141414" strokeWidth="2" />
      <path d="M22 14a5 5 0 0 1 10 0z" fill="#141414" />
      <rect x="21" y="13.5" width="12" height="2" rx="1" fill="#141414" />
    </svg>
  )
}

export function Check() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>
}
