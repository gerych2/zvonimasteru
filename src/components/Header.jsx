import { useEffect, useRef, useState } from 'react'
import { CONTACTS, NAV } from '../data.js'
import Icon, { Logo } from './Icon.jsx'

const mainPhone = CONTACTS.phones[0]

export default function Header() {
  const tape = useRef(null)
  const closeBtn = useRef(null)
  const burger = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  // полоска-рулетка сверху и тень у шапки: не чаще одного раза за кадр
  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const de = document.documentElement
      const max = de.scrollHeight - de.clientHeight
      if (tape.current) tape.current.style.width = (max > 0 ? (de.scrollTop / max) * 100 : 0) + '%'
      setScrolled(de.scrollTop > 20)
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    if (!menu) return
    closeBtn.current?.focus()
    const onKey = e => { if (e.key === 'Escape') { setMenu(false); burger.current?.focus() } }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [menu])

  const close = () => setMenu(false)

  return (
    <>
      <div className="tape" aria-hidden="true"><div className="tape__body" ref={tape} /></div>

      <header className={`head${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap">
          <div className="head__in">
            <a href="#top" className="logo" aria-label="Звони Мастеру — наверх">
              <Logo />
              <span>Звони Мастеру<small>ремонт квартир под ключ</small></span>
            </a>
            <nav className="nav" aria-label="Меню">
              {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            </nav>
            <a className="head__phone" href={`tel:${mainPhone.tel}`}>{mainPhone.text}<span>{CONTACTS.hours}</span></a>
            <a className="btn btn--y btn--sm" href="#calc">Рассчитать ремонт</a>
            <a className="hcall" href={`tel:${mainPhone.tel}`} aria-label="Позвонить"><Icon name="phone" /></a>
            <button ref={burger} className="burger" aria-label="Открыть меню" aria-expanded={menu} aria-controls="mmenu" onClick={() => setMenu(true)}>
              <i /><i /><i />
            </button>
          </div>
        </div>
      </header>

      <div className={`mmenu${menu ? ' on' : ''}`} id="mmenu" aria-hidden={!menu}>
        <button ref={closeBtn} className="close" aria-label="Закрыть меню" onClick={close}>✕</button>
        {NAV.map(([href, label]) => <a key={href} href={href} onClick={close} tabIndex={menu ? 0 : -1}>{label}</a>)}
        <div className="mm__foot">
          <a href={`tel:${mainPhone.tel}`} onClick={close} tabIndex={menu ? 0 : -1}>{mainPhone.text}</a>
          <a href="#calc" onClick={close} tabIndex={menu ? 0 : -1}>Рассчитать ремонт</a>
        </div>
      </div>
    </>
  )
}
