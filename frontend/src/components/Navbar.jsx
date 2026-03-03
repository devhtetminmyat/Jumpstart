import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#EBEBEB]'
        : 'bg-white border-b border-[#EBEBEB]'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-display font-bold text-2xl text-[#111] tracking-tight flex items-center gap-1">
          Jump<span style={{ color: '#E8521A' }}>start</span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              location.pathname === '/' ? 'text-[#111]' : 'text-[#999] hover:text-[#111]'
            }`}
          >
            Home
          </Link>
          <Link
            to="/stores"
            className={`text-sm font-medium transition-colors ${
              location.pathname === '/stores' ? 'text-[#111]' : 'text-[#999] hover:text-[#111]'
            }`}
          >
            Stores
          </Link>
        </div>

        {/* CTA */}
        <Link
          to="/stores"
          className="text-sm font-semibold px-5 py-2.5 rounded-lg text-white transition-all hover:opacity-90 hover:-translate-y-px"
          style={{ background: '#E8521A' }}
        >
          Start Selling
        </Link>
      </div>
    </nav>
  )
}
