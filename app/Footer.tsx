import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  Clock3,
  BusFront,
  ChevronDown,
  Navigation,
} from 'lucide-react'
import { address, site } from './routes'
import FileIcon from './guide/FileIcon'
const admission = '/incoming'
const groups = [
  [
    'Техникум',
    [
      ['Об организации', '/sveden/'],
      ['Руководство и педагоги', '/sveden/employees/'],
      ['Документы', '/sveden/documents/'],
      ['Материальная база', '/sveden/objects/'],
      ['Новости', '/news'],
      ['Контакты', '/#contacts'],
    ],
  ],
  [
    'Поступающим',
    [
      ['Специальности', '/#programs'],
      ['Приёмная комиссия', admission + '#commission'],
      ['Перечень документов', admission + '#admission-documents'],
      ['Подача заявления', admission + '#admission-submit'],
      ['Стоимость обучения', '/students/paid_edu/'],
      ['Образовательный кредит', '/students/obr-credit/'],
    ],
  ],
  [
    'Студентам',
    [
      ['Расписание занятий', '/students/schedule/'],
      ['Расписание звонков', '/students/call-schedule/'],
      ['Электронный журнал', '/students/electronic-journal/'],
      ['Moodle', '/students/moodle/'],
      ['Учебные графики', '/students/uchebnye-grafiki/'],
      ['Практика', '/students/practice/'],
    ],
  ],
  [
    'Полезные ссылки',
    [
      ['Преподавателям', '/certification_of_the_position/'],
      ['Трудоустройство', '/employment/'],
      ['Банк вакансий', '/employment/bank_of_vacancies/'],
      ['Студенческое самоуправление', '/educational-work/student-government/'],
      ['Доступная среда', '/sveden/ovz/'],
      ['Реквизиты', '/contacts/requisites/'],
    ],
  ],
] as const
const phone = '+7 (86155) 3-39-13'
const mobile = '+7 (988) 520-78-69'
const email = 'bip_bel@mail.ru'
const offices = [
  ['Приёмная комиссия', 'Поступление, документы и подача заявления', [phone, mobile]],
  ['Учебный отдел', 'Кабинет 204 · Учебные вопросы и расписание', [phone, mobile]],
  ['Директор', 'Кабинет 304 · Скрыльников Дмитрий Константинович', ['+7 (86155) 3-39-07']],
  ['Производственная практика', 'Организация практики и связь с руководителем', [phone]],
  ['Общие вопросы', 'Заместитель директора по общим вопросам', ['+7 (86155) 3-39-14']],
] as const
function Call({ number }: { number: string }) {
  return (
    <a href={'tel:+' + number.replace(/\D/g, '')}>
      <Phone />
      {number}
    </a>
  )
}

export function Contacts() {
  return (
    <section className="reach" id="contacts">
      <div className="wrap">
        <div className="section-head">
          <h2>Контакты</h2>
          <a className="textlink" href={site + '/contacts/'}>
            Все контакты <ArrowUpRight />
          </a>
        </div>
        <div className="reach-grid">
          <div className="directions">
            <MapPin aria-hidden="true" />
            <h3>
              Белореченск,
              <br />
              ул. Чапаева, 48
            </h3>
            <a className="map-button" href="https://yandex.ru/maps/?text=Белореченск%2C%20Чапаева%2048">
              <Navigation />
              Открыть на карте
            </a>
            <div className="address-row">
              <Clock3 />
              <div>
                <strong>Администрация</strong>
                <p>Пн–Пт, 08:00–17:00</p>
              </div>
            </div>
            <div className="address-row">
              <BusFront />
              <div>
                <strong>Как добраться</strong>
                <p>
                  От автовокзала до остановки «Школа № 9», от железнодорожного вокзала до «Прокуратуры».
                  Маршрутки № 3, 15, 17, 19, 20.
                </p>
              </div>
            </div>
          </div>
          <div className="office-list">
            {offices.map(([title, text, numbers], index) => (
              <details key={title} name="contact-office" open={index === 0}>
                <summary>
                  {title}
                  <ChevronDown />
                </summary>
                <div className="office-body">
                  <p>{text}</p>
                  <div>
                    {numbers.map((n) => (
                      <Call key={n} number={n} />
                    ))}
                  </div>
                  {index === 0 && (
                    <a href={admission}>
                      Условия приёма <ArrowUpRight />
                    </a>
                  )}
                </div>
              </details>
            ))}
            <div className="office-mail">
              <Mail />
              <div>
                <span>Электронная почта</span>
                <a href={'mailto:' + email}>{email}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-end">
      <div className="wrap">
        <div className="footer-mast">
          <a href="/" className="brand">
            <img src="/crest.webp" alt="" />
            <span>
              <small>Техникум</small>Бизнес и Право
            </span>
          </a>
          <div className="channels">
            <a href="https://vk.com/bip0001" aria-label="ВКонтакте" title="ВКонтакте">
              <img src="/vk.svg" width="44" height="44" alt="" />
            </a>
            <a href="https://t.me/tehnikumBIP" aria-label="Telegram" title="Telegram">
              <img src="/telegram.svg" width="44" height="44" alt="" />
            </a>
          </div>
          <a className="up" aria-label="Наверх" href="#top">
            <ArrowUp />
          </a>
        </div>
        <div className="link-columns">
          {groups.map(([heading, links]) => (
            <div key={heading}>
              <h3>{heading}</h3>
              {links.map(([name, url]) => (
                <a href={address(url)} key={name}>
                  {name}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="foot-contact">
          <a href="/#contacts">
            <MapPin />
            Белореченск, ул. Чапаева, 48
          </a>
          <Call number={phone} />
          <Call number={mobile} />
          <a href={'mailto:' + email}>
            <Mail />
            {email}
          </a>
        </div>
        <div className="fine">
          <span>© {new Date().getFullYear()} ЧУПОО Техникум «Бизнес и Право»</span>
          <a href={address('/sveden/')}>Сведения об образовательной организации</a>
          <a href="/documents/83-new.pdf">
            <FileIcon format="PDF" />
            Персональные данные (архив, PDF)
          </a>
        </div>
      </div>
    </footer>
  )
}
