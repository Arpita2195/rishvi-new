/** Circular illustration for each article thumbnail, in article order. */
export function ThumbIllustration({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
        <circle cx="70" cy="70" r="66" fill="url(#circleGrad0)" />
        <circle cx="52" cy="24" r="10" fill="#ec4899" />
        <path
          d="M52 28.5s-4.5-2.8-4.5-5.6a2.5 2.5 0 0 1 4.5-1.5 2.5 2.5 0 0 1 4.5 1.5c0 2.8-4.5 5.6-4.5 5.6z"
          fill="#fff"
        />
        <rect x="24" y="40" width="66" height="48" rx="7" fill="#fff" />
        <path d="M24 47a7 7 0 0 1 7-7h52a7 7 0 0 1 7 7v5H24v-5z" fill="#7c63e6" />
        <circle cx="31" cy="46" r="1.8" fill="#fff" />
        <circle cx="37" cy="46" r="1.8" fill="#fff" />
        <circle cx="43" cy="46" r="1.8" fill="#fff" />
        <path
          d="M30 68h14l4-10 5 18 5-13 4 5h22"
          stroke="#e11d48"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="107" cy="56" r="14" fill="#fff" />
        <circle cx="107" cy="56" r="10" stroke="#4f46e5" strokeWidth="2.8" />
        <path
          d="M103 56l2.8 2.8 5.2-5.4"
          stroke="#4f46e5"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="86" y="76" width="32" height="32" rx="5" fill="#fff" />
        <path d="M93 85h18M93 92h18M93 99h14" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M40 124c-2-5-7-9-11-11 4 3 6 8 7 12m4-1c0-6 2-11 5-14-1 5-1 10-1 14m2-1c3-4 8-7 12-8-4 3-7 6-9 10"
          stroke="#6d5bd0"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <defs>
          <radialGradient
            id="circleGrad0"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(70 50) rotate(90) scale(86)"
          >
            <stop stopColor="#f7f5ff" />
            <stop offset="1" stopColor="#cfc6ec" />
          </radialGradient>
        </defs>
      </svg>
    )
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
        <circle cx="70" cy="70" r="66" fill="url(#circleGrad1)" />
        <circle cx="58" cy="22" r="9.5" fill="#f43f5e" />
        <path d="M58 17.5v9M53.5 22h9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="20" y="38" width="40" height="14" rx="4" fill="#fff" />
        <rect x="20" y="56" width="40" height="14" rx="4" fill="#fff" />
        <rect x="20" y="74" width="40" height="14" rx="4" fill="#fff" />
        <rect x="33" y="92" width="16" height="14" rx="3" fill="#fbcfe8" stroke="#e11d48" strokeWidth="1.2" />
        <path d="M41 95.5v7M37.5 99h7" stroke="#be123c" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M49 99h14c6 0 9-4 9-10V78" stroke="#e11d48" strokeWidth="1.6" strokeDasharray="3 3" />
        <rect x="74" y="36" width="44" height="66" rx="7" fill="#fff" />
        <path d="M74 43a7 7 0 0 1 7-7h30a7 7 0 0 1 7 7v5H74v-5z" fill="#6366f1" />
        <circle cx="84" cy="59" r="3.5" fill="#6366f1" />
        <circle cx="84" cy="72" r="3.5" fill="#6366f1" />
        <circle cx="84" cy="85" r="3.5" fill="#cbd5e1" />
        <path d="M92 59h18M92 72h18M92 85h15" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="116" cy="99" r="9.5" fill="#fbbf24" />
        <text x="116" y="103" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="700">
          £
        </text>
        <defs>
          <radialGradient
            id="circleGrad1"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(70 50) rotate(90) scale(86)"
          >
            <stop stopColor="#f7f5ff" />
            <stop offset="1" stopColor="#cfc6ec" />
          </radialGradient>
        </defs>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <circle cx="70" cy="70" r="66" fill="url(#circleGrad2)" />
      <circle cx="52" cy="24" r="9" fill="#f43f5e" />
      <path
        d="M48.5 24.2l2.4 2.4 4.6-4.8"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="20" y="40" width="66" height="54" rx="7" fill="#fff" />
      <path d="M20 47a7 7 0 0 1 7-7h52a7 7 0 0 1 7 7v5H20v-5z" fill="#6d5bd0" />
      <rect x="28" y="72" width="7" height="15" rx="2" fill="#6366f1" />
      <rect x="38" y="67" width="7" height="20" rx="2" fill="#6366f1" />
      <rect x="48" y="62" width="7" height="25" rx="2" fill="#6366f1" />
      <rect x="58" y="59" width="7" height="28" rx="2" fill="#6366f1" />
      <rect x="68" y="56" width="7" height="31" rx="2" fill="#4f46e5" />
      <path d="M28 69l12-4 13-5 20-7" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" />
      <circle cx="107" cy="54" r="14" fill="#fff" />
      <path d="M107 43a11 11 0 1 0 10.2 15.1L107 54V43z" fill="#4f46e5" />
      <path d="M109 43a11 11 0 0 1 8.8 12.2L109 53V43z" fill="#fbbf24" />
      <rect x="92" y="75" width="28" height="32" rx="5" fill="#fff" />
      <circle cx="106" cy="85" r="5" fill="#fde68a" />
      <text x="106" y="88" textAnchor="middle" fill="#92400e" fontSize="8" fontWeight="700">
        £
      </text>
      <path d="M98 96h16M98 101h12" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M40 124c-2-5-7-9-11-11 4 3 6 8 7 12m4-1c0-6 2-11 5-14-1 5-1 10-1 14m2-1c3-4 8-7 12-8-4 3-7 6-9 10"
        stroke="#6d5bd0"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <defs>
        <radialGradient
          id="circleGrad2"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(70 50) rotate(90) scale(86)"
        >
          <stop stopColor="#f7f5ff" />
          <stop offset="1" stopColor="#cfc6ec" />
        </radialGradient>
      </defs>
    </svg>
  )
}
