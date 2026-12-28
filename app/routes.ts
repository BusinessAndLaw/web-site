export const site = 'https://spobip-bel.ru'
const local: Record<string, string> = {
  '/news/': '/news',
  '/contacts/': '/#contacts',
  '/sveden/': '/sveden',
  '/incoming/': '/incoming',
  '/sveden/common/': '/sveden#common',
  '/sveden/documents/': '/sveden#documents',
  '/students/admissions-committee/': '/incoming#commission',
}
export function address(path: string) {
  if (path.startsWith('/#') || path === '/news' || path.startsWith('/incoming#')) return path
  return local[path] ?? new URL(path, site).href
}
