'use client'
import { useState } from 'react'
import Header from './Header'
import { Footer } from './Footer'

export default function InnerPage({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  const [mobile, toggle] = useState(false),
    [menu, select] = useState(''),
    [high, contrast] = useState(false)
  return (
    <div id="top" className={'press-site' + (high ? ' contrast' : '')}>
      <a className="skip" href="#content">
        Перейти к содержанию
      </a>
      <Header
        high={high}
        onContrast={() => contrast(!high)}
        mobile={mobile}
        toggle={toggle}
        menu={menu}
        select={select}
      />
      <main id="content" className={wide ? 'guide-page' : 'wrap'} tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
