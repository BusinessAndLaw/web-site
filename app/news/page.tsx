import Feed from './Feed'
export const metadata = {
  alternates: { canonical: '/news' },
  title: 'Новости — Техникум «Бизнес и Право»',
  description: 'События, учёба, творчество и спорт в техникуме «Бизнес и Право» в Белореченске.',
}
export default function NewsPage() {
  return <Feed />
}
