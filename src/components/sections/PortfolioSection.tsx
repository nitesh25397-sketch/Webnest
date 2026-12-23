import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Eye } from 'lucide-react'
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../../data/agencyData'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const CATEGORIES = ['All', 'WordPress', 'WooCommerce', 'SaaS & Web Apps', 'Design Systems'] as const

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void
  showAllLink?: boolean
}

export function PortfolioSection({
  onSelectProject,
  showAllLink = true,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All')

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory)

  return (
    <section id="portfolio" className="bg-[#F7F8FA] text-[#050507] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <Reveal>
            <SectionHeading
              eyebrow="Selected Case Studies"
              title="Websites crafted to look unmistakable and convert relentlessly."
              description="Explore recent WordPress, WooCommerce, and Headless React platforms launched for ambitious teams."
              theme="light"
            />
          </Reveal>

          {showAllLink && (
            <Reveal delayMs={100}>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-[#050507] hover:border-[#0066FF] hover:text-[#0066FF] transition-colors shrink-0"
              >
                <span>View Full Archive</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          )}
        </div>

        {/* Filter Pills */}
        <Reveal delayMs={80}>
          <div
            className="flex flex-wrap items-center gap-2 mb-10"
            role="tablist"
            aria-label="Filter portfolio by category"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#050507] text-white shadow-[0_8px_24px_rgba(5,5,7,0.18)]'
                      : 'bg-white text-zinc-600 border border-zinc-200 hover:border-[#0066FF] hover:text-[#0066FF]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project, index) => (
            <Reveal key={project.slug} delayMs={index * 70}>
              <article className="group h-full flex flex-col rounded-3xl bg-white border border-zinc-200/90 overflow-hidden shadow-[0_10px_30px_rgba(5,5,7,0.04)] hover:shadow-[0_24px_60px_rgba(0,102,255,0.12)] hover:border-[#0066FF]/40 transition-all duration-300">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0E12] text-left cursor-pointer"
                  aria-label={`Inspect ${project.title} case study`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#0066FF] px-4 py-2 text-xs font-semibold text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_20px_rgba(0,102,255,0.5)]">
                    <Eye className="h-3.5 w-3.5" />
                    <span>Inspect Build</span>
                  </span>
                </button>

                <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider">
                      <span className="text-[#0066FF] font-semibold">{project.category}</span>
                      <span className="text-zinc-400">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold text-[#050507] group-hover:text-[#0066FF] transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-zinc-100">
                    <div className="grid grid-cols-3 gap-2 mb-5">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="text-base font-bold font-display text-[#050507]">
                            {m.value}
                          </div>
                          <div className="text-[11px] leading-snug text-zinc-500">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#050507] hover:text-[#0066FF] transition-colors cursor-pointer"
                      >
                        <span>Quick Preview</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                      <Link
                        to={`/work/${project.slug}`}
                        className="text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-[#0066FF] transition-colors"
                      >
                        Case Study →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
