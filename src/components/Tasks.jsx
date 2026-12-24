import { Link } from 'react-router-dom'
import { DAYS, KC, PHN, TOTAL, W, fmtD, notionUrl, saadKey, saadNow } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { celebrate } from '../lib/fx'
import Bdi from './Bdi.jsx'
import { SecTitle } from './Layout.jsx'

function Links({ l }) {
  if (!l || !l.length) return null
  return <span className="sl">{l.map(([lb, url]) => <a key={url + lb} className="tl" href={url} target="_blank" rel="noopener"><Bdi>{lb}</Bdi> ↗</a>)}</span>
}

// The current spot in Dr. Mostafa Saad's courses. It follows the ticks on the DSA page, not the day.
function SaadNow() {
  const { S, set } = useStore()
  const n = saadNow(S)
  if (n.finished) return <span className="saadnow"><b>Both courses are finished.</b> Use this block for LeetCode problems by topic.</span>
  const kind = { lec: 'Lecture', hw: 'Homework', proj: 'Project' }[n.item.kind]
  return (
    <span className="saadnow">
      <span><b>Now: {n.topic.name}</b> · about {n.topic.days} days on average · {n.done} of {n.total} items done</span>
      <span className="sn-item">
        {kind}: {n.item.u ? <a href={n.item.u} target="_blank" rel="noopener">{n.item.t} ↗</a> : <a href={n.topic.url} target="_blank" rel="noopener">{n.item.t} ↗</a>}
      </span>
      <span className="sl">
        <button type="button" className="tl" onClick={() => set(saadKey(n.ti, n.ii), true)}>✓ I finished this one</button>
        <Link className="tl" to="/dsa">All topics</Link>
      </span>
    </span>
  )
}

function Item({ st }) {
  const open = st.l && st.l.length === 1 && st.l[0][0] === 'افتح'
  return (
    <>
      {open
        ? <a className="stt sa" href={st.l[0][1]} target="_blank" rel="noopener"><Bdi>{st.t}</Bdi> ↗</a>
        : <span className="stt" dir="auto"><Bdi>{st.t}</Bdi></span>}
      {st.n && <span className="stn" dir="auto"><Bdi>{st.n}</Bdi></span>}
      {st.cur && <SaadNow />}
      {!open && <Links l={st.l} />}
    </>
  )
}

function Steps({ steps }) {
  if (!steps || !steps.length) return null
  const one = steps.length === 1
  return (
    <div className="tsteps">
      {one ? (
        <div className="st one"><Item st={steps[0]} /></div>
      ) : (
        <ol>{steps.map((st, j) => (
          <li key={j} className="st">
            <Item st={st} />
          </li>
        ))}</ol>
      )}
    </div>
  )
}

function Optional({ alt }) {
  if (!alt || !alt.length) return null
  return (
    <div className="topt">
      <b>Optional, only if the lesson is unclear:</b>
      <span className="sl">{alt.map(([lb, url]) => <a key={url} className="tl" href={url} target="_blank" rel="noopener">{lb} ↗</a>)}</span>
    </div>
  )
}

function Goal({ x }) {
  if (!x.goal && !x.dw) return null
  return (
    <>
      {x.goal && <p className="tgoal"><b>Goal:</b> <Bdi>{x.goal}</Bdi></p>}
    </>
  )
}

function DoneWhen({ dw }) {
  if (!dw || !dw.length) return null
  return (
    <div className="tdw">
      <b>✅ Done when</b>
      <ul>{dw.map((d) => <li key={d}><Bdi>{d}</Bdi></li>)}</ul>
    </div>
  )
}

function Heat({ sel, setSel }) {
  const { dayDone, now } = useStore()
  let full = 0, td = 0, ta = 0
  const cols = W.map((w) => (
    <div className="wcol" key={w.n}><small>{w.n}</small>
      {/* A short first week starts lower, so every Friday sits on the same row. */}
      {Array.from({ length: Math.max(0, 7 - DAYS.filter((d) => d.w === w.n).length) }, (_, g) => <span className="gap" key={'g' + g} />)}
      {DAYS.filter((d) => d.w === w.n).map((D) => {
        const t = D.tasks.length, d = dayDone(D.i); ta += t; td += d; if (d === t) full++
        const fri = new Date(D.date + 'T00:00:00Z').getUTCDay() === 5
        const cls = [d === t ? 'h2' : d > 0 ? 'h1' : '', D.i === now.rawIdx ? 'cur' : '', D.i === sel ? 'sel' : '', fri ? 'fri' : ''].join(' ')
        return <button key={D.i} type="button" className={cls} title={`اليوم ${D.i}: ${d} من ${t}`} aria-label={`اليوم ${D.i}`} onClick={() => setSel(D.i)} />
      })}
    </div>
  ))
  return (
    <div className="hist">
      <div className="track-head"><h3>سجل الأيام</h3><span className="muted" style={{ fontSize: 13.5 }}>كل عمود أسبوع، وكل مربع يوم. خلصت {full} يوم كامل، و{td} مهمة من {ta}.</span></div>
      <div className="heat">{cols}</div>
      <div className="heat-leg"><span><i className="h0" />لسه</span><span><i className="h1" />جزء</span><span><i className="h2" />خلص كله</span><span><i className="hcur" />اللي عليه الدور</span><span><i className="hfri" />الجمعة: مراجعة خفيفة</span></div>
    </div>
  )
}

export default function Tasks({ sel, setSel }) {
  const { S, set, dayDone, now } = useStore()
  const i = sel, D = DAYS[i - 1], done = dayDone(i), total = D.tasks.length
  const rel = i === now.rawIdx ? 'اللي عليه الدور' : i < now.rawIdx ? 'خلص هدفه' : ''
  const kind = D.kind === 'light' ? 'يوم مراجعة' : D.gate ? 'بوابة المرحلة، من غير مساعدة' : D.deep ? 'السبت: يوم المشروع' : 'يوم عادي'

  const toggle = (id, on) => {
    set(id, on)
    if (on && done + 1 === total) celebrate()
  }

  return (
    <section id="tasks" data-nav="مهام اليوم" className="card" style={{ display: 'grid', gap: 16 }}>
      <div className="track-head">
        <div style={{ display: 'grid', gap: 4 }}>
          <SecTitle n={1}>مهام اليوم</SecTitle>
          <p className="muted" style={{ fontSize: 14 }}>الخطة بتمشي بالإنجاز مش بالتاريخ. علّم على أول مهمة 🎯 لما كل شروطها تتحقق، والموقع ينقلك لليوم اللي بعده.</p>
        </div>
        <div className="dnav">
          <button className="btn" type="button" aria-label="اليوم اللي قبله" disabled={i <= 1} onClick={() => setSel(i - 1)}>→</button>
          <button className="btn" type="button" onClick={() => setSel(now.firstDay)}>اللي عليه الدور</button>
          <button className="btn" type="button" aria-label="اليوم اللي بعده" disabled={i >= TOTAL} onClick={() => setSel(i + 1)}>←</button>
        </div>
      </div>

      <div className="dayhead">
        <div className="dh-main">
          <div className="dh-top"><b>اليوم {i}</b>{rel && <span className="pill">{rel}</span>}</div>
          {D.kind === 'light'
            ? <div className="dh-title">مراجعة الأسبوع {D.w}</div>
            : <div className="dh-title en" dir="ltr">{D.topic}</div>}
          <div className="meta">
            <span>{kind}</span><span>المرحلة: {PHN(D.ph)}</span><span>متوقع {fmtD(D.date)}</span>
            {notionUrl(i) && <a href={notionUrl(i)} target="_blank" rel="noopener">افتح اليوم في نوشن ↗</a>}
          </div>
        </div>
        <div className="dp"><span>{done} من {total}</span><span className="dbar"><i style={{ width: (done / total) * 100 + '%' }} /></span></div>
      </div>

      <ul className="tasks" key={i}>
        {D.tasks.map((x, k) => {
          const id = `d${i}_${k}`, on = !!S[id]
          return (
            <li key={id} dir="ltr" className={'task' + (on ? ' on' : '')} style={{ '--c': KC[x.k] || 'var(--accent)', '--i': k }}>
              <label>
                <input type="checkbox" id={id} checked={on} onChange={(e) => toggle(id, e.target.checked)} />
                <span className="ti">{x.ic}</span>
                <b className="tn" dir="auto"><Bdi>{x.t}</Bdi></b>
              </label>
              <Goal x={x} />
              <Steps steps={x.s} />
              <DoneWhen dw={x.dw} />
              <Optional alt={x.alt} />
            </li>
          )
        })}
      </ul>

      {done === total && (
        <div className="alldone"><span style={{ fontSize: 24 }}>🎉</span>
          <div><b>خلصت مهام اليوم ده</b><div className="muted" style={{ fontSize: 13.5 }}>كفاية كده النهارده. اليوم اللي بعده هيبقى أول حاجة بكرة.</div></div>
          {i < TOTAL && <button className="btn primary" type="button" onClick={() => setSel(i + 1)}>اليوم اللي بعده ←</button>}
        </div>
      )}

      <Heat sel={sel} setSel={setSel} />
    </section>
  )
}
