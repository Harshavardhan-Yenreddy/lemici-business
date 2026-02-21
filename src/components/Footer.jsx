import LemtciLogo from './ui/LemtciLogo'

/* ── Data ─────────────────────────────────────────────────── */

const FOOTER_LINKS = {
  Offerings: [
    'Startup Zone',
    'Franchise Zone',
    'Software Hunt',
    'Business Directory',
    'Government Navigator',
    'Market & Industry Research',
    'eB2B Marketplace',
    'Industry Solution',
  ],
  Connect: ['Contact', 'Careers', 'About Us', 'Blogs'],
  Discover: ['Experts', 'Associations', 'Events', 'Professionals'],
}

const LEGAL_LINKS = [
  'FAQ',
  'Privacy Policy',
  'Cookie preferences',
  'Local language information',
  'Terms of Use',
  'Accessibility Statement',
]

/* ── Social Icon Paths ─────────────────────────────────────── */
const SOCIAL = [
  {
    label: 'Instagram',
    path: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm4.5 3a5 5 0 1 1 0 10A5 5 0 0 1 12 7Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z',
  },
  {
    label: 'Facebook',
    path: 'M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z',
  },
  {
    label: 'Twitter / X',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    label: 'YouTube',
    path: 'M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z',
  },
  {
    label: 'LinkedIn',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
]

/* ── Component ─────────────────────────────────────────────── */

/**
 * Footer — Dark footer with:
 *  - Logo + tagline + newsletter signup (left column)
 *  - Three link groups (Offerings, Connect, Discover)
 *  - Social icons + legal links at the bottom
 */
export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Main grid */}
      <div className="section-container pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 mb-12">
          {/* ── Col 1: Brand + Newsletter ── */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <LemtciLogo size="md" dark />
              <p className="text-xs text-gray-600 mt-1">
                Horizontal decision-to-decision ecosystem.
              </p>
            </div>

            {/* Don't be a Stranger */}
            <div>
              <h4 className="text-base font-bold text-brand-teal mb-1">
                Don't be a Stranger
              </h4>
            </div>

            {/* Newsletter */}
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-yellow-400">
                Newsletter
              </p>
              <p className="text-sm font-semibold text-white">Stay in the loop</p>
              <p className="text-xs text-gray-500 leading-relaxed">
                Select topics and stay current with our latest insights
              </p>
            </div>

            {/* Email input */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
              aria-label="Newsletter signup"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Email"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-gray-800 border border-gray-700 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-teal/50 focus:border-brand-teal transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-white whitespace-nowrap transition-colors duration-200"
                style={{ background: 'linear-gradient(90deg, #6B21D6, #00C9C8)' }}
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* ── Cols 2-4: Link groups ── */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-sm font-semibold text-white mb-5">{group}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-brand-teal transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Divider ── */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Legal links */}
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {LEGAL_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-xs text-gray-600 hover:text-gray-400 transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {SOCIAL.map(({ label, path }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-gray-800 hover:bg-brand-purple flex items-center justify-center transition-colors duration-200"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-3.5 h-3.5"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <p className="text-center text-xs text-gray-700 mt-8">
            Copyright © 2025 LeMiCI. All rights reserved. Empowering local businesses with Digital Solutions.
          </p>
        </div>
      </div>
    </footer>
  )
}
