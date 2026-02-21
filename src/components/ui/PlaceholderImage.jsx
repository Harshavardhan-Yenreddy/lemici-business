/**
 * PlaceholderImage — swap `src` and remove this component once real images are ready.
 *
 * Props:
 *  className  – Tailwind classes for sizing / rounding / etc.
 *  label      – Optional text label shown in the center
 *  gradient   – Optional Tailwind gradient classes (e.g. 'from-green-400 to-emerald-600')
 *  src        – (future) real image src — renders <img> when provided
 *  alt        – Alt text for <img> when src is provided
 */
export default function PlaceholderImage({
  className = '',
  label = '',
  gradient = 'from-gray-200 to-gray-300',
  src = null,
  alt = '',
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden ${className}`}
      aria-label={label || 'Image placeholder'}
      role="img"
    >
      {label && (
        <span className="text-xs font-medium text-white/70 px-3 text-center select-none">
          {label}
        </span>
      )}
    </div>
  )
}
