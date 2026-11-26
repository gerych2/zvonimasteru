import { useEffect } from 'react'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Плавное появление блоков с классом .rv, когда они попадают на экран
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return
      e.target.classList.add('in')
      io.unobserve(e.target)
    }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll('.rv').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}
