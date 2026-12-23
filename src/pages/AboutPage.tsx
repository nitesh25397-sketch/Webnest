import { useNavigate } from 'react-router-dom'
import { AboutSection } from '../components/sections/AboutSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { STUDIO_STATS } from '../data/agencyData'
import { usePageMeta } from '../hooks/usePageMeta'

export function AboutPage() {
  usePageMeta(
    'About Us — WebNest Studio',
    'Meet WebNest Studio: a senior WordPress and digital design agency focused on clean architecture, speed, and conversion.'
  )

  const navigate = useNavigate()

  return (
    <div className="pt-20">
      <section className="bg-[#050507] text-white py-16 sm:py-24 border-b border-white/10 bg-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E85FF]">
            Studio Profile
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Crafted by senior WordPress designers and systems engineers.
          </h1>
          <p className="mt-5 text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Founded in 2019, WebNest Studio bridges editorial brand design with disciplined
            WordPress engineering—helping teams escape slow, fragile templates.
          </p>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STUDIO_STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5"
              >
                <div className="text-2xl sm:text-3xl font-bold text-[#2E85FF] font-display">
                  {s.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-zinc-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AboutSection onContactClick={() => navigate('/contact')} />
      <TestimonialsSection />
    </div>
  )
}
