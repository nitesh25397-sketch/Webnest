import { ArrowDownRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react'
import heroSculpture from '../../assets/hero-sculpture.jpg'
import heroCraft from '../../assets/hero-craft.jpg'
import { STUDIO_STATS } from '../../data/agencyData'

interface HeroSectionProps {
  onExploreWork: () => void
  onStartProject: () => void
}

export function HeroSection({ onExploreWork, onStartProject }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#050507] text-white pt-28 pb-20 sm:pt-36 sm:pb-28 bg-grid-dark"
    >
      {/* Electric Blue Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[540px] w-[820px] rounded-full bg-[#0066FF]/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[420px] rounded-full bg-[#2E85FF]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] border border-white/15 px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] text-zinc-200">
              <span className="h-2 w-2 rounded-full bg-[#0066FF] shadow-[0_0_10px_#0066FF]" />
              <span>Senior WordPress &amp; Digital Design Agency</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[4.15rem] font-extrabold leading-[1.04] tracking-tight text-white">
              WordPress Craft,{' '}
              <span className="bg-gradient-to-r from-white via-[#7EB5FF] to-[#0066FF] bg-clip-text text-transparent">
                Engineered
              </span>{' '}
              for Conversion.
            </h1>

            <p className="max-w-2xl text-base sm:text-xl text-zinc-300 leading-relaxed">
              WebNest Studio partners with ambitious SaaS, B2B, and commerce brands to design
              bespoke WordPress &amp; Elementor Pro systems—combining editorial typography, clean
              custom blocks, and 99+ Core Web Vitals.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0066FF] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_0_35px_rgba(0,102,255,0.5)] hover:bg-[#2E85FF] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-sm sm:text-base font-semibold text-white hover:border-[#0066FF] hover:bg-white/[0.08] transition-all duration-300 cursor-pointer"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 text-[#2E85FF]" />
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0066FF]" />
                Zero Bloated Templates
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0066FF]" />
                99/100 Speed Guarantee
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0066FF]" />
                4–6 Week Launch Cycles
              </span>
            </div>
          </div>

          {/* Right Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0D0E12] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
              <div className="aspect-[4/4.3] w-full overflow-hidden">
                <img
                  src={heroSculpture}
                  alt="Monolithic black and electric blue architectural 3D form representing WebNest Studio engineering"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/20 to-transparent" />

              {/* Top Floating Status Pill */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-mono text-zinc-200">
                  <Sparkles className="h-3.5 w-3.5 text-[#2E85FF]" />
                  <span>Gutenberg &amp; Elementor Pro</span>
                </span>
                <span className="rounded-full bg-[#0066FF] px-3 py-1 text-[11px] font-mono font-semibold text-white">
                  LCP 0.7s
                </span>
              </div>

              {/* Bottom Inset Craft Preview Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#0D0E12]/90 backdrop-blur-xl border border-white/15 p-3.5 flex items-center gap-3.5 animate-float-slow">
                <img
                  src={heroCraft}
                  alt="Designer sketching responsive WordPress wireframes beside a laptop"
                  className="h-16 w-20 rounded-xl object-cover shrink-0 border border-white/10"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#2E85FF]">
                    Design-First Architecture
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-white truncate">
                    Figma Wireframe to Custom WP Blocks
                  </p>
                  <p className="text-xs text-zinc-400 truncate">
                    WCAG AA accessible • Technical Schema ready
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-10">
          {STUDIO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/[0.03] border border-white/10 px-5 py-5 hover:border-[#0066FF]/50 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-zinc-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
