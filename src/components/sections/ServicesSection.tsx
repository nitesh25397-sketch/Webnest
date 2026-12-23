import {
  ArrowUpRight,
  Blocks,
  Check,
  Code2,
  Gauge,
  Layers,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import { SERVICES, type ServiceItem } from '../../data/agencyData'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const props = { className: 'h-6 w-6' }
  switch (name) {
    case 'blocks':
      return <Blocks {...props} />
    case 'layers':
      return <Layers {...props} />
    case 'shopping':
      return <ShoppingBag {...props} />
    case 'gauge':
      return <Gauge {...props} />
    case 'code':
      return <Code2 {...props} />
    case 'shield':
      return <ShieldCheck {...props} />
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#050507] text-white py-20 sm:py-28 border-t border-white/10"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-[#0066FF]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <Reveal>
            <SectionHeading
              eyebrow="Specialized Capabilities"
              title="WordPress services engineered for speed, scale, and clarity."
              description="Whether you need a custom Gutenberg design system, an Elementor Pro flagship, or a high-converting WooCommerce engine, every build follows strict performance and UI standards."
              theme="dark"
            />
          </Reveal>

          <Reveal delayMs={120}>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-3.5 text-sm text-zinc-300">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0066FF]" />
              <span>Click any service to pre-fill your project scope</span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 70}>
              <article className="group relative h-full flex flex-col justify-between rounded-3xl bg-[#0D0E12] border border-white/10 p-7 sm:p-8 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0066FF]/70 hover:shadow-[0_20px_60px_rgba(0,102,255,0.16)]">
                {/* Top animated electric blue accent bar */}
                <span
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#0066FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0066FF]/12 border border-[#0066FF]/30 text-[#2E85FF] group-hover:bg-[#0066FF] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(0,102,255,0.5)] transition-all duration-300">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="font-mono text-xs tracking-widest text-zinc-500 group-hover:text-[#2E85FF] transition-colors">
                      {service.number} • {service.timeline}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#2E85FF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-mono text-[#2E85FF]/90">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-zinc-300">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0066FF]/15 text-[#2E85FF]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="w-full inline-flex items-center justify-between rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white group-hover:bg-[#0066FF] group-hover:border-[#0066FF] transition-all duration-300 cursor-pointer"
                  >
                    <span>Scope This Service</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
