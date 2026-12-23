import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, CheckCircle2, Mail, MapPin } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { SERVICES } from '../../data/agencyData'

export function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const location = useLocation()
  const navigate = useNavigate()

  const scrollToSection = (sectionId: string) => {
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    navigate(`/#${sectionId}`)
  }

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error')
      setErrorMsg('Please enter a valid work email address.')
      return
    }
    setStatus('subscribed')
    setErrorMsg('')
    setEmail('')
  }

  return (
    <footer className="bg-[#050507] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top CTA Strip */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0D0E12] via-[#10131C] to-[#08152E] border border-white/10 p-8 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E85FF]">
              WordPress Craft Dispatch
            </span>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Monthly teardowns on Core Web Vitals, Gutenberg &amp; conversion design.
            </h3>
            <p className="mt-2 text-sm text-zinc-400 max-w-xl">
              No fluff—just practical senior WordPress architecture notes from our shipped client builds.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto lg:min-w-[380px]" noValidate>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status === 'error') setStatus('idle')
                }}
                placeholder="you@company.com"
                className="flex-1 rounded-full bg-black/50 border border-white/15 px-5 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#0066FF]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2E85FF] transition-colors cursor-pointer shrink-0"
              >
                <span>Subscribe</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
            {status === 'error' && (
              <p className="mt-2 text-xs text-rose-400 pl-3">{errorMsg}</p>
            )}
            {status === 'subscribed' && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-emerald-400 pl-3">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Subscribed! Look out for our next WordPress architecture note.
              </p>
            )}
          </form>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="WebNest Studio Home">
              <Logo theme="dark" />
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              A senior WordPress &amp; digital design agency engineering fast, accessible, conversion-focused websites for modern brands.
            </p>
            <div className="pt-2 space-y-2 text-sm text-zinc-400">
              <a
                href="mailto:hello@webnest.studio"
                className="inline-flex items-center gap-2 hover:text-[#2E85FF] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#0066FF]" />
                <span>hello@webnest.studio</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#0066FF]" />
                <span>Remote-First Studio • New York &amp; Berlin</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('portfolio')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('testimonials')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Testimonials
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Start a Project
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 mb-4">
              Core Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-zinc-300 hover:text-[#2E85FF] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 mb-4">
              Dedicated Pages
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-zinc-300 hover:text-white transition-colors">
                  Studio Philosophy
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-zinc-300 hover:text-white transition-colors">
                  Services &amp; Process
                </Link>
              </li>
              <li>
                <Link to="/work" className="text-zinc-300 hover:text-white transition-colors">
                  Full Case Study Archive
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-300 hover:text-white transition-colors">
                  Project Scope Planner
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} WebNest Studio. Crafted with WordPress precision &amp; clean code.</p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2 text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Q2/Q3 Booking Open
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-zinc-300 hover:border-[#0066FF] hover:text-white transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
