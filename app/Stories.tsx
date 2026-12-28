import news from './news.json'
import Photo from './Photo'
import { ArrowRight, ArrowUpRight, Images } from 'lucide-react'
import Link from 'next/link'
import LinkHint from './LinkHint'

export type Item = (typeof news)[number]
export const longDate = (date: string) =>
  new Intl.DateTimeFormat('ru-RU', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
    .format(new Date(date))
    .replace(/\s*г\.$/, '')
export function Info({ item }: { item: Item }) {
  return (
    <div className="meta">
      <span>{item.topic}</span>
      <time dateTime={item.date}>{longDate(item.date)}</time>
    </div>
  )
}
export function StoryCard({ item }: { item: Item }) {
  return (
    <Link href={'/news/' + item.slug} className="story">
      <div className="shot">
        <Photo src={item.images[0]} alt="" loading="lazy" />
        <span>
          <Images />
          {item.images.length}
        </span>
      </div>
      <Info item={item} />
      <h3 className="card-title">{item.title}</h3>
      <LinkHint />
    </Link>
  )
}
export function Lead({ item }: { item: Item }) {
  return (
    <Link className="lead-story" href={'/news/' + item.slug}>
      <Photo src={item.images[0]} alt="" fetchPriority="high" />
      <div>
        <Info item={item} />
        <h2>{item.title}</h2>
        <p>{item.lead}</p>
        <span>
          Читать статью <ArrowRight />
        </span>
      </div>
      <LinkHint />
    </Link>
  )
}
export function HomeNews() {
  const main = news[0]
  return (
    <section id="news" className="wrap">
      <div className="section-head">
        <h2>Новости техникума</h2>
        <Link className="textlink" href="/news">
          Все новости <ArrowRight />
          <LinkHint />
        </Link>
      </div>
      <div className="news-split">
        <Link href={'/news/' + main.slug} className="headline">
          <Photo src={main.images[0]} alt="" loading="lazy" />
          <div>
            <Info item={main} />
            <h3>{main.title}</h3>
          </div>
          <ArrowUpRight />
          <LinkHint />
        </Link>
        <div className="briefs">
          {news.slice(1, 4).map((n) => (
            <Link className="brief" key={n.slug} href={'/news/' + n.slug}>
              <Photo src={n.images[0]} alt="" loading="lazy" />
              <div>
                <Info item={n} />
                <h3 className="card-title">{n.title}</h3>
              </div>
              <LinkHint />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
