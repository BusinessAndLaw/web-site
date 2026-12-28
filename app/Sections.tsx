import { ArrowRight, ArrowUpRight, ArrowDown } from 'lucide-react'
import Photo from './Photo'

const base = 'https://spobip-bel.ru'
const admission = '/incoming'
const steps = [
  {
    title: 'Выберите специальность',
    description: 'Сравните программы и узнайте, чему будете учиться на каждой специальности.',
    href: '#programs',
    photo: '/press/6-1.webp',
  },
  {
    title: 'Соберите документы',
    description: 'Проверьте перечень документов и скачайте бланки для поступления.',
    href: admission + '#admission-documents',
    photo: '/press/9-2.webp',
  },
  {
    title: 'Подайте заявление',
    description: 'Уточните сроки приёма и выберите удобный способ подачи.',
    href: admission + '#admission-submit',
    photo: '/press/0-3.webp',
  },
]
const stories = [
  ['Квест по английскому языку', 'kvest-po-angliyskomu-yazyku', 7],
  ['«Память, которой не будет забвенья!»', 'pamyat-kotoroy-ne-budet-zabvenya-', 4],
  ['Математический квест', 'matematicheskiy-kvest', 28],
]

export function About() {
  return (
    <section id="about">
      <div className="wrap feature">
        <div className="campus-image">
          <Photo src="/campus-10.jpg" loading="lazy" alt="Занятие в аудитории техникума" />
        </div>
        <div>
          <h2>О техникуме</h2>
          <p>
            Техникум работает в Белореченске с 1995 года. Здесь учатся будущие программисты, педагоги,
            фармацевты, юристы, бухгалтеры и логисты.
          </p>
          <div className="link-list">
            <a href={base + '/sveden/employees/'}>
              Руководство и преподаватели <ArrowUpRight />
            </a>
            <a href={base + '/sveden/education/'}>
              Образовательные программы <ArrowUpRight />
            </a>
            <a href={base + '/students/practice/'}>
              Практика <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Admissions() {
  return (
    <section className="admissions" id="admission" aria-labelledby="admission-heading">
      <div className="wrap">
        <div className="admission-guide">
          <h2 id="admission-heading">Как поступить</h2>
          <ol role="list">
            {steps.map(({ title, description, href }, index) => (
              <li key={href}>
                <a href={href}>
                  <span className="step-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  {href.startsWith('#') ? <ArrowDown /> : <ArrowUpRight />}
                </a>
              </li>
            ))}
          </ol>
          <div className="actions">
            <a className="cta" href={admission}>
              Приёмная комиссия <ArrowUpRight />
            </a>
            <a href="#contacts">
              Контакты <ArrowDown />
            </a>
          </div>
        </div>
      </div>
      <div className="admission-photos" aria-hidden="true">
        {steps.map(({ photo }) => (
          <Photo key={photo} src={photo} alt="" loading="lazy" />
        ))}
      </div>
    </section>
  )
}

export function Life() {
  return (
    <section id="life" className="wrap">
      <div className="section-head">
        <h2>Жизнь техникума</h2>
        <a className="all" href={base + '/students/events/'}>
          Все мероприятия <ArrowRight />
        </a>
      </div>
      <div className="gallery">
        {stories.map(([title, path, id]) => (
          <a href={base + '/students/events/konkursy/' + path + '/'} key={path}>
            <Photo src={'/campus-' + id + '.jpg'} alt="" loading="lazy" />
            <h3>{title}</h3>
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  )
}

export function Digital() {
  return (
    <section className="digital" id="digital">
      <div className="wrap">
        <div>
          <h2>БиП в телефоне</h2>
          <p>
            Читайте новости техникума в приложении для iPhone. Расписание занятий и учебные материалы можно
            открыть прямо в браузере.
          </p>
          <div className="actions">
            <a className="cta" href="https://apps.apple.com/ru/app/id6747708728">
              Открыть в App Store <ArrowUpRight />
            </a>
            <a className="secondary" href={base + '/students/schedule/'}>
              Расписание <ArrowRight />
            </a>
          </div>
        </div>
        <Photo loading="lazy" src="/bip-app-news.webp" alt="Лента новостей в приложении техникума" />
      </div>
    </section>
  )
}
