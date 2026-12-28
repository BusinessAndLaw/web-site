import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { programs } from '../ProgramCard'
import { site } from '../routes'

// Утверждённый перечень специальностей и приказ № 01-19 на 2026–2027 год.
// Стоимость в рублях. Отдельная строка для каждой формы и базы поступления.
const roles = {
  '09.02.11': 'Программист',
  '09.02.12': 'Специалист по технической эксплуатации и сопровождению информационных систем',
  '33.02.01': 'Фармацевт',
  '38.02.01': 'Бухгалтер',
  '38.02.03': 'Операционный логист',
  '40.02.02': 'Юрист',
  '44.02.01': 'Воспитатель детей дошкольного возраста',
  '44.02.02': 'Учитель начальных классов',
}
type Offering = [keyof typeof roles, string, number, number, 'Очно-заочная'?]
const bases: { label: string; rows: Offering[] }[] = [
  {
    label: 'После 9 класса',
    rows: [
      ['09.02.11', '3 г. 10 мес.', 50000, 208000],
      ['09.02.12', '2 г. 10 мес.', 50000, 157000],
      ['33.02.01', '2 г. 10 мес.', 65000, 198000],
      ['38.02.01', '2 г. 10 мес.', 46000, 141000],
      ['38.02.03', '2 г. 10 мес.', 46000, 141000],
      ['40.02.02', '3 г. 6 мес.', 55000, 211000],
      ['44.02.01', '3 г. 10 мес.', 48000, 195000],
      ['44.02.02', '3 г. 10 мес.', 48000, 195000],
    ],
  },
  {
    label: 'После 11 класса',
    rows: [
      ['33.02.01', '1 г. 10 мес.', 65000, 133000],
      ['33.02.01', '2 г. 10 мес.', 80000, 258000, 'Очно-заочная'],
      ['38.02.01', '1 г. 10 мес.', 47000, 96000],
      ['38.02.03', '1 г. 10 мес.', 47000, 96000],
      ['40.02.02', '2 г. 6 мес.', 56000, 156000],
      ['44.02.01', '2 г. 10 мес.', 48000, 147000],
      ['44.02.02', '2 г. 10 мес.', 48000, 147000],
    ],
  },
  { label: 'После СПО или вуза', rows: [['33.02.01', '1 г. 10 мес.', 100000, 200000, 'Очно-заочная']] },
]
const rub = (price: number) => price.toLocaleString('ru-RU') + ' ₽'
export default function Courses() {
  return (
    <div className="entry-courses">
      <fieldset className="entry-level">
        <legend className="sr-only">Ваше образование</legend>
        {bases.map(({ label }, i) => (
          <label key={label}>
            <input type="radio" name="education" value={i} defaultChecked={i === 0} />
            {label}
          </label>
        ))}
      </fieldset>
      {bases.map(({ label, rows }, i) => (
        <div key={label} className="entry-table" data-level={i}>
          <h3 className="sr-only">{label}</h3>
          <div className="entry-labels" aria-hidden="true">
            <span>Специальность</span>
            <span>Срок</span>
            <span>Первый год</span>
          </div>
          {rows.map(([code, term, first, total, mode = 'Очная']) => {
            const course = programs.find((p) => p[1] === code)!
            return (
              <details key={code + mode}>
                <summary>
                  <span className="entry-name">
                    <small>
                      {code} · {mode}
                    </small>
                    {course[2]}
                    {code === '38.02.01' ? ' (по отраслям)' : ''}
                  </span>
                  <span className="term">{term}</span>
                  <span className="price">
                    {rub(first)}
                    <span> за первый год</span>
                  </span>
                  <ChevronDown />
                </summary>
                <div className="entry-detail">
                  <p>Квалификация — {roles[code].toLowerCase()}.</p>
                  <p>
                    За весь период обучения — <strong>{rub(total)}</strong>.
                  </p>
                  <a className="textlink" href={site + '/students/specialties/' + course[3] + '/'}>
                    О специальности <ArrowUpRight />
                  </a>
                </div>
              </details>
            )
          })}
        </div>
      ))}
    </div>
  )
}
