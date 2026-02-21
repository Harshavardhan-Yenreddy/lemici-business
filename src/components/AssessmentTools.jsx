import SectionHeader from './ui/SectionHeader'

const TOOLS = [
  {
    id: 'priorities',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    iconBg: 'bg-purple-50 text-brand-purple',
    title: 'Setting priorities',
    body: 'Score markets, product lines or initiatives on size, attractiveness and feasibility so teams can agree on what to do now, what to park...',
  },
  {
    id: 'risk-planning',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    iconBg: 'bg-pink-50 text-pink-500',
    title: 'Risk planning',
    body: 'Identify regulatory, supply chain, competitive and macro risks ahead of time, with clear scenarios and early-warning indicators...',
  },
  {
    id: 'risk-mitigation',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    iconBg: 'bg-teal-50 text-brand-teal',
    title: 'Risk mitigation',
    body: 'Map risks to specific actions, owners and timelines so risk plans turn into operational changes, not just documents.',
  },
]

/**
 * AssessmentTools — "How our assessment tools help your team"
 * Three feature cards in a responsive grid.
 */
export default function AssessmentTools() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50/70">
      <div className="section-container">
        <SectionHeader
          title="How our assessment tools help your team"
          subtitle="Use LeMCI's assessment frameworks to align leadership around the same facts and trade-offs before you commit resources."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ToolCard({ tool }) {
  return (
    <article className="card-base p-7 flex flex-col">
      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${tool.iconBg}`}>
        {tool.icon}
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold text-gray-900 mb-3">
        {tool.title}
      </h3>

      {/* Body */}
      <p className="text-sm text-gray-500 leading-relaxed flex-1 mb-5">
        {tool.body}
      </p>

      {/* Read more */}
      <a href="#" className="read-more-link">
        Read More
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="currentColor">
          <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
        </svg>
      </a>
    </article>
  )
}
