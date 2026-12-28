import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, ArrowLeft, ArrowUpRight } from 'lucide-react'
import news from '../../news.json'
import { Info, StoryCard } from '../../Stories'
import Gallery, { Share } from './Gallery'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return news.map(({ slug }) => ({ slug }))
}
async function getItem({ params }: Props) {
  const { slug } = await params
  const item = news.find((n) => n.slug === slug)
  if (!item) notFound()
  return item
}
export async function generateMetadata(props: Props) {
  const item = await getItem(props)
  return {
    alternates: { canonical: '/news/' + item.slug },
    title: item.title + ' — Техникум «Бизнес и Право»',
    description: item.lead,
  }
}
export default async function Article(props: Props) {
  const item = await getItem(props)
  const related = news
    .filter((n) => n !== item)
    .sort((a, b) => Number(b.topic === item.topic) - Number(a.topic === item.topic))
    .slice(0, 3)
  return (
    <>
      <div className="crumbs">
        <Link href="/">Главная</Link>
        <ChevronRight />
        <Link href="/news">Новости</Link>
        <ChevronRight />
        {item.topic}
      </div>
      <article className="story-page">
        <Info item={item} />
        <h1>{item.title}</h1>
        <p className="standfirst">{item.lead}</p>
        <Gallery images={item.images} title={item.title} />
        <div className="story-text">
          {item.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <a className="source" href={item.source}>
            Первоисточник на сайте БИП <ArrowUpRight />
          </a>
          <div className="story-actions">
            <Link href="/news">
              <ArrowLeft />
              Все новости
            </Link>
            <Share />
          </div>
        </div>
      </article>
      <section className="related">
        <h2>Читайте также</h2>
        <div className="story-grid">
          {related.map((n) => (
            <StoryCard key={n.slug} item={n} />
          ))}
        </div>
      </section>
    </>
  )
}
