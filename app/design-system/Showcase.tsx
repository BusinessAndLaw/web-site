'use client'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Info,
  X,
} from 'lucide-react'
import { ProgramCard, programs } from '../ProgramCard'
import { StoryCard } from '../Stories'
import news from '../news.json'
import Filters from '../Filters'
import { reveal } from '../Reveal'

const colors = [
  'navy',
  'navy-deep',
  'accent',
  'steel',
  'surface',
  'mist',
  'border',
  'ink',
  'muted',
  'white',
  'error',
  'success',
]
const links = [
  ['type', 'Типографика'],
  ['colors', 'Палитра'],
  ['actions', 'Действия'],
  ['examples', 'Карточки'],
  ['data', 'Таблица'],
  ['fields', 'Поля'],
  ['states', 'Состояния'],
]
const states = ['Готово', 'Загрузка', 'Нет данных', 'Ошибка']
const perPage = 3

export default function Showcase() {
  const [values, setValues] = useState<string[]>([])
  const [page, setPage] = useState(0)
  const [state, setState] = useState(states[0])
  const [query, edit] = useState('')
  const modal = useRef<HTMLDialogElement>(null)
  const sample = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const css = getComputedStyle(document.documentElement)
    setValues(colors.map((key) => css.getPropertyValue('--color-' + key).trim()))
  }, [])
  const items = programs.filter(([group, code, name]) =>
    [group, code, name].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  const pages = Math.ceil(items.length / perPage)
  return (
    <div className="showcase">
      <div className="crumbs">
        <a href="/">Главная</a>
        <ChevronRight />
        Дизайн-система
      </div>
      <h1>Дизайн-система БИП</h1>
      <div className="spec-layout">
        <aside aria-label="На странице">
          {links.map(([id, text]) => (
            <a href={'#' + id} key={id}>
              {text}
            </a>
          ))}
        </aside>
        <div className="samples">
          <section id="type">
            <h2>Типографика</h2>
            <h3>Как поступить в техникум</h3>
            <h4>Приёмная комиссия</h4>
            <p>
              Заголовки набраны шрифтом Manrope. Для основного текста, навигации и подписей используем Inter.
              Размеры меняются вместе с шириной окна.
            </p>
            <small>Код специальности · 09.02.07</small>
          </section>
          <section id="colors">
            <h2>Палитра</h2>
            <div className="swatches">
              {colors.map((k, i) => (
                <div key={k}>
                  <div style={{ background: 'var(--color-' + k + ')' }} />
                  <strong>{k}</strong>
                  <small>{values[i]}</small>
                </div>
              ))}
            </div>
          </section>
          <section id="actions">
            <h2>Действия</h2>
            <div className="demo-row">
              <button className="button" onClick={() => modal.current?.showModal()}>
                Открыть окно
              </button>
              <button className="button" disabled>
                Недоступно
              </button>
              <a className="textlink" href="/news">
                Все новости <ArrowRight />
              </a>
            </div>
            <div className="demo-row demo-dark">
              <a className="cta" href="/#programs">
                Выбрать специальность <ArrowRight />
              </a>
              <a className="secondary" href="/#contacts">
                Контакты
              </a>
            </div>
            <dialog aria-labelledby="modal-heading" ref={modal}>
              <div className="section-head">
                <h3 id="modal-heading">Пример окна</h3>
                <button aria-label="Закрыть окно" onClick={() => modal.current?.close()}>
                  <X />
                </button>
              </div>
              <p>Нажмите Escape или кнопку закрытия, чтобы вернуться к примерам.</p>
            </dialog>
          </section>
          <section id="examples">
            <h2>Карточки</h2>
            <div ref={sample} className="demo-pair">
              <ProgramCard entry={programs[2]} />
              <StoryCard item={news[1]} />
            </div>
            <button
              className="textlink"
              onClick={() => {
                if (sample.current) reveal(sample.current)
              }}
            >
              Повторить анимацию <ArrowRight />
            </button>
            <div className="file-row">
              <FileText />
              <div>
                <strong>Образец документа</strong>
                <small>PDF · 320 КБ · 15 мая 2026</small>
              </div>
            </div>
            <small>Пример оформления файла с условными данными</small>
          </section>
          <section id="data">
            <h2>Таблица</h2>
            <label>
              Поиск по специальностям
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  edit(event.target.value)
                  setPage(0)
                }}
                placeholder="Код или название"
              />
            </label>
            <table>
              <thead>
                <tr>
                  <th scope="col">Код</th>
                  <th scope="col">Специальность</th>
                </tr>
              </thead>
              <tbody>
                {items.slice(page * perPage, (page + 1) * perPage).map(([, code, name, url]) => (
                  <tr key={code}>
                    <td>{code}</td>
                    <td>
                      <a href={'https://spobip-bel.ru/students/specialties/' + url + '/'}>
                        {name}
                        <ArrowUpRight />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="demo-row">
              <button
                className="square"
                aria-label="Назад"
                disabled={!page}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft />
              </button>
              <span role="status">
                {items.length ? 'Страница ' + (page + 1) + ' из ' + pages : 'Нет совпадений'}
              </span>
              <button
                className="square"
                aria-label="Дальше"
                disabled={page + 1 >= pages}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight />
              </button>
            </div>
          </section>
          <section id="fields">
            <h2>Поля</h2>
            <p>Поля работают только на этой странице. Введённые данные никуда не отправляются.</p>
            <label>
              Раздел
              <select defaultValue="Новости">
                <option>Новости</option>
                <option>Специальности</option>
              </select>
            </label>
            <label>
              Описание
              <textarea rows={2} placeholder="Пример текста" />
            </label>
            <div className="demo-row">
              <label>
                <input type="checkbox" /> Показать подписи
              </label>
              <label>
                <input type="radio" name="view" defaultChecked /> Сетка
              </label>
              <label>
                <input type="radio" name="view" /> Список
              </label>
            </div>
            <div className="office-list">
              <details>
                <summary>
                  Пример раскрытия
                  <ChevronDown />
                </summary>
                <div className="office-body">
                  <p>Повторное нажатие сворачивает текст. Клавиши Enter и пробел работают так же.</p>
                </div>
              </details>
            </div>
          </section>
          <section id="states">
            <h2>Состояния</h2>
            <Filters label="Пример состояния" options={states} value={state} choose={setState} />
            <div role="status">
              {state === states[0] && (
                <div className="demo-row success">
                  <Check />
                  Материал готов к просмотру
                </div>
              )}
              {state === states[1] && (
                <div>
                  <span className="sr-only">Загрузка</span>
                  <div className="skeleton-line" />
                  <div className="skeleton-line" />
                </div>
              )}
              {state === states[2] && (
                <div className="no-results">
                  <h3>Ничего не найдено</h3>
                  <button className="more" onClick={() => setState(states[0])}>
                    Сбросить фильтры
                  </button>
                </div>
              )}
              {state === states[3] && (
                <div className="issue">
                  <label>
                    Название
                    <input aria-invalid="true" aria-describedby="hint" readOnly />
                  </label>
                  <div className="demo-row" id="hint">
                    <Info />
                    Укажите название материала
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
