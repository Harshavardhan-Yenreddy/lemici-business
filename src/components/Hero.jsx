export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: '#08080F' }}
    >
      {/* ── Sharp angular magenta/purple shape — top right ── */}
      {/* This is the big bright purple diagonal wedge visible in the image */}
      <div
        className="absolute top-0 right-0 w-[55%] h-full pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Outer dark-purple large triangle */}
        <svg
          className="absolute top-0 right-0 w-full h-full"
          viewBox="0 0 600 700"
          preserveAspectRatio="xMaxYMin slice"
          fill="none"
        >
          {/* Dark purple base shape */}
          <polygon
            points="600,0 600,700 80,700 300,0"
            fill="#1A0A2E"
          />
          {/* Bright magenta/violet inner accent shape */}
          <polygon
            points="600,0 600,500 260,0"
            fill="#7C0FBE"
            opacity="0.85"
          />
          {/* Bright pink-purple highlight at very top-right corner */}
          <polygon
            points="600,0 600,280 380,0"
            fill="#A020C8"
            opacity="0.9"
          />
          {/* Subtle teal edge glow */}
          <polygon
            points="600,0 600,120 480,0"
            fill="#B040E0"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* ── Dark left-side overlay to keep text readable ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(105deg, #08080F 55%, transparent 80%)'
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="section-container relative z-10 pt-28 pb-24 lg:pt-32 lg:pb-32">
        <div className="max-w-2xl">

          {/* Overline */}
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">
            Business Solution
          </p>

          {/* Headline — pure white, no gradient */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.15] mb-6">
            Turn complex markets into<br />
            clear business decisions
          </h1>

          {/* Body */}
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-10 max-w-lg">
            LeMiCi helps organisations use structured data, research and AI to prioritise
            growth bets, manage risk and improve performance across India's markets.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            {/* White filled button */}
            <button
              type="button"
              className="px-6 py-2.5 rounded-md bg-white text-gray-900 text-sm font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Talk to Our Team
            </button>

            {/* Dark outline button */}
            <button
              type="button"
              className="px-6 py-2.5 rounded-md border border-gray-500 text-white text-sm font-semibold hover:border-gray-300 hover:bg-white/5 transition-colors duration-200"
            >
              Explore Use Cases
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}