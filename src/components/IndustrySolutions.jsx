import PlaceholderImage from './ui/PlaceholderImage'
import SectionHeader from './ui/SectionHeader'

const INDUSTRIES = [
  {
    id: 'agriculture',
    label: 'Agriculture',
    gradient: 'from-green-500 via-emerald-500 to-green-700',
    desc: 'Use satellite data, mandi prices and scheme information to identify high-potential clusters, optimise...',
  },
  {
    id: 'automotive',
    label: 'Automotive',
    gradient: 'from-slate-500 via-gray-600 to-gray-800',
    desc: 'Track vehicle registrations, charging infrastructure, fuel trends and policy changes to plan launches, dealer...',
  },
  {
    id: 'financial',
    label: 'Financial services',
    gradient: 'from-amber-400 via-orange-500 to-orange-600',
    desc: 'Analyse district-level affluence, credit penetration and business formation to refine branch expansion, under...',
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    gradient: 'from-blue-400 via-cyan-500 to-blue-600',
    desc: 'Combine hospital capacity, disease burden, insurance coverage and supply gaps to guide network...',
  },
]

/**
 * IndustrySolutions — "Solution by Industry"
 * Four-column image cards with label, description, and link.
 */
export default function IndustrySolutions() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-container">
        <SectionHeader
          title="Solution by Industry"
          subtitle="See how we use data, research and AI to solve sector-specific questions for clients across India."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {INDUSTRIES.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </div>
      </div>
    </section>
  )
}

function IndustryCard({ industry }) {
  return (
    <article className="group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden rounded-2xl mb-4">
        <PlaceholderImage
          className="w-full h-44 sm:h-48 transition-transform duration-500 group-hover:scale-105"
          gradient={industry.gradient}
          label={industry.label}
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 rounded-2xl" />
      </div>

      {/* Label */}
      <h3 className="text-sm font-semibold text-gray-900 mb-2">
        {industry.label}
      </h3>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed flex-1 mb-3">
        {industry.desc}
      </p>

      {/* Link */}
      <a href="#" className="read-more-link text-xs">
        View Use Cases
        <svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor">
          <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
        </svg>
      </a>
    </article>
  )
}
