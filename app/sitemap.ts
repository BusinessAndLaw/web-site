import type { MetadataRoute } from 'next'
import news from './news.json'
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/incoming', '/sveden', '/news', ...news.map((n) => '/news/' + n.slug)].map((path) => ({
    url: new URL(path, 'https://spobip-bel.ru').href,
  }))
}
