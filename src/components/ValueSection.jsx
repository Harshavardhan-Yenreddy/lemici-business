import PlaceholderImage from './ui/PlaceholderImage'
import featureImage from '../assets/feature.png'

/**
 * ValueSection — Two-column layout:
 *  Left: badge, headline, body copy, CTA button
 *  Right: feature image placeholder with decorative dot grid
 */
export default function ValueSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left: Text ── */}
          <div className="max-w-xl">
            {/* Badge */}
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-teal block mb-4">
              Creating value beyond the hype
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-5">
              From raw information to practical business value
            </h2>

            <p className="text-gray-500 text-base leading-relaxed mb-8">
              AI dashboards and data feeds are only useful when they connect to real business
              questions. LeMCI combines market research, domain expertise and workflows so leaders
              can see what is changing, why it matters, and which actions will move the needle.
            </p>

            <button type="button" className="btn-purple">
              Get Started
            </button>
          </div>

          {/* ── Right: Image ── */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <img
  src={featureImage}
  alt="Feature"
  className="w-full h-64 sm:h-72 lg:h-80 rounded-2xl shadow-card object-cover"
/>

              {/* Decorative dot grid */}
              <div
                className="absolute -bottom-5 -right-5 w-24 h-24 pointer-events-none"
                aria-hidden="true"
              >
                <div className="grid grid-cols-5 gap-1.5">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-brand-purple opacity-25"
                    />
                  ))}
                </div>
              </div>

              {/* Decorative corner accent */}
              <div
                className="absolute -top-3 -left-3 w-16 h-16 rounded-xl opacity-10 pointer-events-none"
                style={{ background: 'linear-gradient(135deg, #6B21D6, #00C9C8)' }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
