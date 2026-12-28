'use client'
import { useState } from 'react'
import { ArrowUpRight, CalendarDays, Bell, BookOpen, GraduationCap } from 'lucide-react'
import Hero from './Hero'
import { Contacts, Footer } from './Footer'
import { About, Admissions, Life, Digital } from './Sections'
import { HomeNews } from './Stories'
import Programs from './Programs'
import { address } from './routes'
const quick = [
  ['Расписание занятий', 'schedule', CalendarDays],
  ['Расписание звонков', 'call-schedule', Bell],
  ['Приёмная комиссия', 'admissions-committee', GraduationCap],
  ['Электронное обучение', 'moodle', BookOpen],
] as const
export default function Home() {
  const [high, contrast] = useState(false)
  return (
    <div id="top" className={high ? 'contrast' : ''}>
      <a className="skip" href="#content">
        Перейти к содержанию
      </a>
      <Hero high={high} onContrast={() => contrast(!high)} />
      <main>
        <div className="band">
          <div className="wrap">
            <section aria-label="Быстрые ссылки" id="students" className="quick">
              {quick.map(([l, u, Icon]) => (
                <a href={address('/students/' + u + '/')} key={l}>
                  <Icon />
                  {l}
                  <ArrowUpRight />
                </a>
              ))}
            </section>
          </div>
        </div>
        <HomeNews />
        <Admissions />
        <Programs />
        <About />
        <Life />
        <Digital />
      </main>
      <Contacts />
      <Footer />
    </div>
  )
}
