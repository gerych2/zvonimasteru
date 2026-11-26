import { useEffect, useMemo, useRef, useState } from 'react'
import { RATES, REPAIR_TYPES } from '../data.js'
import Icon from './Icon.jsx'
import { reducedMotion } from '../motion.js'

const { min: AMIN, max: AMAX, start: ASTART } = RATES.area
const fmt = n => (Math.round(n / 50) * 50).toLocaleString('ru-RU')
const mid = r => (r[0] + r[1]) / 2
const scale = (r, k) => [r[0] * k, r[1] * k]

function estimate({ area, type, home, baths, extras, materials }) {
  const lines = []
  let lo = 0, hi = 0
  const add = (name, r) => { lines.push([name, r]); lo += r[0]; hi += r[1] }

  add(`Работы, ${area} м²`, scale(RATES.work[type], area))
  if (home === 'old') add('Демонтаж старой отделки', scale(RATES.demo, area))
  add(baths > 1 ? `Санузел × ${baths}` : 'Санузел', scale(RATES.bath[type], baths))
  for (const [key, on] of Object.entries(extras)) {
    if (!on) continue
    const x = RATES.extras[key]
    add(x.label, x.perM2 ? scale(x.perM2, area) : x.fixed)
  }
  let saving = 0
  if (materials) {
    const m = [lo * RATES.materials[0], hi * RATES.materials[1]]
    add('Материалы', m)
    saving = (mid(m) / (1 - RATES.materialsDiscount)) * RATES.materialsDiscount
  }
  const days = area * RATES.daysPerM2[type] + baths * RATES.daysPerBath + (home === 'old' ? RATES.daysDemolition : 0)
  const weeks = Math.max(1, Math.round(days / 5.5))
  return { lines, total: [lo, hi], saving, weeks }
}

// число плавно «докручивается» до нового значения
function useTween(target) {
  const [value, setValue] = useState(target)
  const cur = useRef(target)
  useEffect(() => {
    const from = cur.current, t0 = performance.now(), dur = reducedMotion() ? 0 : 450
    let raf
    const step = t => {
      const k = dur ? Math.min(1, (t - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3)
      cur.current = [from[0] + (target[0] - from[0]) * e, from[1] + (target[1] - from[1]) * e]
      setValue(cur.current)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target[0], target[1]])
  return value
}

export default function Calculator() {
  const [area, setArea] = useState(ASTART)
  const [areaText, setAreaText] = useState(String(ASTART))
  const [type, setType] = useState('cap')
  const [home, setHome] = useState('old')
  const [baths, setBaths] = useState(1)
  const [extras, setExtras] = useState({ wire: true, floor: false, balcony: false, furniture: false })
  const [materials, setMaterials] = useState(true)
  const [step, setStep] = useState('calc') // calc → lead → done
  const [lead, setLead] = useState({ name: '', phone: '' })
  const [errors, setErrors] = useState({})

  const res = useMemo(() => estimate({ area, type, home, baths, extras, materials }), [area, type, home, baths, extras, materials])
  const shown = useTween(res.total)
  const totalText = `${fmt(res.total[0])} – ${fmt(res.total[1])} руб.`

  const commitArea = v => {
    const n = Math.min(AMAX, Math.max(AMIN, Math.round(+v || AMIN)))
    setArea(n); setAreaText(String(n))
  }

  // на телефоне: плашка с итогом, пока форма на экране, а итог — нет
  const formRef = useRef(null), resultRef = useRef(null)
  const [peek, setPeek] = useState(false)
  useEffect(() => {
    const vis = { form: false, result: false }
    const io = new IntersectionObserver(es => {
      es.forEach(e => { vis[e.target === formRef.current ? 'form' : 'result'] = e.isIntersecting })
      setPeek(vis.form && !vis.result)
    }, { threshold: [0, 0.25] })
    io.observe(formRef.current); io.observe(resultRef.current)
    return () => io.disconnect()
  }, [])

  const nameRef = useRef(null)
  useEffect(() => { if (step === 'lead') nameRef.current?.focus() }, [step])

  const submit = e => {
    e.preventDefault()
    const err = { name: !lead.name.trim(), phone: lead.phone.replace(/\D/g, '').length < 9 }
    setErrors(err)
    if (!err.name && !err.phone) setStep('done')
  }

  return (
    <section id="calc">
      <div className="wrap">
        <div className="calc rv">
          <div className="calc__head">
            <div><div className="kicker mono" style={{ color: 'var(--ink)' }}>Калькулятор ремонта</div><h2>Сколько стоит ваш ремонт</h2></div>
            <p>Отметьте, что нужно сделать. Расчёт примерный, точную смету составит инженер на бесплатном замере.</p>
          </div>

          <div className="calc__grid">
            <form className="panel" ref={formRef} onSubmit={e => e.preventDefault()}>
              <div className="q">
                <div className="lbl">Площадь квартиры <small>от {AMIN} до {AMAX} м²</small></div>
                <div className="area">
                  <input type="range" min={AMIN} max={AMAX} value={area} aria-label="Площадь, м²"
                    style={{ '--p': ((area - AMIN) / (AMAX - AMIN)) * 100 + '%' }}
                    onChange={e => commitArea(e.target.value)} />
                  <label className="area__val">
                    <input type="number" min={AMIN} max={AMAX} inputMode="numeric" aria-label="Площадь числом" value={areaText}
                      onChange={e => setAreaText(e.target.value)} onBlur={e => commitArea(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') commitArea(e.currentTarget.value) }} />
                    <span>м²</span>
                  </label>
                </div>
                <div className="ticks" aria-hidden="true"><span>{AMIN}</span><span>60</span><span>110</span><span>{AMAX}</span></div>
              </div>

              <div className="q">
                <div className="lbl">Какой ремонт нужен</div>
                <div className="types">
                  {REPAIR_TYPES.map(t => (
                    <button key={t.id} type="button" className="type" aria-pressed={type === t.id} onClick={() => setType(t.id)}>
                      <Icon name={t.icon} /><b>{t.title}</b><small>{t.note}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="row2">
                <div className="q">
                  <div className="lbl">Жильё</div>
                  <div className="seg">
                    {[['new', 'Новостройка'], ['old', 'Вторичка']].map(([v, l]) => (
                      <button key={v} type="button" className="pill" aria-pressed={home === v} onClick={() => setHome(v)}>{l}</button>
                    ))}
                  </div>
                </div>
                <div className="q">
                  <div className="lbl">Санузлов</div>
                  <div className="stepper">
                    <button type="button" aria-label="Меньше" onClick={() => setBaths(b => Math.max(1, b - 1))}>−</button>
                    <output>{baths}</output>
                    <button type="button" aria-label="Больше" onClick={() => setBaths(b => Math.min(3, b + 1))}>+</button>
                  </div>
                </div>
              </div>

              <div className="q">
                <div className="lbl">Ещё сделать <small>по желанию</small></div>
                <div className="opts">
                  {Object.entries(RATES.extras).map(([key, x]) => (
                    <label key={key} className="cb">
                      <input type="checkbox" checked={extras[key]} onChange={e => setExtras(s => ({ ...s, [key]: e.target.checked }))} />
                      <span>{x.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="switch">
                <input type="checkbox" checked={materials} onChange={e => setMaterials(e.target.checked)} /><i />
                <span><b>Подобрать и закупить материалы</b><small>напрямую у поставщиков, в среднем на 27% дешевле розницы</small></span>
              </label>
            </form>

            <aside className="result" id="result" ref={resultRef} aria-live="polite">
              {step !== 'done' ? (
                <>
                  <span className="mono">Примерная стоимость</span>
                  <div className="sum">{fmt(shown[0])} – {fmt(shown[1])} руб.<small>работы{materials ? ' и материалы' : ''}</small></div>
                  <div className="lines">
                    {res.lines.map(([n, r]) => <div key={n}><span>{n}</span><span>≈ {fmt(mid(r))}</span></div>)}
                    {materials && <div className="save"><span>Экономия на материалах</span><span>≈ {fmt(res.saving)} руб.</span></div>}
                  </div>
                  <div className="term">
                    <Icon name="calendar" />
                    <span><b>≈ {res.weeks}–{res.weeks + 2} недель</b><small>срок работ, без учёта поставки мебели</small></span>
                  </div>
                  {step === 'calc' ? (
                    <button type="button" className="btn btn--y" onClick={() => setStep('lead')}>Зафиксировать цену <span className="arr">→</span></button>
                  ) : (
                    <form className="lead" onSubmit={submit} noValidate>
                      <input ref={nameRef} className={errors.name ? 'err' : ''} placeholder="Ваше имя" autoComplete="given-name" aria-label="Имя"
                        value={lead.name} onChange={e => setLead(l => ({ ...l, name: e.target.value }))} />
                      <input className={errors.phone ? 'err' : ''} type="tel" placeholder="+375 (__) ___-__-__" autoComplete="tel" inputMode="tel" aria-label="Телефон"
                        value={lead.phone} onChange={e => setLead(l => ({ ...l, phone: e.target.value }))} />
                      <button type="submit" className="btn btn--y">Вызвать замерщика бесплатно</button>
                    </form>
                  )}
                  <p className="disc">Ставки в концепте условные: подставим реальные цены компании. Точная смета после замера, цена в ней держится 60 дней.</p>
                </>
              ) : (
                <div className="done">
                  <div className="big"><svg viewBox="0 0 40 40"><path d="M9 21l8 8 15-17" /></svg></div>
                  <h3>Заявка принята</h3>
                  <p>Инженер перезвонит в рабочее время и договорится о замере. Ваш расчёт: {totalText}</p>
                  <p className="disc">Концепт: заявка никуда не отправляется.</p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
      <a className={`peek${peek ? ' on' : ''}`} href="#result" tabIndex={peek ? 0 : -1}><b>{totalText}</b><span>Итог ↓</span></a>
    </section>
  )
}
