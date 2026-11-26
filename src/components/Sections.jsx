import { useEffect, useState } from 'react'
import { COMPARE, CONTACTS, FAQ, ROOMS, STEPS } from '../data.js'

export function Why() {
  return (
    <section className="sec" id="why">
      <div className="wrap">
        <div className="sec__head">
          <div><div className="kicker mono">Почему с нами спокойно</div><h2 className="rv">Вы рискуете деньгами,<br />мы своим временем</h2></div>
          <p className="rv" style={{ '--d': '.1s' }}>Поэтому всё, что обычно всплывает посреди ремонта, мы проговариваем до его начала.</p>
        </div>
        <div className="vs rv">
          <div className="vs__row vs__head mono"><span /><span>Как часто бывает</span><span>Как у нас</span></div>
          {COMPARE.map(([topic, bad, [strong, rest]], i) => (
            <div className="vs__row" key={topic} style={{ '--i': i }}>
              <h4>{topic}</h4>
              <p className="vs__bad"><span>{bad}</span></p>
              <p className="vs__good"><b>{strong}</b>{rest}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <section className="sec sec--tight" id="how">
      <div className="wrap">
        <div className="sec__head">
          <div><div className="kicker mono">Этапы</div><h2 className="rv">От звонка до чистой<br />квартиры за 5 шагов</h2></div>
          <p className="rv" style={{ '--d': '.1s' }}>Работы начинаем только после того, как вы согласовали весь перечень затрат.</p>
        </div>
        <div className="steps rv">
          <div className="steps__rule" aria-hidden="true"><div className="steps__fill" /><div className="steps__ticks" /></div>
          {STEPS.map(([title, text, tag], i) => (
            <div className="step" key={title}>
              <span className="mono">Шаг 0{i + 1}</span>
              <h4>{title}{tag && <span className="tag">{tag}</span>}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Rooms() {
  const [active, setActive] = useState(ROOMS[0].id)
  const room = ROOMS.find(r => r.id === active)
  return (
    <section className="sec sec--tight" id="rooms">
      <div className="wrap">
        <div className="sec__head">
          <div><div className="kicker mono">Ремонт по комнатам</div><h2 className="rv">Нажмите на комнату,<br />которую пора обновить</h2></div>
          <p className="rv" style={{ '--d': '.1s' }}>Делаем всю квартиру или одну комнату. Покажем, что входит в работу.</p>
        </div>
        <div className="plan">
          <div className="plan__box rv">
            <span className="mono">План · 2-комн. квартира</span>
            <svg viewBox="0 0 640 460" role="group" aria-label="План квартиры: выберите комнату">
              <g aria-hidden="true">
                <path className="dim" d="M40 440H600M40 432v16M600 432v16" /><text className="dim-t" x="300" y="434">11 200</text>
                <path className="dim" d="M620 40V420M612 40h16M612 420h16" /><text className="dim-t" x="612" y="236" transform="rotate(90 612 236)">7 600</text>
              </g>
              {ROOMS.map(r => {
                const [x, y, w, h] = r.rect
                const pick = () => setActive(r.id)
                return (
                  <g key={r.id} className={`room${active === r.id ? ' on' : ''}`} tabIndex={0} role="button"
                    aria-label={r.label || r.name} aria-pressed={active === r.id} onClick={pick}
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick() } }}>
                    <rect x={x} y={y} width={w} height={h} /><text x={x + 16} y={y + 32}>{r.name}</text>
                  </g>
                )
              })}
            </svg>
          </div>
          <div className="plan__info rv" style={{ '--d': '.1s' }}>
            <div key={room.id} className="swap" aria-live="polite">
              <span className="mono">Выбрано</span>
              <h3>{room.label || room.name}</h3>
              <p>{room.text}</p>
              <ul>{room.list.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
            <a className="btn btn--y" href="#calc">Посчитать стоимость <span className="arr">→</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="sec sec--tight" id="faq">
      <div className="wrap faq">
        <div className="faq__side">
          <div className="kicker mono">Вопросы и ответы</div>
          <h2 className="rv">О чём спрашивают перед ремонтом</h2>
          <p>Не нашли свой вопрос? Напишите, мастер ответит.</p>
          <a className="btn btn--o" href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer">Спросить в Telegram</a>
        </div>
        <div>
          {FAQ.map(([q, a], i) => (
            <div className={`qa${open === i ? ' open' : ''}`} key={q}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}<i /></button>
              <div className="qa__a"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contacts() {
  return (
    <section className="sec sec--tight" id="contacts">
      <div className="wrap">
        <div className="sec__head"><div><div className="kicker mono">Контакты</div><h2 className="rv">Звоните мастеру</h2></div></div>
        <div className="contact">
          <div className="cbox cbox--k rv">
            {CONTACTS.phones.map(p => (
              <div key={p.tel}>
                <a className="phone" href={`tel:${p.tel}`}>{p.text}</a>
                <p className="muted">{CONTACTS.messengersNote}</p>
              </div>
            ))}
            <div className="msgs">
              <a className="msg" href={CONTACTS.viber}><b />Viber</a>
              <a className="msg" href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer"><b />Telegram</a>
              <a className="msg" href={CONTACTS.vk} target="_blank" rel="noopener noreferrer"><b />ВКонтакте</a>
            </div>
          </div>
          <div className="cbox rv" style={{ '--d': '.1s' }}>
            <h3>Где работаем</h3>
            <div className="cities">{CONTACTS.cities.map(c => <span key={c}>{c}</span>)}</div>
            <dl className="kv">
              <dt>Офис</dt><dd>{CONTACTS.address}</dd>
              <dt>Часы</dt><dd>{CONTACTS.hours}</dd>
              <dt>Оплата</dt><dd>{CONTACTS.payment}</dd>
            </dl>
          </div>
        </div>
        <div className="also rv">
          <p>Ещё делаем: <b>мастер на час</b>, <b>строительство домов, бань и гаражей</b>, кровлю и благоустройство.</p>
          <a className="btn btn--o btn--sm" href={`tel:${CONTACTS.phones[0].tel}`}>Спросить мастера</a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__big" aria-hidden="true">Звони <span>Мастеру</span></div>
        <div className="foot__row">
          <span>{CONTACTS.legal}</span>
          <span><a href={CONTACTS.oferta} target="_blank" rel="noopener noreferrer">Договор оферты</a> · Политика конфиденциальности</span>
        </div>
        <p className="foot__note">Концепт редизайна сайта zvonimasteru.by. Цены в калькуляторе условные, заявки не отправляются.</p>
      </div>
    </footer>
  )
}

export function MobileBar() {
  // нижняя панель появляется, когда первый экран уже прокручен
  const [on, setOn] = useState(false)
  useEffect(() => {
    const onScroll = () => setOn(scrollY > 500)
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className={`mbar${on ? ' on' : ''}`}>
      <a href={`tel:${CONTACTS.phones[0].tel}`}>Позвонить</a>
      <a href="#calc">Рассчитать</a>
    </div>
  )
}
