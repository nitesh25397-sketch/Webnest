import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PortfolioSection } from '../components/sections/PortfolioSection'
import { CaseStudyModal } from '../components/ui/CaseStudyModal'
import type { PortfolioProject } from '../data/agencyData'
import { usePageMeta } from '../hooks/usePageMeta'

export function WorkPage() {
  usePageMeta(
    'Portfolio & Case Studies — WebNest Studio',
    'Browse WebNest Studio case studies across custom WordPress, WooCommerce, SaaS, and multi-brand design systems.'
  )

  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null)
  const navigate = useNavigate()

  return (
    <div className="pt-20">
      <section className="bg-[#050507] text-white py-16 sm:py-20 border-b border-white/10 bg-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E85FF]">
            Case Study Archive
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Selected WordPress &amp; Digital Flagships
          </h1>
          <p className="mt-4 text-lg text-zinc-300 max-w-2xl">
            Filter by platform discipline and inspect the performance, design system, and
            conversion lift behind every launch.
          </p>
        </div>
      </section>

      <PortfolioSection onSelectProject={setActiveProject} showAllLink={false} />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStartSimilar={() => {
          setActiveProject(null)
          navigate('/contact')
        }}
      />
    </div>
  )
}
