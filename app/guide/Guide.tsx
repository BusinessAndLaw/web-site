import { ChevronRight, Download } from 'lucide-react'
import FileIcon from './FileIcon'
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

function sizeOf(bytes: number) {
  const mb = bytes >= 1024 * 1024
  return mb
    ? (bytes / 1024 / 1024).toLocaleString('ru-RU', { maximumFractionDigits: 1 }) + ' МБ'
    : Math.ceil(bytes / 1024).toLocaleString('ru-RU') + ' КБ'
}

export function FileList({ items }: { items: (keyof typeof files)[] }) {
  return (
    <ul className="guide-files">
      {items.map((key) => {
        const { title, url, bytes } = files[key]
        const format = url.endsWith('.zip') ? 'ZIP' : 'PDF'
        // The manifest keeps the original address. Serve the same snapshot for viewing and saving.
        const href = '/documents/' + url.split('/').pop()
        const name = title + '.' + format.toLowerCase()
        const info = (
          <>
            <FileIcon format={format} />
            <span className="file-info">
              <span>{title}</span>
              <small>
                {format} · {sizeOf(bytes)}
              </small>
            </span>
          </>
        )
        const save = (
          <>
            <Download aria-hidden="true" />
            <span>Скачать</span>
          </>
        )
        return (
          <li key={key}>
            {format === 'ZIP' ? (
              <a className="file-archive" href={href} download={name}>
                {info}
                <span className="file-save">{save}</span>
              </a>
            ) : (
              <>
                <a className="file-open" href={href} target="_blank" rel="noopener noreferrer">
                  {info}
                  <span className="sr-only">Откроется в новой вкладке</span>
                </a>
                <a
                  className="file-save"
                  href={href}
                  download={name}
                  aria-label={'Скачать «' + title + '» (PDF)'}
                >
                  {save}
                </a>
              </>
            )}
          </li>
        )
      })}
    </ul>
  )
}
