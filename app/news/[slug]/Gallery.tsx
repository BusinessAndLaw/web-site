'use client'
import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Link2, Maximize2, X } from 'lucide-react'
import Photo from '../../Photo'

export function Share() {
  const [status, set] = useState('')
  const [fallback, url] = useState('')
  return (
    <div className="share">
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href)
            set('Ссылка скопирована')
            setTimeout(() => set(''), 2500)
          } catch {
            url(location.href)
          }
        }}
      >
        <Link2 />
        <span aria-live="polite">{status || 'Скопировать ссылку'}</span>
      </button>
      {fallback && (
        <input
          aria-label="Ссылка на публикацию"
          readOnly
          onFocus={(e) => e.target.select()}
          value={fallback}
        />
      )}
    </div>
  )
}
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [i, show] = useState(0)
  const box = useRef<HTMLDialogElement>(null)
  const step = (by: number) => show((prev) => (prev + by + images.length) % images.length)
  const layers = images.map((src, n) => (
    <Photo
      key={src}
      src={src}
      className="gallery-frame"
      alt={title + ', фото ' + (n + 1)}
      aria-hidden={i !== n}
      fetchPriority={n === 0 ? 'high' : 'auto'}
    />
  ))
  const controls = (
    <div className="photo-controls">
      <button aria-label="Предыдущая фотография" onClick={() => step(-1)}>
        <ArrowLeft />
      </button>
      <span aria-live="polite">
        {i + 1} / {images.length}
      </span>
      <button aria-label="Следующая фотография" onClick={() => step(1)}>
        <ArrowRight />
      </button>
    </div>
  )
  function keys(e: React.KeyboardEvent) {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  return (
    <div className="photos" onKeyDown={keys}>
      <div className="viewer">
        {layers}
        <button className="zoom" aria-label="Увеличить фотографию" onClick={() => box.current?.showModal()}>
          <Maximize2 />
        </button>
        {controls}
      </div>
      <div className="previews">
        {images.map((img, n) => (
          <button key={img} aria-label={'Фото ' + (n + 1)} aria-pressed={i === n} onClick={() => show(n)}>
            <Photo src={img} alt="" />
          </button>
        ))}
      </div>
      <dialog
        aria-label="Просмотр фотографий"
        ref={box}
        onClick={(e) => {
          if (e.target === box.current) box.current?.close()
        }}
      >
        <button className="zoom" aria-label="Закрыть" onClick={() => box.current?.close()}>
          <X />
        </button>
        {layers}
        {controls}
      </dialog>
    </div>
  )
}
