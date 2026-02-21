import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Offering', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'What we do ?', href: '#' },
  { label: 'Connect', href: '#' },
  { label: 'Resources', href: '#' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4">
      <nav className="w-full max-w-xl bg-white rounded-2xl shadow-xl px-4 py-2 flex items-center justify-between gap-3">
        
        {/* Logo */}
        <a href="/" className="flex items-center gap-1.5 flex-shrink-0">
          <svg width="30" height="30" viewBox="0 0 40 40" fill="none">
            <path d="M20 5L35 13.5V21L20 12.5L5 21V13.5L20 5Z" fill="#00C9C8" />
            <path d="M5 21V29L20 37.5V29.5L5 21Z" fill="#5B21B6" />
            <path d="M35 21V29L20 37.5V29.5L35 21Z" fill="#9333EA" />
            <path d="M20 12.5L35 21L20 29.5L5 21L20 12.5Z" fill="#4DD9D8" opacity="0.6" />
          </svg>
          <span className="text-[15px] font-extrabold text-gray-900 tracking-tight">
            lem<span className="text-purple-600">i</span>ci
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-5">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href}
              className="text-[13px] font-medium text-gray-700 hover:text-purple-600 transition-colors whitespace-nowrap">
              {label}
            </a>
          ))}
        </div>

        {/* Profile avatar */}
        <div className="hidden md:flex items-center flex-shrink-0">
          <div className="w-8 h-8 rounded-full border-2 border-gray-200 overflow-hidden bg-cover bg-center"
            style={{ background: 'linear-gradient(135deg, #f97316, #ec4899)' }}
            aria-label="User profile">
            <svg viewBox="0 0 24 24" className="w-full h-full text-white p-1" fill="currentColor">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button type="button" onClick={() => setMenuOpen(p => !p)}
          className="md:hidden p-1.5 rounded-lg text-gray-600 hover:bg-gray-100">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="w-full max-w-xl mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="flex flex-col py-2">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}
                className="px-5 py-3 text-sm font-medium text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}