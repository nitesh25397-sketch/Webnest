import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { HeroSection } from '../components/sections/HeroSection'
import { CapabilitiesMarquee } from '../components/sections/CapabilitiesMarquee'
import { AboutSection } from '../components/sections/AboutSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { PortfolioSection } from '../components/sections/PortfolioSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { ContactSection } from '../components/sections/ContactSection'
import { CaseStudyModal } from '../components/ui/CaseStudyModal'
import { SERVICES, type PortfolioProject } from '../data/agencyData'
import { usePageMeta } from '../hooks/usePageMeta'

export function HomePage() {
  usePageMeta(
    'WebNest Studio — Senior WordPress & Digital Design Agency',
    'WebNest Studio designs and engineers bespoke WordPress themes, Elementor Pro systems, WooCommerce stores, and high-converting digital experiences.'
  )

  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title)
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null)
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '')
      const el = document.getElementById(targetId)
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 60)
      }
    }
  }, [location.hash])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle)
    scrollTo('contact')
  }

  const handleStartSimilar = (project: PortfolioProject) => {
    if (project.category === 'WooCommerce') {
      setSelectedService('High-Converting WooCommerce')
    } else if (project.category === 'SaaS & Web Apps') {
      setSelectedService('Headless WordPress + React')
    } else if (project.category === 'Design Systems') {
      setSelectedService('Elementor Pro Design Systems')
    } else {
      setSelectedService('Custom WordPress & Block Themes')
    }
    setActiveProject(null)
    window.setTimeout(() => scrollTo('contact'), 120)
  }

  return (
    <>
      <HeroSection
        onExploreWork={() => scrollTo('portfolio')}
        onStartProject={() => scrollTo('contact')}
      />
      <CapabilitiesMarquee />
      <AboutSection onContactClick={() => scrollTo('contact')} />
      <ServicesSection onSelectService={handleSelectService} />
      <PortfolioSection onSelectProject={setActiveProject} />
      <TestimonialsSection />
      <ContactSection selectedService={selectedService} />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStartSimilar={handleStartSimilar}
      />
    </>
  )
}
