/**
 * LemtciLogo — Renders the LemtCI cube icon + wordmark.
 * Matches the colourful cube shown in the original design.
 */
export default function LemtciLogo({ size = 'md', dark = false }) {
  const textClass = dark
    ? 'text-white'
    : 'text-gray-900'

  const sizes = {
    sm: { cube: 24, text: 'text-sm' },
    md: { cube: 32, text: 'text-base' },
    lg: { cube: 40, text: 'text-lg' },
  }

  const { cube, text } = sizes[size] || sizes.md

  return (
    <div className="flex items-center gap-2 select-none">
      {/* Cube icon — simplified from the original multi-colour design */}
      <svg
        width={cube}
        height={cube}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top face */}
        <path d="M20 4L36 13V20L20 11L4 20V13L20 4Z" fill="#00C9C8" />
        {/* Left face */}
        <path d="M4 20V28L20 37V29L4 20Z" fill="#6B21D6" />
        {/* Right face */}
        <path d="M36 20V28L20 37V29L36 20Z" fill="#8B47E8" />
        {/* Mid highlight */}
        <path d="M20 11L36 20L20 29L4 20L20 11Z" fill="#4DD9D8" opacity="0.7" />
      </svg>

      <span className={`font-display font-bold tracking-tight ${text} ${textClass}`}>
        lemici
      </span>
    </div>
  )
}
