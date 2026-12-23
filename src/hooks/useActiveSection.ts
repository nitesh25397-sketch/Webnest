import { useEffect, useState } from 'react'

const SECTION_IDS = ['hero', 'about', 'services', 'portfolio', 'testimonials', 'contact']

export function useActiveSection(enabled: boolean) {
  const [activeId, setActiveId] = useState<string>('hero')

  useEffect(() => {
    if (!enabled) return

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleEntries.length > 0) {
          setActiveId(visibleEntries[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [enabled])

  return activeId
}
