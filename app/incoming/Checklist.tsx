'use client'
import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
const docs = [
  'Заявление о приёме',
  'Паспорт или другой документ, подтверждающий личность и гражданство',
  'Документ об образовании с приложением',
  'Четыре фотографии 30 × 40 мм',
  'Номер СНИЛС для заявления',
]
export default function Checklist() {
  const [checked, set] = useState<string[]>([])
  return (
    <div className="checklist">
      <div className="check-head">
        <span role="status">
          Готово {checked.length} из {docs.length}
        </span>
        <button disabled={!checked.length} onClick={() => set([])}>
          <RotateCcw />
          Сбросить
        </button>
      </div>
      <progress aria-label="Готовность документов" max={docs.length} value={checked.length} />
      {docs.map((doc) => (
        <label key={doc}>
          <input
            type="checkbox"
            checked={checked.includes(doc)}
            onChange={(e) =>
              set(e.target.checked ? [...checked, doc] : checked.filter((value) => value !== doc))
            }
          />
          {doc}
        </label>
      ))}
    </div>
  )
}
