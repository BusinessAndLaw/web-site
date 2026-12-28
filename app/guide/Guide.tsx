import { ArrowUpRight, ChevronRight, FileText, FileArchive } from 'lucide-react'
import files from './files.json'
export function Crumbs({ title }: { title: string }) {
  return (
    <div className="crumbs">
      <a href="/">Главная</a>
      <ChevronRight />
      <span aria-current="page">{title}</span>
    </div>
  )
}
export function FileList({ items }: { items: (keyof typeof files)[] }) {
  return (
    <ul className="guide-files">
      {items.map((key) => {
        const { title, url, bytes } = files[key]
        const zip = url.endsWith('.zip')
        const Icon = zip ? FileArchive : FileText
        return (
          <li key={key}>
            <a href={url}>
              <Icon />
              <span>{title}</span>
              <small>
                {zip ? 'ZIP' : 'PDF'} ·{' '}
                {bytes >= 1048576
                  ? (bytes / 1048576).toLocaleString('ru-RU', { maximumFractionDigits: 1 }) + ' МБ'
                  : Math.ceil(bytes / 1024).toLocaleString('ru-RU') + ' КБ'}
              </small>
              <ArrowUpRight />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
