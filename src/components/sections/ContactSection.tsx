import { useEffect, useState, type FormEvent } from 'react'
import { Check, CheckCircle2, Clock, Copy, Mail, Send, Sparkles } from 'lucide-react'
import { SERVICES } from '../../data/agencyData'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const BUDGET_RANGES = ['$5k – $10k', '$10k – $20k', '$20k – $35k', '$35k+']

interface ContactSectionProps {
  selectedService?: string
}

interface FormState {
  name: string
  email: string
  company: string
  service: string
  budget: string
  message: string
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    service: selectedService || SERVICES[0].title,
    budget: BUDGET_RANGES[1],
    message: '',
  })

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submittedData, setSubmittedData] = useState<FormState | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }))
    }
  }, [selectedService])

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please share a few details about your goals or timeline (15+ characters).'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmittedData(form)
    }, 550)
  }

  const handleCopyBrief = async () => {
    if (!submittedData) return
    const summary = [
      `WebNest Studio Project Brief`,
      `Name: ${submittedData.name}`,
      `Email: ${submittedData.email}`,
      `Company: ${submittedData.company || 'N/A'}`,
      `Service: ${submittedData.service}`,
      `Budget: ${submittedData.budget}`,
      `Notes: ${submittedData.message}`,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const resetForm = () => {
    setSubmittedData(null)
    setErrors({})
    setForm({
      name: '',
      email: '',
      company: '',
      service: selectedService || SERVICES[0].title,
      budget: BUDGET_RANGES[1],
      message: '',
    })
  }

  return (
    <section id="contact" className="bg-white text-[#050507] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Studio Info */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <SectionHeading
                eyebrow="Start a Conversation"
                title="Let’s architect your next flagship WordPress platform."
                description="Tell us about your brand, current bottlenecks, and launch window. A senior WordPress architect will reply within one business day with a tailored roadmap."
                theme="light"
              />
            </Reveal>

            <Reveal delayMs={100}>
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#F7F8FA] border border-zinc-200 p-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066FF] text-white">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#050507]">
                      24-Hour Senior Response
                    </div>
                    <p className="mt-1 text-sm text-zinc-600">
                      You speak directly with the principal designer and lead engineer—no junior
                      sales handoffs.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F7F8FA] border border-zinc-200 p-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#050507] text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#050507]">Direct Studio Desk</div>
                    <a
                      href="mailto:hello@webnest.studio"
                      className="mt-1 inline-block text-sm font-medium text-[#0066FF] hover:underline"
                    >
                      hello@webnest.studio
                    </a>
                    <p className="mt-1 text-xs text-zinc-500">
                      Currently booking 2 new custom builds for next month.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive Form Card */}
          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#050507] text-white p-6 sm:p-10 border border-black/10 shadow-[0_30px_80px_rgba(5,5,7,0.18)]">
              {submittedData ? (
                <div className="py-6 space-y-6" role="status" aria-live="polite">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0066FF]/15 border border-[#0066FF]/40 text-[#2E85FF]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>

                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E85FF]">
                      Inquiry Received
                    </span>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                      Thank you, {submittedData.name}. Your brief is queued.
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
                      We’ve prepared your scope summary for{' '}
                      <span className="text-white font-semibold">{submittedData.service}</span> (
                      {submittedData.budget}). Expect a reply at{' '}
                      <span className="text-[#2E85FF]">{submittedData.email}</span> within 24 hours.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#0D0E12] border border-white/10 p-5 text-sm space-y-2 text-zinc-300">
                    <div>
                      <span className="text-zinc-500 font-mono text-xs uppercase mr-2">
                        Service:
                      </span>
                      {submittedData.service}
                    </div>
                    <div>
                      <span className="text-zinc-500 font-mono text-xs uppercase mr-2">
                        Budget:
                      </span>
                      {submittedData.budget}
                    </div>
                    <div>
                      <span className="text-zinc-500 font-mono text-xs uppercase mr-2">
                        Brief:
                      </span>
                      {submittedData.message}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white hover:border-[#0066FF] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2E85FF] transition-colors cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Submit Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <h3 className="text-xl font-bold text-white">Project Scope Form</h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Tell us what you’re building and we’ll propose the cleanest architecture.
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0066FF]/15 border border-[#0066FF]/35 px-3 py-1 text-[11px] font-mono text-[#2E85FF]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0066FF]" />
                      Available
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value })
                          if (errors.name) setErrors({ ...errors, name: undefined })
                        }}
                        placeholder="Alex Morgan"
                        className="w-full rounded-xl bg-[#0D0E12] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#0066FF] transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value })
                          if (errors.email) setErrors({ ...errors, email: undefined })
                        }}
                        placeholder="alex@company.com"
                        className="w-full rounded-xl bg-[#0D0E12] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#0066FF] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                        Company / Website
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Acme Labs"
                        className="w-full rounded-xl bg-[#0D0E12] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#0066FF] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                        Primary Service
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl bg-[#0D0E12] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0066FF] transition-colors"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title} className="bg-[#0D0E12] text-white">
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2.5">
                      Estimated Budget
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {BUDGET_RANGES.map((range) => {
                        const active = form.budget === range
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setForm({ ...form, budget: range })}
                            className={`rounded-xl py-2.5 px-3 text-xs font-mono font-medium border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#0066FF] border-[#0066FF] text-white shadow-[0_0_20px_rgba(0,102,255,0.4)]'
                                : 'bg-[#0D0E12] border-white/15 text-zinc-300 hover:border-[#0066FF]/60'
                            }`}
                          >
                            {range}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                      Project Goals &amp; Timeline *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value })
                        if (errors.message) setErrors({ ...errors, message: undefined })
                      }}
                      placeholder="Tell us about your current WordPress setup, target launch date, and key conversion goals..."
                      className="w-full rounded-xl bg-[#0D0E12] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#0066FF] transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0066FF] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_0_32px_rgba(0,102,255,0.45)] hover:bg-[#2E85FF] disabled:opacity-60 transition-all cursor-pointer"
                  >
                    <span>{submitting ? 'Sending Brief...' : 'Send Project Inquiry'}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
