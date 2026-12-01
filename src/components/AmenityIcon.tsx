type Props = {
  label: string
  className?: string
}

function match(label: string, ...keys: string[]) {
  const t = label.toLowerCase()
  return keys.some((k) => t.includes(k))
}

/** Simple line icon for villa amenities / features. */
export function AmenityIcon({ label, className = '' }: Props) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    className: `amenity-icon ${className}`.trim(),
    'aria-hidden': true as const,
  }

  if (match(label, 'sq.m', 'sqm', 'sq.m.')) {
    return (
      <svg {...common}>
        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        <path d="M8 8h8v8H8z" />
      </svg>
    )
  }
  if (match(label, 'person', 'guest', 'people')) {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="2.4" />
        <circle cx="16" cy="9" r="2" />
        <path d="M3.5 18.5c.6-3 2.6-4.6 5.5-4.6s4.9 1.6 5.5 4.6" />
        <path d="M13.2 14.4c1.1-.7 2.4-1 3.8-1 2.3 0 3.9 1.2 4.5 3.6" />
      </svg>
    )
  }
  if (match(label, 'pool')) {
    return (
      <svg {...common}>
        <circle cx="16.2" cy="6.2" r="1.6" />
        <path d="M4.5 11.2c1.6 1.4 3.3 2.1 5.2 2.1 1.7 0 3-.7 4.3-1.8 1.2 1.1 2.6 1.8 4.4 1.8 1.7 0 3.3-.6 4.6-1.6" />
        <path d="M9.2 8.6c1.3.9 2.5 1.3 3.8 1.3" />
        <path d="M4 16.5c1.6-1 3.2-1 4.8 0s3.2 1 4.8 0 3.2-1 4.8 0 3.2 1 4.8 0" />
        <path d="M4 19.5c1.6-1 3.2-1 4.8 0s3.2 1 4.8 0 3.2-1 4.8 0 3.2 1 4.8 0" />
      </svg>
    )
  }
  if (match(label, 'balcony', 'terrace')) {
    return (
      <svg {...common}>
        <path d="M5 4h14v9H5z" />
        <path d="M9 13V8.5h6V13" />
        <path d="M3.5 13h17v3.5H3.5z" />
        <path d="M5.5 16.5v3M9 16.5v3M12 16.5v3M15 16.5v3M18.5 16.5v3" />
        <path d="M3.5 19.5h17" />
      </svg>
    )
  }
  if (match(label, 'sea', 'ocean', 'view')) {
    return (
      <svg {...common}>
        <circle cx="18.5" cy="6" r="2.2" />
        <path d="M7.5 16.5V9.2" />
        <path d="M7.5 9.8c-2.2-1.6-3.8-1.1-4.6.2 1.9.1 3.1.9 4.6 2.2" />
        <path d="M7.5 9.5c-1.1-2.4.1-3.8 1.6-4.2-.4 1.8-.1 3.2 0 4.2" />
        <path d="M7.5 9.6c1.9-2.1 3.9-1.8 4.8-.4-1.7.4-3.1 1.3-4.8 2.5" />
        <path d="M7.5 10.2c2.6-.4 4.2.6 4.6 2.1-1.8-.2-3.3.2-4.6 1.2" />
        <path d="M3 18.2c1.6-.9 3.1-.9 4.6 0s3.1.9 4.6 0 3.1-.9 4.6 0 3.1.9 4.6 0" />
        <path d="M3 20.6c1.6-.9 3.1-.9 4.6 0s3.1.9 4.6 0 3.1-.9 4.6 0 3.1.9 4.6 0" />
      </svg>
    )
  }
  if (match(label, 'bed', 'king', 'twin')) {
    return (
      <svg {...common}>
        <rect x="3.5" y="4" width="17" height="4.5" rx="1.2" />
        <rect x="5" y="9.5" width="5.5" height="3" rx="1" />
        <rect x="13.5" y="9.5" width="5.5" height="3" rx="1" />
        <path d="M3 14.5h18v4H3z" />
        <path d="M4.5 18.5v2M19.5 18.5v2" />
      </svg>
    )
  }
  if (match(label, 'tv', 'smart')) {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="12" rx="1.5" />
        <path d="M8 20h8M12 17v3" />
      </svg>
    )
  }
  if (match(label, 'mini bar', 'minibar', 'mini', 'bar')) {
    return (
      <svg {...common}>
        <rect x="6" y="3.5" width="12" height="17" rx="1.5" />
        <path d="M6 9.5h12" />
        <path d="M9 6.5v1.2M12 6v2M15 6.5v1.2" />
        <path d="M9.5 12.5h5v5h-5z" />
        <path d="M15.8 12.2v2.2" />
      </svg>
    )
  }
  if (match(label, 'hair', 'dryer')) {
    return (
      <svg {...common}>
        <path d="M4 10.5h8.5a4.5 4.5 0 1 1 0 3H4z" />
        <path d="M4 10.5v3" />
        <path d="M14.5 9.2v5.6" />
        <path d="M17.8 8.2c1.4 1.1 2.2 2.5 2.2 3.8s-.8 2.7-2.2 3.8" />
        <path d="M8.2 13.5v4.2c0 .9.6 1.5 1.4 1.5h1.1" />
      </svg>
    )
  }
  if (match(label, 'wifi', 'internet')) {
    return (
      <svg {...common}>
        <path d="M5 10.5a9 9 0 0 1 14 0" />
        <path d="M7.8 13.2a5.2 5.2 0 0 1 8.4 0" />
        <circle cx="12" cy="16.8" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (match(label, 'a/c', 'ac', 'air', 'controlled')) {
    return (
      <svg {...common}>
        <rect x="3" y="7" width="18" height="8" rx="1.5" />
        <path d="M7 15.5v2.5M12 15.5v3.5M17 15.5v2.5" />
        <path d="M6 11h12" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 8v5M12 15.5v.5" />
    </svg>
  )
}
