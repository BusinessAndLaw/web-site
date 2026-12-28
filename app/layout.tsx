import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './tokens.css'
import './style.css'
import './Header.css'
import './Hero.css'
import './Sections.css'
import './Admissions.css'
import './Programs.css'
import './Footer.css'
import Reveal from './Reveal'
import './editorial.css'
import './guide/Guide.css'
import './guide/FileList.css'
import './motion.css'
export const metadata = {
  metadataBase: new URL('https://spobip-bel.ru'),
  description:
    'Специальности техникума «Бизнес и Право» в Белореченске, порядок поступления, расписание, новости и контакты.',
  title: 'Техникум «Бизнес и Право» — Белореченск',
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body>
        {children}
        <Reveal />
      </body>
    </html>
  )
}
