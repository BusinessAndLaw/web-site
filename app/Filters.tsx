'use client'
import { Check } from 'lucide-react'
type Props = { label: string; options: readonly string[]; value: string; choose: (option: string) => void }
export default function Filters({ label, options, value, choose }: Props) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={option === value}
          onClick={() => {
            if (option !== value) choose(option)
          }}
        >
          {option === value && <Check aria-hidden="true" />}
          {option}
        </button>
      ))}
    </div>
  )
}
