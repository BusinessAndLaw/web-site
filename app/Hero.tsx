'use client'

import { useEffect, useRef, useState } from 'react'
import Header from './Header'
import Photo from './Photo'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'

const site = 'https://spobip-bel.ru'

const slides = [
  {
    photo: 12,
    alt: 'Студенты техникума на занятии в аудитории',
    title: 'Техникум\n«Бизнес и Право»',
    text: 'Среднее профессиональное образование в Белореченске с 1995 года.',
    main: ['Выбрать специальность', '#programs'],
    secondary: ['О техникуме', '#about'],
  },
  {
    photo: 26,
    alt: 'Студенты работают над заданием в команде',
    title: 'От занятий\nк практике',
    text: 'Как проходит практика по вашей специальности и где найти учебные материалы.',
    main: ['О практике', site + '/students/practice/'],
    secondary: ['Студентам', '#students'],
  },
  {
    photo: 30,
    alt: 'Студенты выступают на сцене техникума',
    title: 'Жизнь\nтехникума',
    text: 'Конкурсы, встречи и проекты студентов. Узнайте, чем живёт техникум после занятий.',
    main: ['Читать новости', '/news'],
    secondary: ['Мероприятия', '#life'],
  },
]
const delay = 8000

export default function Hero({ high, onContrast }: { high: boolean; onContrast: () => void }) {
  const [index, setIndex] = useState(0)
  const [mobile, setMobile] = useState(false)
  const [menu, setMenu] = useState('')
  const [reduced, setReduced] = useState(false)
  const [paused, setPaused] = useState(false)
  const [away, setAway] = useState(false)
  const [focused, setFocused] = useState(false)
  const start = useRef<[number, number] | null>(null)
  const slide = slides[index]
  const stopped = reduced || paused || mobile || !!menu || away || focused

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(motion.matches)
    update()
    const visibility = () => setAway(document.hidden || window.scrollY >= innerHeight)
    motion.addEventListener('change', update)
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('scroll', visibility, { passive: true })
    return () => {
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('scroll', visibility)
    }
  }, [])
  const step = (amount: number) => setIndex((i) => (i + amount + slides.length) % slides.length)
  return (
    <section
      className="hero"
      aria-label="Главные материалы"
      aria-roledescription="Карусель"
      onTouchStart={(e) => {
        const t = e.touches[0]
        start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null
      }}
      onTouchCancel={() => (start.current = null)}
      onTouchEnd={(e) => {
        if (!start.current || mobile || menu) return
        const t = e.changedTouches[0],
          dx = t.clientX - start.current[0],
          dy = t.clientY - start.current[1]
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) step(dx < 0 ? 1 : -1)
        start.current = null
      }}
    >
      {slides.map(({ photo, alt }, n) => (
        <Photo
          key={photo}
          src={'/campus-' + photo + '.jpg'}
          srcSet={
            '/campus-' + photo + '-1000.webp 1000w, /campus-' + photo + '.jpg ' + [1731, 1440, 1434][n] + 'w'
          }
          sizes="(max-aspect-ratio: 4/5) 125vh, 100vw"
          alt={alt}
          aria-hidden={n !== index}
          fetchPriority={n === 0 ? 'high' : 'low'}
          data-slide={n + 1}
          className={'backdrop ' + (n === index ? 'visible' : '')}
        />
      ))}
      <Header
        high={high}
        onContrast={onContrast}
        menu={menu}
        select={setMenu}
        mobile={mobile}
        toggle={setMobile}
      />
      <div id="content" tabIndex={-1} className="wrap center">
        <div
          className="copy"
          key={index}
          aria-live={stopped ? 'polite' : 'off'}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        >
          <h1>{slide.title}</h1>
          <p>{slide.text}</p>
          <div className="actions">
            <a className="cta" href={slide.main[1]}>
              {slide.main[0]}
              <ArrowUpRight />
            </a>
            <a className="secondary" href={slide.secondary[1]}>
              {slide.secondary[0]}
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
      <div className="wrap controls">
        <div className="count">
          <strong>0{index + 1}</strong> / 0{slides.length}
        </div>
        <div className="timeline" aria-hidden="true">
          <div
            key={index}
            style={{ animationDuration: delay + 'ms', animationPlayState: stopped ? 'paused' : 'running' }}
            onAnimationEnd={() => step(1)}
          />
        </div>
        <button
          disabled={reduced}
          aria-label={
            reduced
              ? 'Автопрокрутка отключена в настройках движения'
              : paused
                ? 'Включить автопрокрутку'
                : 'Остановить автопрокрутку'
          }
          onClick={() => setPaused(!paused)}
        >
          {paused || reduced ? <Play /> : <Pause />}
        </button>
        <button aria-label="Предыдущий слайд" onClick={() => step(-1)}>
          <ArrowLeft />
        </button>
        <button aria-label="Следующий слайд" onClick={() => step(1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  )
}
