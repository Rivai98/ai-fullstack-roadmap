import { DAYS, KC, TOTAL, W, notionUrl, wk } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { celebrate } from '../lib/fx'
import Bdi from './Bdi.jsx'
import { SecTitle } from './Layout.jsx'

function Links({ l }) {
  if (!l || !l.length) return null
  return <span className="sl">{l.map(([lb, url]) => <a key={url + lb} className="tl" href={url} target="_blank" rel="noopener"><Bdi>{lb}</Bdi> ↗</a>)}</span>
}

function Item({ st }) {
  const open = st.l && st.l.length === 1 && st.l[0][0] === 'افتح'
  return (
    <>
      {open
        ? <a className="stt sa" href={st.l[0][1]} target="_blank" rel="noopener"><Bdi>{st.t}</Bdi> ↗</a>
        : <span className="stt"><Bdi>{st.t}</Bdi></span>}
      {st.n && <span className="stn"><Bdi>{st.n}</Bdi></span>}
      {!open && <Links l={st.l} />}
    </>
  )
}

function Steps({ steps, alt }) {
  if (!steps || !steps.length) return null
  const one = steps.length === 1 && !alt
  return (
    <div className="tsteps">
      {one ? (
        <div className="st one"><span className="stt"><Bdi>{steps[0].t}</Bdi></span><Links l={steps[0].l} /></div>
      ) : (
        <ol>{steps.map((st, j) => (
          <li key={j} className="st">
            <Item st={st} />
          </li>
        ))}</ol>
      )}
      {alt && alt.length > 0 && (
        <div className="alt">
          <span className="alth">لو حابب تسمعه من حد تاني (اختياري):</span>
          <ul>{alt.map((st, j) => (
            <li key={j} className="st">
              <Item st={st} />
            </li>
          ))}</ul>
        </div>
      )}
    </div>
  )
}

function Heat({ sel, setSel }) {
  const { dayDone, now } = useStore()
  let full = 0, td = 0, ta = 0
  const cols = W.map((w) => (
    <div className="wcol" key={w.n}><small>{w.n}</small>
      {DAYS.filter((d) => d.w === w.n).map((D) => {
        const t = D.tasks.length, d = dayDone(D.i); ta += t; td += d; if (d === t) full++
        const fri = new Date(D.date + 'T00:00:00Z').getUTCDay() === 5
        const cls = [d === t ? 'h2' : d > 0 ? 'h1' : '', D.i === now.rawIdx ? 'cur' : '', D.i === sel ? 'sel' : '', fri ? 'fri' : ''].join(' ')
        return <button key={D.i} type="button" className={cls} title={`${D.title}: ${d}/${t}`} aria-label={D.title} onClick={() => setSel(D.i)} />
      })}
    </div>
  ))
  return (
    <div className="hist">
      <div className="track-head"><h3>سجل الأيام</h3><span className="muted" style={{ fontSize: 13.5 }}>أيام خلصتها كاملة: {full} | مهام خلصتها: {td} من {ta}</span></div>
      <div className="heat">{cols}</div>
      <div className="heat-leg"><span><i className="h0" />لسه</span><span><i className="h1" />جزء</span><span><i className="h2" />خلص كله</span><span><i className="hcur" />النهارده</span></div>
    </div>
  )
}

export default function Tasks({ sel, setSel }) {
  const { S, set, dayDone, now } = useStore()
  const i = sel, D = DAYS[i - 1], w = wk(D.w), done = dayDone(i), total = D.tasks.length
  const rel = i === now.rawIdx ? 'النهارده' : i === now.rawIdx + 1 ? 'بكرة' : i === now.rawIdx - 1 ? 'امبارح' : ''

  const toggle = (id, on) => {
    set(id, on)
    if (on && done + 1 === total) celebrate()
  }

  return (
    <section id="tasks" data-nav="مهام اليوم" className="card" style={{ display: 'grid', gap: 16 }}>
      <div className="track-head">
        <div style={{ display: 'grid', gap: 4 }}>
          <SecTitle n={1}>مهام اليوم</SecTitle>
          <p className="muted" style={{ fontSize: 14 }}>علّم على كل مهمة لما تخلصها. نفس المهام دي في صفحة اليوم في نوشن.</p>
        </div>
        <div className="dnav">
          <button className="btn" type="button" aria-label="اليوم اللي قبله" disabled={i <= 1} onClick={() => setSel(i - 1)}>→</button>
          <button className="btn" type="button" onClick={() => setSel(now.firstDay)}>النهارده</button>
          <button className="btn" type="button" aria-label="اليوم اللي بعده" disabled={i >= TOTAL} onClick={() => setSel(i + 1)}>←</button>
        </div>
      </div>

      <div className="dayhead">
        <div>
          <b><Bdi>{D.title}</Bdi></b> {rel && <span className="pill">{rel}</span>}{D.gate && <> <span className="pill gate">بوابة</span></>}
          <div className="meta">اليوم {i} من {TOTAL} | الأسبوع {D.w}: <Bdi>{w.title}</Bdi>
            {notionUrl(i) && <> | <a href={notionUrl(i)} target="_blank" rel="noopener" style={{ color: 'var(--accent)' }}>افتح اليوم في نوشن ↗</a></>}
          </div>
        </div>
        <div className="dp"><span>{done} من {total}</span><span className="dbar"><i style={{ width: (done / total) * 100 + '%' }} /></span></div>
      </div>

      <ul className="tasks" key={i}>
        {D.tasks.map((x, k) => {
          const id = `d${i}_${k}`, on = !!S[id]
          return (
            <li key={id} className={'task' + (on ? ' on' : '')} style={{ '--c': KC[x.k] || 'var(--accent)', '--i': k }}>
              <label>
                <input type="checkbox" id={id} checked={on} onChange={(e) => toggle(id, e.target.checked)} />
                <span className="ti">{x.ic}</span>
                <b className="tn"><Bdi>{x.t}</Bdi></b>
              </label>
              <Steps steps={x.s} alt={x.alt} />
            </li>
          )
        })}
      </ul>

      {done === total && (
        <div className="alldone"><span style={{ fontSize: 24 }}>🎉</span>
          <div><b>خلصت مهام اليوم ده</b><div className="muted" style={{ fontSize: 13.5 }}>لو لسه عندك وقت، ابدأ في اليوم اللي بعده.</div></div>
          {i < TOTAL && <button className="btn primary" type="button" onClick={() => setSel(i + 1)}>اليوم اللي بعده ←</button>}
        </div>
      )}

      <Heat sel={sel} setSel={setSel} />
    </section>
  )
}
