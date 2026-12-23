import { useEffect, useRef, useState } from 'react'

export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.08) {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setVisible(true)
      return
    }

    const revealIfInOrAboveViewport = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight * 0.96) {
        setVisible(true)
        return true
      }
      return false
    }

    if (revealIfInOrAboveViewport()) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin: '0px 0px -20px 0px' }
    )

    observer.observe(el)

    const onScrollCheck = () => {
      if (revealIfInOrAboveViewport()) {
        observer.unobserve(el)
        window.removeEventListener('scroll', onScrollCheck)
      }
    }

    window.addEventListener('scroll', onScrollCheck, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScrollCheck)
    }
  }, [threshold])

  return { ref, visible }
}
