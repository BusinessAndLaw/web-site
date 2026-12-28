'use client'

import { useLayoutEffect, useRef } from 'react'

const ease = 'cubic-bezier(.22,.75,.22,1)'

// Measure the currently visible height, even if a previous filter is still settling.
export function useFilterMotion() {
  const results = useRef<HTMLDivElement>(null)
  const pending = useRef<{ height: number; keep: number } | null>(null)
  const running = useRef<Animation[]>([])

  function prepare(keep = 0) {
    const node = results.current
    if (!node || !node.animate) return
    const height = node.getBoundingClientRect().height
    running.current.forEach((animation) => animation.cancel())
    running.current = []
    pending.current = matchMedia('(prefers-reduced-motion: reduce)').matches ? null : { height, keep }
  }

  useLayoutEffect(() => {
    const node = results.current
    const before = pending.current
    pending.current = null
    if (!node || !before) return
    const height = node.getBoundingClientRect().height
    if (Math.abs(height - before.height) > 1) {
      running.current.push(
        node.animate(
          [
            { height: before.height + 'px', overflow: 'clip' },
            { height: height + 'px', overflow: 'clip' },
          ],
          { duration: 420, easing: 'cubic-bezier(.36,0,.24,1)' },
        ),
      )
    }
    // Existing stories stay still when the next batch is appended.
    const cards = node.querySelectorAll<HTMLElement>('.lead-story,.story,.no-results')
    Array.from(cards)
      .slice(before.keep)
      .forEach((card, index) => {
        running.current.push(
          card.animate(
            [
              { opacity: 0, translate: '0 10px' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 350, delay: Math.min(index, 5) * 28, easing: ease, fill: 'backwards' },
          ),
        )
      })
  })
  return { results, prepare }
}
