'use client'

import { useEffect, useRef, useState, type ComponentProps } from 'react'

export default function Photo({ src, alt = '', className = '', ...props }: ComponentProps<'img'>) {
  const ref = useRef<HTMLImageElement>(null)
  const [status, setStatus] = useState('pending')
  useEffect(() => {
    // Cached and server-rendered images can finish before hydration.
    const image = ref.current
    if (image?.complete) setStatus(image.naturalWidth ? 'ready' : 'failed')
  }, [src])
  return (
    <img
      {...props}
      ref={ref}
      alt={alt}
      src={src}
      className={className}
      data-photo={status}
      onLoad={() => setStatus('ready')}
      onError={() => setStatus('failed')}
    />
  )
}
