import { usePathname } from 'next/navigation'
import { ChevronDown, Eye, Mail, Menu, Phone, X, ArrowUpRight } from 'lucide-react'
import { useRef, useEffect, Fragment } from 'react'
import groups from './navigation.json'

import { address, site } from './routes'
type Props = {
  high: boolean
  onContrast: () => void
  mobile: boolean
  toggle: (value: boolean) => void
  menu: string
  select: (value: string) => void
}

export default function Header({ high, onContrast, mobile, toggle, menu, select }: Props) {
  const path = usePathname()
  const header = useRef<HTMLElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const hoverTimer = useRef<number | undefined>(undefined)
  const preview = useRef('')
  const clearHover = () => window.clearTimeout(hoverTimer.current)
  function hover(title: string) {
    clearHover()
    if (menu === title) return
    const open = () => {
      preview.current = title
      select(title)
    }
    // Allow diagonal travel across adjacent triggers into the open panel.
    if (menu) hoverTimer.current = window.setTimeout(open, 120)
    else open()
  }
  function leave(group: HTMLElement) {
    clearHover()
    hoverTimer.current = window.setTimeout(() => {
      if (group.querySelector(':focus-visible')) return
      preview.current = ''
      select('')
    }, 160)
  }
  const close = () => {
    clearHover()
    preview.current = ''
    select('')
    toggle(false)
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) {
        clearHover()
        preview.current = ''
        select('')
        toggle(false)
      }
    }
    const resize = matchMedia('(max-width: 1199px)')
    const reset = () => {
      clearHover()
      preview.current = ''
      select('')
      toggle(false)
    }
    resize.addEventListener('change', reset)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      clearHover()
      resize.removeEventListener('change', reset)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [select, toggle])
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      clearHover()
      preview.current = ''
      if (menu) {
        if (header.current?.contains(document.activeElement)) {
          header.current.querySelector<HTMLButtonElement>('.group button[aria-expanded=true]')?.focus()
        }
        select('')
      } else if (mobile) {
        opener.current?.focus()
        toggle(false)
      }
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [menu, mobile, select, toggle])
  return (
    <header ref={header}>
      <div className="wrap flex bar">
        <a className="brand" href="/" onClick={close}>
          <img src="/crest.webp" alt="" />
          <span>
            <small>Техникум</small>Бизнес и Право
          </span>
        </a>
        <div className="utility">
          <a href="tel:+78615533913">
            <Phone />
            +7 (861) 553-39-13
          </a>
          <a href="mailto:bip_bel@mail.ru">
            <Mail />
            bip_bel@mail.ru
          </a>
          <button onClick={onContrast} aria-pressed={high}>
            <Eye />
            {high ? 'Обычный режим' : 'Высокий контраст'}
          </button>
        </div>
        <a href={address('/students/admissions-committee/')} className="admission">
          Приёмная комиссия <ArrowUpRight />
        </a>
        <button
          className="menu"
          ref={opener}
          onClick={() => {
            toggle(!mobile)
            select('')
          }}
          aria-controls="navigation"
          aria-expanded={mobile}
        >
          {mobile ? <X /> : <Menu />}
          {mobile ? 'Закрыть' : 'Меню'}
        </button>
      </div>
      <nav
        id="navigation"
        className={mobile ? 'opened' : ''}
        aria-label="Главное меню"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) close()
        }}
      >
        <div className="wrap nav-row">
          {groups.map(({ title, url, items }, i) => {
            const expanded = menu === title
            return (
              <div
                className="group"
                key={url}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse' && matchMedia('(min-width: 1200px)').matches) {
                    hover(items.length ? title : '')
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse' && !mobile) leave(event.currentTarget)
                }}
                onFocus={() => {
                  clearHover()
                  if (!expanded) select('')
                }}
              >
                <a
                  href={address(url)}
                  aria-current={
                    path === address(url)
                      ? 'page'
                      : url === '/news/' && path.startsWith('/news/')
                        ? 'location'
                        : undefined
                  }
                  aria-label={
                    i === 0 ? 'Сведения об ОО — Сведения об образовательной организации' : undefined
                  }
                >
                  {title}
                </a>
                {items.length > 0 && (
                  <>
                    <button
                      aria-label={'Подразделы «' + title + '»'}
                      aria-expanded={expanded}
                      aria-controls={'sub-' + i}
                      onClick={(event) => {
                        clearHover()
                        // The first click after a mouse preview should not immediately dismiss it.
                        const fromPreview = event.detail > 0 && preview.current === title
                        preview.current = ''
                        select(expanded && !fromPreview ? '' : title)
                      }}
                    >
                      <ChevronDown />
                    </button>
                    <div
                      id={'sub-' + i}
                      hidden={!expanded}
                      className={'dropdown ' + (items.length > 7 ? 'wide' : 'compact')}
                    >
                      <div className="wrap dropdown-links">
                        {items.map(([label, href]) =>
                          href === '/students/students/electronic-journal/' ? (
                            <Fragment key={href}>
                              <a href={site + '/students/electronic-journal/'}>{label}</a>
                              <a className="legacy" href={address(href)}>
                                {label} (старый адрес, ошибка 404)
                              </a>
                            </Fragment>
                          ) : (
                            <a key={href} href={address(href)}>
                              {label}
                            </a>
                          ),
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )
          })}
          <div className="mobile-extra">
            <a href={address('/students/admissions-committee/')}>
              Приёмная комиссия <ArrowUpRight />
            </a>
            <button onClick={onContrast} aria-pressed={high}>
              <Eye />
              {high ? 'Обычный режим' : 'Высокий контраст'}
            </button>
            <a href="tel:+78615533913">
              <Phone />
              +7 (861) 553-39-13
            </a>
            <a href="mailto:bip_bel@mail.ru">
              <Mail />
              bip_bel@mail.ru
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
