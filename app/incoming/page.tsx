import { ArrowDown, ArrowUpRight, MapPin, Mail, Phone, Building2, Send, Landmark, Clock3 } from 'lucide-react'
import InnerPage from '../InnerPage'
import Photo from '../Photo'
import { Crumbs, FileList } from '../guide/Guide'
import IndexLinks from '../guide/IndexLinks'
import Courses from './Courses'
import Checklist from './Checklist'
import './incoming.css'

export const metadata = {
  title: 'Поступающим — Техникум «Бизнес и Право»',
  description:
    'Приём в техникум в Белореченске. Сравнение специальностей, стоимость обучения, сроки, вступительные испытания и документы на 2026–2027 учебный год.',
  alternates: { canonical: '/incoming' },
}
const links = [
  ['specialties', 'Специальности и цены'],
  ['dates', 'Сроки и испытания'],
  ['admission-documents', 'Документы'],
  ['admission-submit', 'Подача заявления'],
  ['commission', 'Приёмная комиссия'],
] as const
const calendar = [
  ['1 июня', 'Начало приёма заявлений на все специальности.'],
  [
    '10 августа',
    'Последний день подачи заявления на правоохранительную деятельность и обе педагогические специальности.',
  ],
  ['15 августа', 'Основной срок окончания приёма на остальные специальности.'],
  ['22 августа', 'Срок представления оригинала документа об образовании для основного зачисления.'],
]
export default function Incoming() {
  return (
    <InnerPage wide>
      <div className="entry-hero">
        <Photo src="/press/20-2.webp" alt="Студенты техникума на занятии" fetchPriority="high" />
        <div className="wrap">
          <Crumbs title="Поступающим" />
          <h1>Поступающим</h1>
          <p>
            Выберите специальность, сравните стоимость обучения и подготовьте документы для поступления в
            техникум.
          </p>
          <div className="actions">
            <a className="cta" href="#specialties">
              Выбрать специальность <ArrowDown />
            </a>
            <a className="secondary" href="#commission">
              Связаться с комиссией
            </a>
          </div>
        </div>
      </div>
      <div className="entry-year">
        <div className="wrap">
          <strong>Приём 2026–2027</strong>
          <span>
            Сроки приёма за 2026 год прошли. Условия следующего набора уточняйте в приёмной комиссии.
          </span>
        </div>
      </div>
      <div className="wrap guide-layout">
        <IndexLinks links={links} />
        <div className="guide-body">
          <section id="specialties">
            <h2>Специальности и цены</h2>
            <p>
              Выберите своё образование. Раскройте строку, чтобы узнать квалификацию и стоимость за весь
              период обучения по договору.
            </p>
            <Courses />
            <FileList items={['list', 'fees', 'seats']} />
            <a className="textlink" href="https://spobip-bel.ru/students/obr-credit/">
              Образовательный кредит <ArrowUpRight />
            </a>
          </section>
          <section id="dates">
            <h2>Сроки и испытания</h2>
            <p>Календарь приёма на 2026 год</p>
            <dl className="entry-dates">
              {calendar.map(([day, what]) => (
                <div key={day}>
                  <dt>{day}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
            <p>
              При наличии свободных мест приём продлевался до 25 ноября по очной форме и до 1 декабря по
              очно-заочной.
            </p>
            <h3>Вступительные испытания</h3>
            <p>
              Для будущих юристов предусмотрено испытание по физической культуре. Поступающие на
              педагогические специальности проходят психологическое тестирование.
            </p>
            <FileList items={['schedule', 'exam', 'law', 'pre', 'primary']} />
          </section>
          <section id="admission-documents">
            <h2>Документы для поступления</h2>
            <p>
              Отметьте, что уже подготовили. Список для граждан России работает только на этой странице.
              Отметки сбрасываются при перезагрузке.
            </p>
            <Checklist />
            <p>
              Для фармации, дошкольного образования и преподавания в начальных классах предусмотрен медосмотр.
            </p>
            <p>
              Иностранным гражданам и лицам без гражданства понадобится отдельный перечень из пункта 4.2.2
              правил приёма.
            </p>
            <h3>Правила и образцы</h3>
            <FileList
              items={['required', 'rules', 'conditions', 'statement', 'contract', 'consent', 'examples']}
            />
          </section>
          <section id="admission-submit">
            <h2>Подача заявления</h2>
            <p>В кампании 2026 года документы принимали четырьмя способами.</p>
            <div className="entry-methods">
              <div>
                <Building2 />
                <h3>Лично</h3>
                <p>Белореченск, ул. Чапаева, 48. Перед поездкой проверьте часы работы комиссии.</p>
                <a className="textlink" href="#commission">
                  Часы работы <ArrowDown />
                </a>
              </div>
              <div>
                <Send />
                <h3>Почтой</h3>
                <p>
                  Заказным письмом с уведомлением о вручении. Почтовый индекс уточните в комиссии до отправки.
                </p>
                <a className="textlink" href="#commission">
                  Контакты <ArrowDown />
                </a>
              </div>
              <div>
                <Mail />
                <h3>Электронным письмом</h3>
                <p>Для отправки по электронной почте укажите в теме письма фамилию поступающего.</p>
                <a className="textlink" href="mailto:bip_bel@mail.ru">
                  bip_bel@mail.ru <ArrowUpRight />
                </a>
              </div>
              <div>
                <Landmark />
                <h3>Через Госуслуги</h3>
                <p>На портале выберите услугу для поступления в колледж или техникум.</p>
                <a className="textlink" href="https://www.gosuslugi.ru/">
                  Открыть Госуслуги <ArrowUpRight />
                </a>
              </div>
            </div>
          </section>
          <section id="commission" className="entry-contact">
            <h2>Приёмная комиссия</h2>
            <p>
              Уточните даты следующего набора, перечень документов и условия поступления на выбранную
              специальность.
            </p>
            <div className="entry-phones">
              <a href="tel:+78615533913">
                <Phone />
                +7 (86155) 3-39-13
              </a>
              <a href="tel:+79885207869">
                <Phone />
                +7 (988) 520-78-69
              </a>
              <a href="mailto:bip_bel@mail.ru">
                <Mail />
                bip_bel@mail.ru
              </a>
            </div>
            <div className="entry-hours">
              <Clock3 />
              <div>
                <strong>В период приёма</strong>
                <p>
                  Пн–Пт с 08:00 до 16:00 · Сб с 08:00 до 12:00
                  <br />
                  Воскресенье — выходной
                </p>
              </div>
            </div>
            <a href="https://yandex.ru/maps/?text=Белореченск%2C%20Чапаева%2048">
              <MapPin />
              Белореченск, ул. Чапаева, 48 <ArrowUpRight />
            </a>
            <div className="actions">
              <a className="cta" href="https://spobip-bel.ru/incoming/">
                Все материалы приёма <ArrowUpRight />
              </a>
            </div>
          </section>
        </div>
      </div>
    </InnerPage>
  )
}
