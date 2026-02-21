/**
 * CareersSection — Full-width purple CTA banner:
 * "Build Your Career With Us"
 * Two illustrated figures on the right (SVG placeholder).
 */
export default function CareersSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="section-container">
        <div
          className="relative overflow-hidden rounded-3xl"
          style={{ background: 'linear-gradient(120deg, #4C1D95 0%, #6B21D6 40%, #5B21B6 100%)' }}
        >
          {/* Background decorative shapes */}
          <div
            className="absolute top-0 right-0 w-96 h-96 pointer-events-none opacity-20"
            style={{ background: 'radial-gradient(ellipse at top right, #A855F7, transparent 70%)' }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-1/3 w-72 h-48 pointer-events-none opacity-10"
            style={{ background: 'radial-gradient(ellipse at bottom, #06B6D4, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="flex flex-col lg:flex-row items-center lg:items-end">
            {/* ── Left: Text block ── */}
            <div className="flex-1 px-8 sm:px-12 pt-12 pb-12 lg:pb-0 lg:py-14 relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-5">
                Build Your Career With Us
              </h2>
              <p className="text-purple-200 text-sm sm:text-base leading-relaxed mb-8 max-w-md">
                If you enjoy working at the intersection of data, research and decision-making,
                you will fit right in. Explore roles across product, research, engineering, design
                and growth.
              </p>
              <button
                type="button"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-brand-purple font-semibold text-sm hover:bg-purple-50 transition-colors duration-200 shadow-btn-white"
              >
                View Open Roles
              </button>
            </div>

            {/* ── Right: Illustration placeholder ── */}
            <div
              className="relative flex-shrink-0 w-full lg:w-72 xl:w-80 h-56 lg:h-full"
              aria-hidden="true"
            >
              <CareerIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * CareerIllustration — Simplified SVG of the two illustrated figures
 * visible in the original design (man in suit + woman in yellow).
 * Replace with a real illustration asset when ready.
 */
function CareerIllustration() {
  return (
    <div className="absolute inset-0 flex items-end justify-center overflow-hidden">
      <svg
        viewBox="0 0 320 240"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Two professionals illustration"
      >
        {/* ── Figure 1: Man in blue/grey suit (left) ── */}
        {/* Head */}
        <circle cx="115" cy="70" r="22" fill="#FDDBB4" />
        {/* Hair */}
        <path d="M93 65 Q95 48 115 46 Q135 48 137 65 Q130 55 115 54 Q100 55 93 65Z" fill="#4A3728" />
        {/* Neck */}
        <rect x="109" y="90" width="12" height="12" rx="2" fill="#FDDBB4" />
        {/* Shirt collar / tie */}
        <polygon points="115,95 109,102 121,102" fill="#E53E3E" />
        {/* Suit jacket — dark navy */}
        <path d="M85 105 Q90 100 109 100 L115 108 L121 100 Q140 100 145 105 L150 180 L80 180Z" fill="#2D3748" />
        {/* Suit lapels */}
        <path d="M109 100 L115 108 L105 118 L90 108Z" fill="#4A5568" />
        <path d="M121 100 L115 108 L125 118 L140 108Z" fill="#4A5568" />
        {/* Left arm */}
        <path d="M85 110 Q72 125 70 155 L82 157 Q82 135 92 118Z" fill="#2D3748" />
        {/* Right arm — holding something */}
        <path d="M145 110 Q158 125 160 155 L148 157 Q148 135 138 118Z" fill="#2D3748" />
        {/* Hand */}
        <ellipse cx="160" cy="158" rx="7" ry="5" fill="#FDDBB4" />
        {/* Trousers */}
        <path d="M82 178 L96 178 L100 240 L88 240Z" fill="#1A202C" />
        <path d="M148 178 L134 178 L130 240 L142 240Z" fill="#1A202C" />
        {/* Shoes */}
        <ellipse cx="94" cy="240" rx="12" ry="5" fill="#1A202C" />
        <ellipse cx="136" cy="240" rx="12" ry="5" fill="#1A202C" />

        {/* ── Figure 2: Woman in yellow/teal (right) ── */}
        {/* Head */}
        <circle cx="210" cy="60" r="20" fill="#F6AD55" />
        {/* Hair */}
        <path d="M190 58 Q193 40 210 38 Q227 40 230 58 Q224 48 210 47 Q196 48 190 58Z" fill="#744210" />
        {/* Neck */}
        <rect x="205" y="78" width="10" height="10" rx="2" fill="#F6AD55" />
        {/* Top / blouse — teal */}
        <path d="M185 92 Q192 87 205 87 L210 93 L215 87 Q228 87 235 92 L238 160 L182 160Z" fill="#0891B2" />
        {/* Neckline V */}
        <path d="M205 87 L210 93 L215 87" stroke="#fff" strokeWidth="1" fill="none" />
        {/* Left arm */}
        <path d="M185 97 Q174 112 172 138 L183 140 Q183 120 190 105Z" fill="#0891B2" />
        {/* Right arm */}
        <path d="M235 97 Q246 112 248 138 L237 140 Q237 120 230 105Z" fill="#0891B2" />
        {/* Hands */}
        <ellipse cx="172" cy="141" rx="6" ry="4" fill="#F6AD55" />
        <ellipse cx="248" cy="141" rx="6" ry="4" fill="#F6AD55" />
        {/* Skirt / trousers — mustard yellow */}
        <path d="M183 158 L237 158 L240 240 L180 240Z" fill="#D69E2E" />
        {/* Shoes */}
        <ellipse cx="190" cy="240" rx="11" ry="5" fill="#92400E" />
        <ellipse cx="228" cy="240" rx="11" ry="5" fill="#92400E" />

        {/* Ground shadow */}
        <ellipse cx="165" cy="242" rx="75" ry="6" fill="rgba(0,0,0,0.15)" />
      </svg>
    </div>
  )
}
