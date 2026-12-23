import { useLocation } from 'react-router-dom'
import { ContactSection } from '../components/sections/ContactSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function ContactPage() {
  usePageMeta(
    'Contact & Project Scope — WebNest Studio',
    'Start a custom WordPress, Elementor Pro, or WooCommerce project with WebNest Studio.'
  )

  const location = useLocation()
  const state = location.state as { selectedService?: string } | null

  return (
    <div className="pt-20">
      <ContactSection selectedService={state?.selectedService} />
    </div>
  )
}
