import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { ServicesSection } from '../components/sections/ServicesSection'
import { FAQS } from '../data/agencyData'
import { usePageMeta } from '../hooks/usePageMeta'

export function ServicesPage() {
  usePageMeta(
    'Services & Process — WebNest Studio',
    'Custom WordPress themes, Elementor Pro design systems, WooCommerce stores, Core Web Vitals optimization, and headless React frontends.'
  )

  const navigate = useNavigate()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="pt-20">
      <ServicesSection
        onSelectService={(title) =>
          navigate('/contact', { state: { selectedService: title } })
        }
      />

      {/* Interactive FAQ Accordion */}
      <section className="bg-white text-[#050507] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0066FF]">
              Technical FAQ
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Common questions from founders &amp; marketing teams
            </h2>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-zinc-200 bg-[#F7F8FA] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-[#050507] hover:text-[#0066FF] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0066FF] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base text-zinc-600 leading-relaxed border-t border-zinc-200/70 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
