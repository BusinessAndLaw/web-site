'use client'
import { useEffect, useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
export default function IndexLinks({ links }: { links: readonly (readonly [string, string])[] }) {
  const [active, setActive] = useState(links[0][0])
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id))
    function update() {
      let id = links[0][0]
      for (const node of sections)
        if (node && node.getBoundingClientRect().top <= Math.min(190, innerHeight * 0.28)) id = node.id
      setActive(id)
    }
    update()
    const size = new ResizeObserver(update)
    for (const node of sections) if (node) size.observe(node)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      size.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [links])
  return (
    <aside className="guide-index" aria-label="На странице">
      {links.map(([id, label]) => (
        <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
          {label}
          <ArrowDownRight />
        </a>
      ))}
    </aside>
  )
}
