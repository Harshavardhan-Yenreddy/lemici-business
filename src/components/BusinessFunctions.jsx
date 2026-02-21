import PlaceholderImage from './ui/PlaceholderImage'
import SectionHeader from './ui/SectionHeader'

const FUNCTIONS = [
  {
    id: 'organisation',
    label: 'Organisation',
    gradient: 'from-rose-300 via-rose-400 to-pink-500',
    desc: 'Use talent, wage, industry and location data to decide where to build teams, open offices and structures...',
  },
  {
    id: 'sustainability',
    label: 'Sustainability',
    gradient: 'from-teal-400 via-cyan-400 to-blue-500',
    desc: 'Track emissions-linked activity, policy signals and technology adoption to design practical transition plans...',
  },
  {
    id: 'marketing',
    label: 'Marketing and sales',
    gradient: 'from-violet-400 via-purple-500 to-indigo-600',
    desc: 'Identify high-value micro-markets, refine customer segments and optimise channel mix using...',
  },
  {
    id: 'operations',
    label: 'Operations',
    gradient: 'from-sky-400 via-blue-500 to-indigo-500',
    desc: 'Connect supply, demand and infrastructure signals to improve network design, inventory strategy...',
  },
]

/**
 * BusinessFunctions — "Solutions by business function"
 * Four cards with image + text, on a light grey background.
 */
export default function BusinessFunctions() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50/70">
      <div className="section-container">
        <SectionHeader
          title="Solutions by business function"
          subtitle="Apply the same data platform to different teams inside the organisation. Each function sees the slices of intelligence they need, built on one common source of truth."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {FUNCTIONS.map((fn) => (
            <FunctionCard key={fn.id} fn={fn} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FunctionCard({ fn }) {
  return (
    <article className="card-base overflow-hidden flex flex-col group">
      {/* Image */}
      <div className="relative overflow-hidden">
        <PlaceholderImage
          className="w-full h-40 sm:h-44 transition-transform duration-500 group-hover:scale-105"
          gradient={fn.gradient}
          label={fn.label}
        />
      </div>

      {/* Text body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">{fn.label}</h3>
        <p className="text-xs text-gray-500 leading-relaxed flex-1 mb-4">{fn.desc}</p>
        <a href="#" className="read-more-link text-xs">
          View Use Cases
          <svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor">
            <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
          </svg>
        </a>
      </div>
    </article>
  )
}
