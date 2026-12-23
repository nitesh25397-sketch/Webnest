import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta('404 — WebNest Studio', 'Page not found on WebNest Studio.')

  return (
    <section className="min-h-[80vh] bg-[#050507] text-white flex flex-col items-center justify-center px-4 text-center pt-20">
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2E85FF]">
        Error 404
      </span>
      <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold tracking-tight">
        Page not found.
      </h1>
      <p className="mt-4 text-zinc-400 max-w-md">
        The route you’re looking for doesn’t exist or has moved. Let’s get you back to the studio.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#2E85FF] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </section>
  )
}
