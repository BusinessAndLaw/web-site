'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
export function reveal(block: Element) {
  if (!block.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return
  return block.animate(
    [
      { opacity: 0, translate: '0 20px' },
      { opacity: 1, translate: '0 0' },
    ],
    { duration: 560, easing: 'cubic-bezier(.22,.75,.22,1)' },
  )
}
export default function Reveal() {
  const path = usePathname()
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const seen = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const node = entry.target
        if (entry.isIntersecting && seen.has(node) && !node.contains(document.activeElement)) reveal(node)
        seen.add(node)
      }
    })
    document
      .querySelectorAll(
        '.quick,#news,.admissions .wrap,#programs,.feature,#life,.digital .wrap,.reach .wrap,.related',
      )
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [path])
  return null
}
