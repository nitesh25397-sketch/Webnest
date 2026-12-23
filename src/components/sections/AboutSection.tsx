import { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import aboutStudio from '../../assets/about-studio.jpg'
import aboutTeam from '../../assets/about-team.jpg'
import { PROCESS_STEPS } from '../../data/agencyData'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

interface AboutSectionProps {
  onContactClick?: () => void
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  const [activeStep, setActiveStep] = useState(0)
  const currentStep = PROCESS_STEPS[activeStep]

  return (
    <section id="about" className="relative bg-white text-[#050507] py-20 sm:py-28 bg-grid-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Narrative + Interactive Workflow */}
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <SectionHeading
                eyebrow="About WebNest Studio"
                title="Senior WordPress architects—never bloated off-the-shelf themes."
                description="Most agencies install a heavy multipurpose theme and 35 plugins. We approach WordPress as a disciplined software platform: bespoke visual systems, clean custom blocks, and relentless attention to speed and SEO."
                theme="light"
              />
            </Reveal>

            <Reveal delayMs={100}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-200 bg-[#F7F8FA] p-5">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#0066FF]">
                    Design Discipline
                  </div>
                  <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                    Swiss grid precision, editorial typography, and accessible contrast tailored to
                    turn visitors into qualified pipeline.
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-[#F7F8FA] p-5">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#0066FF]">
                    Editorial Autonomy
                  </div>
                  <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                    Your marketing team ships new pages in minutes using locked, reusable Gutenberg
                    and Elementor Pro components.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Interactive 4-Step Studio Process */}
            <Reveal delayMs={160}>
              <div className="rounded-3xl bg-[#050507] text-white p-6 sm:p-7 border border-black/10 shadow-[0_24px_60px_rgba(5,5,7,0.14)]">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#2E85FF]">
                    How We Build
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {currentStep.duration}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 mb-6" role="tablist" aria-label="Agency workflow steps">
                  {PROCESS_STEPS.map((item, index) => {
                    const selected = index === activeStep
                    return (
                      <button
                        key={item.step}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveStep(index)}
                        className={`rounded-xl py-2.5 px-2 text-center font-mono text-xs font-semibold transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#0066FF] text-white shadow-[0_0_20px_rgba(0,102,255,0.45)]'
                            : 'bg-white/[0.06] text-zinc-400 hover:text-white hover:bg-white/[0.1]'
                        }`}
                      >
                        Step {item.step}
                      </button>
                    )
                  })}
                </div>

                <h3 className="text-xl font-bold text-white">{currentStep.title}</h3>
                <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                  {currentStep.description}
                </p>

                <div className="mt-5 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                  {currentStep.artifacts.map((artifact) => (
                    <span
                      key={artifact}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs text-zinc-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0066FF]" />
                      {artifact}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Dual Editorial Studio Photography */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal delayMs={120}>
              <div className="relative rounded-3xl overflow-hidden border border-zinc-200 shadow-[0_24px_70px_rgba(5,5,7,0.1)] group">
                <div className="aspect-[16/11] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={aboutStudio}
                    alt="WebNest Studio minimalist architectural workspace with dual-monitor design workstations"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#050507]/85 backdrop-blur-md border border-white/15 px-5 py-4 text-white flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E85FF]">
                      Senior-Only Pods
                    </div>
                    <div className="text-sm font-semibold mt-0.5">
                      Principal UI/UX Designers + Staff WordPress Engineers
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#0066FF] px-3 py-1 font-mono text-xs font-semibold">
                    Est. 2019
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={200}>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
                <div className="sm:col-span-7 rounded-3xl overflow-hidden border border-zinc-200 group">
                  <img
                    src={aboutTeam}
                    alt="WebNest Studio lead designer and WordPress architect reviewing wireframe prints"
                    className="h-full w-full min-h-[220px] object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="sm:col-span-5 rounded-3xl bg-[#F7F8FA] border border-zinc-200 p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-3xl font-extrabold font-display text-[#050507]">
                      100%
                    </div>
                    <div className="mt-1 text-sm font-semibold text-zinc-800">
                      In-House Senior Craft
                    </div>
                    <p className="mt-2 text-xs text-zinc-600 leading-relaxed">
                      Direct Slack &amp; Figma collaboration with the senior team designing and coding
                      your WordPress build.
                    </p>
                  </div>
                  {onContactClick && (
                    <button
                      type="button"
                      onClick={onContactClick}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:text-[#050507] transition-colors cursor-pointer"
                    >
                      <span>Meet Your Team</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
