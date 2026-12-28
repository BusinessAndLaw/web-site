'use client'
import { useState } from 'react'
import { Search, X, ArrowUpRight, ArrowUp } from 'lucide-react'
import groups from '../navigation.json'
import { address } from '../routes'

const sections = groups[0].items
const extra: Record<string, string> = {
  '/sveden/common/': 'контакты адрес телефон график работы собственники почта',
  '/sveden/documents/': 'устав аккредитация лицензия правила приема персональные данные политика',
  '/sveden/employees/': 'преподаватели педагоги директор',
  '/students/paid_edu/': 'цены оплата стоимость обучения',
  '/sveden/scholarships/': 'стипендия помощь',
  '/sveden/ovz/': 'овз инвалидность',
  '/sveden/education/': 'специальности учебные планы программы',
}
const normalize = (value: string) => value.toLowerCase().replaceAll('ё', 'е')
export default function Directory() {
  const [query, search] = useState('')
  const words = normalize(query.trim()).split(/\s+/)
  const results = sections.filter(([name, url]) =>
    words.every((word) => normalize(name + ' ' + (extra[url] ?? '')).includes(word)),
  )
  return (
    <section id="directory">
      <h2>Все подразделы</h2>
      <div className="directory-search">
        <div className="lookup">
          <Search />
          <input
            type="search"
            aria-label="Поиск по подразделам"
            placeholder="Например, стипендии"
            value={query}
            onChange={(event) => search(event.target.value)}
          />
          {query && (
            <button aria-label="Очистить поиск" onClick={() => search('')}>
              <X />
            </button>
          )}
        </div>
        <span role="status">
          {results.length} из {sections.length}
        </span>
      </div>
      <ul className="directory-list">
        {results.map(([title, url]) => {
          const href = address(url)
          return (
            <li key={url}>
              <a href={href}>
                {title}
                {href.startsWith('/') ? <ArrowUp /> : <ArrowUpRight />}
              </a>
            </li>
          )
        })}
      </ul>
      {results.length === 0 && (
        <div className="directory-empty">
          <p>По этому запросу нет подразделов. Попробуйте другое слово.</p>
          <button className="textlink" onClick={() => search('')}>
            Показать все подразделы
          </button>
        </div>
      )}
    </section>
  )
}
