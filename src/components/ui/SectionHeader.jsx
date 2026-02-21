/**
 * SectionHeader — Consistent centred heading block used across multiple sections.
 *
 * Props:
 *  title       – Main heading text
 *  subtitle    – Supporting paragraph
 *  align       – 'center' | 'left'  (default: 'center')
 *  badge       – Optional small overline label above the title
 *  titleClass  – Extra Tailwind classes on the <h2>
 */
export default function SectionHeader({
  title,
  subtitle,
  align = 'center',
  badge = null,
  titleClass = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignClass} mb-12 lg:mb-16`}>
      {badge && (
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand-teal mb-3">
          {badge}
        </span>
      )}
      <h2 className={`section-title mb-4 ${titleClass}`}>
        {title}
      </h2>
      {subtitle && (
        <p className="section-subtitle max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}
