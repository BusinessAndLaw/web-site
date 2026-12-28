'use client'
import { useState, useEffect } from 'react'
import { Search, X, ChevronRight, CalendarDays, ArrowUpRight, ChevronDown } from 'lucide-react'
import Filters from '../Filters'
import news from '../news.json'
import { useFilterMotion } from '../useFilterMotion'
import { Lead, StoryCard } from '../Stories'

const topics = ['Все', ...new Set(news.map((n) => n.topic))]
const months = [...new Set(news.map((n) => n.date.slice(0, 7)))]
const clean = (s: string) =>
  s
    .toLowerCase()
    .replaceAll('ё', 'е')
    .replace(/[^a-zа-я0-9]+/g, ' ')
    .trim()
const initial = { topic: 'Все', q: '', month: '', limit: 7 }
export default function Feed() {
  const { results, prepare } = useFilterMotion()
  const [state, set] = useState(initial)
  useEffect(() => {
    function read() {
      const params = new URLSearchParams(location.search)
      const topic = params.get('topic') || '',
        month = params.get('month') || ''
      set({
        q: params.get('q') || '',
        topic: topics.includes(topic) ? topic : 'Все',
        month: months.includes(month) ? month : '',
        limit: Math.min(news.length, Math.max(7, Number(params.get('limit')) || 7)),
      })
    }
    read()
    window.addEventListener('popstate', read)
    return () => window.removeEventListener('popstate', read)
  }, [])
  function change(values: Partial<typeof initial>) {
    const updated = { ...state, limit: 7, ...values }
    if (updated.topic !== state.topic || updated.month !== state.month || updated.limit !== state.limit) {
      prepare(updated.limit > state.limit ? state.limit : 0)
    }
    const params = new URLSearchParams()
    for (const key of Object.keys(initial) as (keyof typeof initial)[])
      if (updated[key] !== initial[key]) params.set(key, String(updated[key]))
    history.replaceState(null, '', location.pathname + (params.size ? '?' + params : ''))
    set(updated)
  }
  const { q, topic, month, limit } = state
  const items = news.filter(
    (n) =>
      (topic === 'Все' || n.topic === topic) &&
      n.date.startsWith(month) &&
      clean(q)
        .split(' ')
        .every((word) => clean([n.title, n.topic, n.lead, ...n.body].join(' ')).includes(word)),
  )
  const featured = !q && !month && topic === 'Все'
  return (
    <section className="feed">
      <div className="crumbs">
        <a href="/">Главная</a>
        <ChevronRight />
        Новости
      </div>
      <div className="section-head">
        <h1>Новости техникума</h1>
        <div className="lookup">
          <Search />
          <input
            type="search"
            aria-label="Поиск по новостям"
            placeholder="Поиск по новостям"
            value={q}
            onChange={(e) => change({ q: e.target.value })}
          />
          {q && (
            <button aria-label="Очистить поиск" onClick={() => change({ q: '' })}>
              <X />
            </button>
          )}
        </div>
      </div>
      <div className="feed-tools">
        <Filters
          label="Рубрики"
          options={topics}
          value={topic}
          choose={(value) => change({ topic: value })}
        />
        <div className="period">
          <CalendarDays />
          <select
            aria-label="Месяц публикации"
            value={month}
            onChange={(e) => change({ month: e.target.value })}
          >
            <option value="">Все месяцы</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {new Date(m + '-01T12:00:00Z')
                  .toLocaleString('ru-RU', { year: 'numeric', month: 'long', timeZone: 'UTC' })
                  .replace(' г.', '')}
              </option>
            ))}
          </select>
          <ChevronDown />
        </div>
      </div>
      <div ref={results} className="filter-results">
        <div role="status" className={featured ? 'sr-only' : 'results'}>
          Найдено публикаций: {items.length}
        </div>
        {featured && <Lead item={items[0]} />}
        {items.length ? (
          <div className="story-grid">
            {items.slice(featured ? 1 : 0, limit).map((n) => (
              <StoryCard key={n.slug} item={n} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h2>Ничего не найдено</h2>
            <p>Попробуйте другое слово или выберите все рубрики.</p>
            <button className="more" onClick={() => change(initial)}>
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
      {items.length > limit && (
        <button className="more" onClick={() => change({ limit: limit + 6 })}>
          Показать ещё <ChevronDown />
        </button>
      )}
      <a className="archive" href="https://spobip-bel.ru/news/">
        Полный архив на сайте техникума <ArrowUpRight />
      </a>
    </section>
  )
}
