import { ArrowUpRight, BookOpen, Building2, FileText, Users, MapPin } from 'lucide-react'
import InnerPage from '../InnerPage'
import { Crumbs, FileList } from '../guide/Guide'
import IndexLinks from '../guide/IndexLinks'
import { site } from '../routes'
import Directory from './Directory'
import './sveden.css'
export const metadata = {
  title: 'Сведения об образовательной организации — Техникум «Бизнес и Право»',
  description:
    'Официальные сведения о техникуме в Белореченске. Название, адрес, собственники, режим работы, документы, образовательные программы и контакты.',
  alternates: { canonical: '/sveden' },
}
const links = [
  ['common', 'Основные сведения'],
  ['documents', 'Документы'],
  ['education', 'Образование'],
  ['directory', 'Все подразделы'],
] as const
const education = [
  ['Образовательные программы', '/sveden/education/', BookOpen],
  ['Руководство и преподаватели', '/sveden/employees/', Users],
  ['Оборудование и условия обучения', '/sveden/objects/', Building2],
  ['Образовательные стандарты', '/sveden/educational-standards/', FileText],
] as const
export default function Sveden() {
  return (
    <InnerPage wide>
      <div className="official-intro">
        <div className="wrap">
          <Crumbs title="Сведения об ОО" />
          <div className="official-title">
            <h1>Сведения об образовательной организации</h1>
            <img src="/crest.webp" alt="" width="140" height="164" />
          </div>
        </div>
      </div>
      <div className="wrap guide-layout">
        <IndexLinks links={links} />
        <div className="guide-body">
          <section id="common">
            <h2>Основные сведения</h2>
            <dl className="facts">
              <div>
                <dt>Полное наименование</dt>
                <dd>
                  Частное учреждение профессиональная образовательная организация ТЕХНИКУМ «БИЗНЕС И ПРАВО»
                </dd>
              </div>
              <div>
                <dt>Сокращённое наименование</dt>
                <dd>ЧУПОО ТЕХНИКУМ «БИЗНЕС И ПРАВО»</dd>
              </div>
              <div>
                <dt>Дата создания</dt>
                <dd>26 апреля 1995 года</dd>
              </div>
              <div>
                <dt>Собственники</dt>
                <dd>
                  Скрыльников Константин Александрович
                  <br />
                  Скрыльникова Ольга Евгеньевна
                </dd>
              </div>
              <div>
                <dt>Директор</dt>
                <dd>Скрыльников Дмитрий Константинович</dd>
              </div>
              <div>
                <dt>Местонахождение</dt>
                <dd>
                  Россия, Краснодарский край, г. Белореченск, ул. Чапаева, д. 48
                  <br />
                  <a href="https://yandex.ru/maps/?text=Белореченск%2C%20Чапаева%2048">
                    <MapPin />
                    На карте
                  </a>
                </dd>
              </div>
              <div>
                <dt>График администрации</dt>
                <dd>
                  Понедельник — пятница с 08:00 до 17:00
                  <br />
                  Суббота и воскресенье — выходные
                </dd>
              </div>
              <div>
                <dt>Контактные телефоны</dt>
                <dd className="official-phones">
                  <a href="tel:+78615533912">+7 (86155) 3-39-12</a>
                  <a href="tel:+78615526081">+7 (86155) 2-60-81</a>
                  <a href="tel:+79885207869">+7 (988) 520-78-69</a>
                </dd>
              </div>
              <div>
                <dt>Электронная почта</dt>
                <dd>
                  <a href="mailto:bip_bel@mail.ru">bip_bel@mail.ru</a>
                </dd>
              </div>
              <div>
                <dt>Официальный сайт</dt>
                <dd>
                  <a href={site}>
                    spobip-bel.ru <ArrowUpRight />
                  </a>
                </dd>
              </div>
            </dl>
            <div className="official-more">
              <a className="textlink" href={site + '/sveden/common/'}>
                Первоисточник <ArrowUpRight />
              </a>
              <a className="textlink" href={site + '/contacts/requisites/'}>
                Реквизиты <ArrowUpRight />
              </a>
            </div>
          </section>
          <section id="documents">
            <h2>Документы</h2>
            <FileList items={['charter', 'rules', 'work', 'plan', 'safety', 'privacy']} />
            <ul className="directory-list">
              <li>
                <a href={site + '/sveden/documents/license-certificate-accreditation/'}>
                  Лицензия и государственная аккредитация <ArrowUpRight />
                </a>
              </li>
              <li>
                <a href={site + '/sveden/documents/self-examination/'}>
                  Результаты самообследования <ArrowUpRight />
                </a>
              </li>
              <li>
                <a href={site + '/sveden/documents/local-acts/'}>
                  Локальные нормативные акты <ArrowUpRight />
                </a>
              </li>
            </ul>
            <a className="textlink" href={site + '/sveden/documents/'}>
              Все документы техникума <ArrowUpRight />
            </a>
          </section>
          <section id="education">
            <h2>Образование</h2>
            <div className="education-links">
              {education.map(([title, url, Icon]) => (
                <a key={url} href={site + url}>
                  <Icon />
                  <span>{title}</span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </section>
          <Directory />
        </div>
      </div>
    </InnerPage>
  )
}
