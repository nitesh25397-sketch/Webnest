import { useState } from 'react'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../../data/agencyData'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = TESTIMONIALS[activeIndex]

  const prev = () =>
    setActiveIndex((idx) => (idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActiveIndex((idx) => (idx + 1) % TESTIMONIALS.length)

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#0D0E12] text-white py-20 sm:py-28 border-t border-white/10"
    >
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 h-[360px] w-[520px] rounded-full bg-[#0066FF]/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <Reveal>
            <SectionHeading
              eyebrow="Client Proof"
              title="Trusted by founders, marketing leads, and managing partners."
              description="Measurable lifts in Core Web Vitals, editorial autonomy, and inbound conversion."
              theme="dark"
            />
          </Reveal>

          <Reveal delayMs={100}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-[#2E85FF]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium text-zinc-300">
                4.96/5 Client Rating across 140+ launches
              </span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Spotlight Quote Card */}
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-[#050507] border border-white/15 p-8 sm:p-10 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0066FF]/15 border border-[#0066FF]/35 text-[#2E85FF]">
                    <Quote className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-[#0066FF]/15 border border-[#0066FF]/30 px-4 py-1.5 text-xs font-mono text-[#2E85FF]">
                    {current.impactMetric}
                  </span>
                </div>

                <blockquote className="mt-7 text-xl sm:text-2xl font-medium leading-relaxed text-white">
                  “{current.quote}”
                </blockquote>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold text-white">{current.author}</div>
                  <div className="text-sm text-zinc-400">
                    {current.role}, <span className="text-zinc-200">{current.company}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white hover:border-[#0066FF] hover:bg-[#0066FF] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white hover:border-[#0066FF] hover:bg-[#0066FF] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Selectable Client Roster */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {TESTIMONIALS.map((item, idx) => {
              const selected = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${
                    selected
                      ? 'bg-[#0066FF] border-[#0066FF] text-white shadow-[0_14px_40px_rgba(0,102,255,0.35)]'
                      : 'bg-white/[0.03] border-white/10 text-zinc-300 hover:border-[#0066FF]/50 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-base text-white">{item.company}</span>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        selected ? 'bg-black/25 text-white' : 'bg-white/[0.06] text-[#2E85FF]'
                      }`}
                    >
                      {item.impactMetric}
                    </span>
                  </div>
                  <div
                    className={`mt-1 text-xs ${selected ? 'text-blue-100' : 'text-zinc-400'}`}
                  >
                    {item.author} • {item.projectType}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
