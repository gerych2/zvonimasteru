import { useEffect, useState } from 'react'
import { CONTACTS, HERO_FACTS, SMETA_ROWS } from '../data.js'
import { Check } from './Icon.jsx'
import { reducedMotion } from '../motion.js'

export default function Hero() {
  // строки сметы отмечаются по очереди, потом «падает» печать
  const [done, setDone] = useState(0)
  useEffect(() => {
    if (reducedMotion()) { setDone(SMETA_ROWS.length + 1); return }
    const timers = Array.from({ length: SMETA_ROWS.length + 1 }, (_, i) =>
      setTimeout(() => setDone(i + 1), 800 + i * 240 + (i === SMETA_ROWS.length ? 200 : 0)))
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section className="hero">
      <div className="wrap hero__grid">
        <div>
          <span className="eyebrow fade"><i className="dot" />Ремонт квартир под ключ · Витебск и область</span>
          <h1>
            <span className="line"><span>Ремонт квартиры</span></span>
            <span className="line"><span>по смете, которая</span></span>
            <span className="line"><span><span className="hl">не растёт</span></span></span>
          </h1>
          <p className="hero__lead fade" style={{ animationDelay: '.4s' }}>
            Посчитайте примерную стоимость за минуту. Точную смету составит инженер на бесплатном замере, и цена в ней не меняется 60 дней.
          </p>
          <div className="hero__cta fade" style={{ animationDelay: '.55s' }}>
            <a className="btn btn--y" href="#calc">Рассчитать стоимость <span className="arr">→</span></a>
            <a className="btn btn--o" href={`tel:${CONTACTS.phones[0].tel}`}>Позвонить</a>
          </div>
          <div className="hero__facts fade" style={{ animationDelay: '.7s' }}>
            {HERO_FACTS.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}
          </div>
        </div>

        <div className="smeta fade" style={{ animationDelay: '.3s' }} aria-label="Пример сметы">
          <div className="smeta__top"><h3>Смета</h3><span className="mono">кв. 54 м² · пример</span></div>
          {SMETA_ROWS.map(([name, qty], i) => (
            <div key={name} className={`smeta__row${done > i ? ' on' : ''}`}>
              <i className="chk"><Check /></i><span>{name}</span><em>{qty}</em>
            </div>
          ))}
          <div className="smeta__foot">
            <p>Состав и цену согласуем до начала работ. Доплат «по ходу» нет.</p>
            <div className={`stamp${done > SMETA_ROWS.length ? ' on' : ''}`}>ЦЕНА<br />ЗАФИКСИРОВАНА<small>на 60 дней</small></div>
          </div>
        </div>
      </div>
    </section>
  )
}
