import { useEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DAYS, NW, PHC, PHN, PH_DESC, PH_FROM, W, fmtD, hoursAr, weekLabel, weekPhases, wk } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { SecTitle } from '../components/Layout.jsx'

const gateOf = (n) => { const d = DAYS.find((x) => x.w === n && x.gate); return d ? 'بوابة ' + PHN(d.ph) : '' }

// Consecutive weeks of the same phase → legend + colored bands
const ORDER = W.reduce((o, w) => { const l = o[o.length - 1]; if (l && l.ph === w.ph) l.n++; else o.push({ ph: w.ph, n: 1 }); return o }, [])

function Detail({ i }) {
  const { S, set, now } = useStore()
  const navigate = useNavigate()
  const w = wk(i), cur = now.cur
  const dlist = DAYS.filter((d) => d.w === i)
  const phs = weekPhases(i)
  return (
    <div className="detail">
      <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <div className="detail-head"><h3>الأسبوع {i}</h3>{phs.map((k) => <span key={k} className="pill" style={{ background: `color-mix(in srgb,${PHC(k)} 15%,transparent)`, color: PHC(k) }}>{PHN(k)}</span>)}{w.gate && <span className="pill gate">فيه بوابة</span>}{i === cur && <span className="pill">إنت هنا</span>}</div>
        <div className="muted num" style={{ fontSize: 14 }}>متوقع من {fmtD(w.start)} لـ {fmtD(w.end)}</div>
        {phs.map((k) => (
          <div key={k} style={{ display: 'grid', gap: 2 }}>
            <span>{PH_DESC[k]}</span>
            <span className="enline">{PH_FROM[k]}</span>
          </div>
        ))}
        <div style={{ display: 'grid', gap: 6 }}><b style={{ fontSize: 14 }}>🗓️ أيام الأسبوع</b>
          <ul className="checks small">{dlist.map((d) => (
            <li key={d.i}><Link to={`/day/${d.i}`} style={{ color: 'inherit', textDecoration: 'none', display: 'grid', gap: 2 }}>
              <span>اليوم {d.i}{d.kind === 'light' ? ' | مراجعة الأسبوع' : d.gate ? ' | بوابة' : ''}</span>
              {d.kind !== 'light' && <span className="enline">{d.topic}</span>}
            </Link></li>
          ))}</ul></div>
        <div style={{ display: 'grid', gap: 6 }}><b style={{ fontSize: 14 }}>🧩 كورسات د. مصطفى سعد</b>
          <span className="muted" style={{ fontSize: 14 }}>{hoursAr(w.dsaMin)} كل يوم في الأسبوع ده، والسبت ساعتين. <Link to="/dsa">المواضيع ومتوسط أيامها</Link></span></div>
        <div className="navbtns">
          <button className="btn" disabled={i === 1} onClick={() => navigate(`/path/${i - 1}`)}>→ الأسبوع اللي قبله</button>
          <button className="btn" disabled={i === NW} onClick={() => navigate(`/path/${i + 1}`)}>الأسبوع اللي بعده ←</button>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
        <b style={{ fontSize: 14 }}>✅ آخر الأسبوع لازم يبقى | علّم لما يخلص</b>
        <ul className="checks" dir="ltr">{w.done.map((e, j) => {
          const id = `e${i}_${j}`, on = !!S[id]
          return <li key={id}><label className={on ? 'on' : ''}><input type="checkbox" id={id} checked={on} onChange={(ev) => set(id, ev.target.checked)} /><span>{e}</span></label></li>
        })}</ul>
        <div className="gatebox" style={{ background: 'var(--accent-soft)', display: 'grid', gap: 4 }}>
          <b>🧪 اختبار الجمعة</b>
          <span className="enline" style={{ color: 'var(--ink)' }}>{w.test}</span>
        </div>
      </div>
    </div>
  )
}

export default function Path() {
  const { n } = useParams()
  const navigate = useNavigate()
  const { now, evDone } = useStore()
  const cur = now.cur
  const sel = Math.min(NW, Math.max(1, Number(n) || now.curWeek))
  const scroller = useRef(null)
  const fill = cur > NW ? 100 : Math.max(0, ((cur - 1) / (NW - 1)) * 100)

  // Keep the selected week centered in the horizontal track
  useEffect(() => {
    const b = scroller.current?.querySelectorAll('.wk')[sel - 1], sc = scroller.current
    if (!b || !sc) return
    const br = b.getBoundingClientRect(), sr = sc.getBoundingClientRect()
    sc.scrollBy({ left: br.left + br.width / 2 - (sr.left + sr.width / 2), behavior: 'smooth' })
  }, [sel])

  return (
    <section id="path" data-nav="المسار" className="card" style={{ display: 'grid', gap: 16, '--nw': NW }}>
      <div className="track-head">
        <div style={{ display: 'grid', gap: 4 }}>
          <SecTitle n={3}>المراحل والأسابيع</SecTitle>
          <p className="muted" style={{ fontSize: 14 }}>كل دايرة أسبوع بالتقدير، والمعيّن بوابة آخر المرحلة. «إنت هنا» بيمشي مع أول هدف لسه ما خلصش، مش مع التاريخ.</p>
        </div>
        <div className="legend">{ORDER.map((o, k) => <span key={k}><i style={{ background: PHC(o.ph) }} />{PHN(o.ph)}</span>)}</div>
      </div>
      <div className="track-scroll" ref={scroller}>
        <div className="track">
          <div className="rail" style={{ '--p': fill + '%' }}><i style={{ '--p': fill + '%' }} /><span className="dot" /></div>
          {W.map((w) => {
            const i = w.n, done = evDone(i) === w.done.length
            return (
              <button key={i} type="button" className={'wk' + (w.gate ? ' gate' : '') + (done ? ' done' : '') + (i === cur ? ' current' : '')}
                style={{ '--c': PHC(w.ph), '--i': i }} aria-pressed={i === sel} aria-label={`الأسبوع ${i}`} onClick={() => navigate(`/path/${i}`)}>
                <span className="node"><span>{done ? '✓' : i}</span></span>
                <span className="lbl">{weekLabel(i)}</span>
                {w.gate ? <span className="tag">{gateOf(i)}</span> : i === cur ? <span className="tag" style={{ color: 'var(--accent)' }}>إنت هنا</span> : null}
              </button>
            )
          })}
        </div>
        <div className="bands">{ORDER.map((o, k) => <div key={k} className="band" style={{ '--c': PHC(o.ph), gridColumn: `span ${o.n}` }}>{PHN(o.ph)}</div>)}</div>
      </div>
      <Detail i={sel} />
    </section>
  )
}
