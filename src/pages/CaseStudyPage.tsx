import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { PORTFOLIO_PROJECTS } from '../data/agencyData'
import { usePageMeta } from '../hooks/usePageMeta'

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug)

  usePageMeta(
    project ? `${project.title} — WebNest Studio` : 'Case Study Not Found — WebNest Studio',
    project ? project.summary : 'Explore WebNest Studio WordPress case studies.'
  )

  if (!project) {
    return (
      <div className="min-h-[75vh] bg-[#050507] text-white flex flex-col items-center justify-center px-4 pt-24 text-center">
        <h1 className="text-3xl font-bold">Case Study Not Found</h1>
        <p className="mt-3 text-zinc-400">
          The project you requested does not exist or has been archived.
        </p>
        <Link
          to="/work"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-[#050507] text-white pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Case Studies</span>
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.18em]">
          <span className="rounded-full bg-[#0066FF]/15 border border-[#0066FF]/35 px-3.5 py-1 text-[#2E85FF]">
            {project.category}
          </span>
          <span className="text-zinc-400">{project.client}</span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-400">{project.year}</span>
        </div>

        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-zinc-300 leading-relaxed max-w-3xl">
          {project.summary}
        </p>

        <div className="mt-10 rounded-3xl overflow-hidden border border-white/15 bg-[#0D0E12]">
          <img src={project.image} alt={project.imageAlt} className="w-full object-cover" />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl bg-[#0D0E12] border border-white/10 p-6"
            >
              <div className="text-3xl font-extrabold text-[#2E85FF] font-display">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-mono uppercase tracking-wider text-zinc-400">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-[#0D0E12] border border-white/10 p-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              01 / The Challenge
            </h2>
            <p className="mt-4 text-base text-zinc-300 leading-relaxed">{project.challenge}</p>
          </div>

          <div className="rounded-3xl bg-[#0D0E12] border border-white/10 p-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E85FF]">
              02 / WordPress Solution
            </h2>
            <p className="mt-4 text-base text-zinc-300 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-white/[0.03] border border-white/10 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 mb-3">
              Delivered Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.wpStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0E12] border border-white/15 px-3.5 py-1.5 text-xs text-zinc-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0066FF]" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#2E85FF] transition-colors shrink-0 cursor-pointer"
          >
            <span>Plan a Similar Build</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  )
}
