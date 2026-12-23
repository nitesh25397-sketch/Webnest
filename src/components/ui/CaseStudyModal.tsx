import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CheckCircle2, Sparkles, X } from 'lucide-react'
import type { PortfolioProject } from '../../data/agencyData'

interface CaseStudyModalProps {
  project: PortfolioProject | null
  onClose: () => void
  onStartSimilar: (project: PortfolioProject) => void
}

export function CaseStudyModal({ project, onClose, onStartSimilar }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D0E12] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study preview"
          className="sticky top-4 float-right mr-4 mt-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 border border-white/15 text-white hover:bg-[#0066FF] hover:border-[#0066FF] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#13151B]">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.18em]">
            <span className="rounded-full bg-[#0066FF]/15 border border-[#0066FF]/35 px-3 py-1 text-[#2E85FF]">
              {project.category}
            </span>
            <span className="text-zinc-400">{project.client}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{project.year}</span>
          </div>

          <h3
            id="case-study-modal-title"
            className="mt-4 text-2xl sm:text-3xl font-bold text-white"
          >
            {project.title}
          </h3>
          <p className="mt-3 text-zinc-300 text-base sm:text-lg leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl bg-[#13151B] border border-white/10 p-4"
              >
                <div className="text-2xl font-bold text-[#2E85FF] font-display">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-mono uppercase tracking-wider text-zinc-400">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
              <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-400">
                The Challenge
              </h4>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
              <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-[#2E85FF]">
                WordPress Architecture
              </h4>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-7">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-400 mb-3">
              Engineered Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.wpStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-3.5 py-1.5 text-xs font-medium text-zinc-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0066FF]" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-9 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              to={`/work/${project.slug}`}
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white hover:border-[#0066FF] hover:bg-white/[0.08] transition-all"
            >
              <span>Full Case Study</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => onStartSimilar(project)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(0,102,255,0.45)] hover:bg-[#2E85FF] transition-all cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>Request a Similar Build</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
