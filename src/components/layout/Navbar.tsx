import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { useActiveSection } from '../../hooks/useActiveSection'

const NAV_LINKS = [
  { label: 'About', sectionId: 'about', route: '/about' },
  { label: 'Services', sectionId: 'services', route: '/services' },
  { label: 'Portfolio', sectionId: 'portfolio', route: '/work' },
  { label: 'Testimonials', sectionId: 'testimonials', route: '/#testimonials' },
  { label: 'Contact', sectionId: 'contact', route: '/contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const activeSection = useActiveSection(isHome)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleEsc)
    function handleEsc(e: KeyboardEvent) {
      onKey(e)
    }
    return () => window.removeEventListener('keydown', handleEsc)
  }, [mobileOpen])

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false)
    if (isHome) {
      const target = document.getElementById(sectionId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    navigate(`/#${sectionId}`)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050507]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#0066FF] via-[#2E85FF] to-white transition-[width] duration-100"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => {
              if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded-xl"
            aria-label="WebNest Studio Home"
          >
            <Logo theme="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/10 px-2 py-1.5 backdrop-blur-md"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                (isHome && activeSection === item.sectionId) ||
                (!isHome && location.pathname === item.route)
              return (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleNavClick(item.sectionId)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0066FF] text-white shadow-[0_0_20px_rgba(0,102,255,0.45)]'
                      : 'text-zinc-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/work"
              className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors px-3 py-2"
            >
              <span>All Case Studies</span>
            </Link>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white text-[#050507] px-5 py-2.5 text-sm font-semibold hover:bg-[#0066FF] hover:text-white transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.12)] hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white hover:border-[#0066FF] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050507]/98 backdrop-blur-2xl px-4 py-6 space-y-2">
          {NAV_LINKS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleNavClick(item.sectionId)}
              className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-base font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-4 w-4 text-[#2E85FF]" />
            </button>
          ))}
          <div className="pt-3 grid grid-cols-2 gap-3">
            <Link
              to="/work"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-full border border-white/15 py-3 text-sm font-semibold text-white"
            >
              Case Studies
            </Link>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0066FF] py-3 text-sm font-semibold text-white cursor-pointer"
            >
              <span>Start Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
