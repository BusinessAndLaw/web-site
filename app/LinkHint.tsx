'use client'
import { useLinkStatus } from 'next/link'

// Keep the server-rendered page readable while a client navigation is pending.
export default function LinkHint() {
  const { pending } = useLinkStatus()
  return pending ? (
    <span className="link-hint skeleton-line" role="status">
      <span className="sr-only">Загрузка страницы</span>
    </span>
  ) : null
}
