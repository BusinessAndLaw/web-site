'use client'
import { useState } from 'react'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { programs, ProgramCard } from './ProgramCard'

const modes = [
  ['grid', 'Карточки', LayoutGrid],
  ['list', 'Список', List],
] as const

export default function Programs() {
  const [view, setView] = useState<(typeof modes)[number][0]>('grid')
  return (
    <section id="programs" className="wrap" aria-labelledby="programs-heading">
      <div className="section-head">
        <h2 id="programs-heading">Специальности</h2>
        <div className="program-tools">
          <a className="textlink" href="https://spobip-bel.ru/students/paid_edu/">
            Стоимость обучения <ArrowUpRight />
          </a>
          <div className="view-switch" role="group" aria-label="Вид специальностей">
            {modes.map(([value, label, Icon]) => (
              <button
                type="button"
                key={value}
                aria-label={label}
                title={label}
                aria-pressed={view === value}
                aria-controls="program-catalog"
                onClick={() => setView(value)}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div id="program-catalog" data-view={view} className="grid">
        {programs.map((entry) => (
          <ProgramCard key={entry[1]} entry={entry} />
        ))}
      </div>
    </section>
  )
}
