/**
 * Custom vector product artwork rendering an extruded RO tubing coil
 * paired with a precision-cut concentric cross-section profile.
 */
export function TubingGraphic({ accent = 'blue', seriesCode }) {
  const paletteMap = {
    blue: {
      outer: '#1769D2',
      mid: '#3B89EC',
      highlight: '#9CD3FF',
      inner: '#082D68',
      bgTint: '#EAF4FF',
    },
    navy: {
      outer: '#082D68',
      mid: '#144594',
      highlight: '#63A8EA',
      inner: '#041A3D',
      bgTint: '#E8EFF8',
    },
    cyan: {
      outer: '#0F4F9F',
      mid: '#2E8CE6',
      highlight: '#52B8FF',
      inner: '#082D68',
      bgTint: '#E3F3FF',
    },
  }

  const colors = paletteMap[accent] || paletteMap.blue

  return (
    <div className="relative overflow-hidden rounded-2xl border border-novaflow-border bg-novaflow-bg bg-blueprint-grid bg-grid-32 p-4">
      <div className="mb-1 flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-industrial text-novaflow-muted">
          {seriesCode}
        </span>
        <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-novaflow-blue border border-novaflow-border">
          COIL + PROFILE
        </span>
      </div>

      <svg
        viewBox="0 0 320 156"
        className="h-auto w-full select-none"
        role="img"
        aria-label={`${seriesCode} RO tubing coil and wall cross-section illustration`}
      >
        <defs>
          <linearGradient id={`coilGrad-${accent}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colors.mid} />
            <stop offset="65%" stopColor={colors.outer} />
            <stop offset="100%" stopColor={colors.inner} />
          </linearGradient>
        </defs>

        {/* Back coil rings */}
        <g fill="none" strokeLinecap="round">
          <ellipse cx="118" cy="78" rx="68" ry="44" stroke={colors.inner} strokeWidth="14" opacity="0.22" />
          <ellipse cx="114" cy="76" rx="68" ry="44" stroke={colors.outer} strokeWidth="13" opacity="0.72" />
          <ellipse cx="110" cy="74" rx="68" ry="44" stroke={`url(#coilGrad-${accent})`} strokeWidth="13" />
          <ellipse cx="106" cy="72" rx="68" ry="44" stroke={colors.outer} strokeWidth="12" />
          <ellipse cx="106" cy="70" rx="68" ry="44" stroke={colors.highlight} strokeWidth="2.5" strokeOpacity="0.65" />

          {/* Leading straight extruded tail extending toward cross-section */}
          <path
            d="M 106 116 L 236 116"
            stroke={colors.inner}
            strokeOpacity="0.18"
            strokeWidth="16"
          />
          <path
            d="M 106 116 L 236 116"
            stroke={colors.outer}
            strokeWidth="12"
          />
          <path
            d="M 106 113.5 L 236 113.5"
            stroke={colors.highlight}
            strokeWidth="2.5"
            strokeOpacity="0.75"
          />
        </g>

        {/* Cross-section magnified cut ring on right */}
        <g transform="translate(250, 74)">
          <circle cx="0" cy="0" r="40" fill="#FFFFFF" stroke={colors.outer} strokeWidth="2" />
          <circle cx="0" cy="0" r="32" fill={colors.outer} />
          <circle cx="0" cy="0" r="21" fill="#FFFFFF" stroke={colors.highlight} strokeWidth="2.5" />
          <circle cx="0" cy="0" r="14" fill={colors.bgTint} />
          {/* Precision ruler caliper indicator */}
          <line x1="-46" y1="0" x2="-35" y2="0" stroke="#082D68" strokeWidth="1.5" />
          <line x1="35" y1="0" x2="46" y2="0" stroke="#082D68" strokeWidth="1.5" />
        </g>

        <text
          x="250"
          y="132"
          textAnchor="middle"
          fill="#082D68"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          fontWeight="600"
        >
          ZERO-OVALITY BORE
        </text>
      </svg>
    </div>
  )
}
