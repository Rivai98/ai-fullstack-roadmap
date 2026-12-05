import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DAYS, NOTION_HUB, NW, P, PHC, TOTAL, W, fmtD, wk } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { countUp, heroFx } from '../lib/fx'
import Bdi from '../components/Bdi.jsx'
import Tasks from '../components/Tasks.jsx'

const STACK = ['JavaScript', 'DOM', 'Node.js', 'Express', 'PostgreSQL', 'TypeScript', 'React', 'Next.js', 'Tailwind', 'Vitest', 'AI SDK', 'Agents', 'MCP', 'RAG', 'pgvector', 'Evals', 'Docker', 'GitHub Actions']

function Now() {
  const { now, doneEv, totalEv } = useStore()
  const ref = useRef(null)
  const { cur, dayIdx, nextGate: ng, daysUntil } = now
  const n = now.curWeek, w = wk(n)
  const td = DAYS[Math.max(1, dayIdx) - 1]
  const pct = Math.round((doneEv / totalEv) * 100)
  useEffect(() => { countUp(ref.current) }, [])
  return (
    <div className="card now" ref={ref}>
      <div className="now-top"><span className="muted">إنت دلوقتي في</span>
        <span className="pill" style={{ background: `color-mix(in srgb,${PHC(w.ph)} 15%,transparent)`, color: PHC(w.ph) }}>{w.phase}</span></div>
      <div className="nowrow">
        <div style={{ display: 'grid', gap: 6 }}>
          <div className="big">{cur > NW ? 'خلصت 🎯' : 'الأسبوع ' + n}</div>
          <div className="muted" style={{ fontSize: 15 }}><Bdi>{w.title}</Bdi> | {w.range}</div>
        </div>
        <div className="ring2" title={`الأسبوع من ${NW}`}>
          <svg viewBox="0 0 100 100"><circle className="bg" cx="50" cy="50" r="42" /><circle className="arc" cx="50" cy="50" r="42" style={{ '--off': 264 - (264 * n) / NW }} /></svg>
          <div><span><b>{n}</b>من {NW}</span></div>
        </div>
      </div>
      <a className="today" href="#tasks"><span>📘 النهارده</span><b><Bdi>{td.topic}</Bdi></b><i>مهام النهارده ↓</i></a>
      <div style={{ display: 'grid', gap: 6 }}>
        <div className="now-top" style={{ fontSize: 13 }}><span>🛠️ ShipOps الأسبوع ده</span></div>
        <div style={{ fontSize: 14 }}><Bdi>{w.product}</Bdi></div>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        <div className="now-top" style={{ fontSize: 13 }}><span>اللي خلصته من الخطة</span><span className="num">{doneEv} من {totalEv}</span></div>
        <div className="meter"><i style={{ '--p': pct + '%' }} /></div>
      </div>
      <div className="stats">
        <div className="stat"><b className="num">{dayIdx}</b><span>اليوم من {TOTAL}</span></div>
        <div className="stat"><b className="num">{Math.max(0, TOTAL - dayIdx)}</b><span>يوم فاضل</span></div>
        <div className="stat"><b className="num">{daysUntil(ng.gdate)}</b><span>يوم لـ{ng.gate}</span></div>
      </div>
      <div className="pill gate" style={{ justifySelf: 'start' }}>{ng.gate}: {fmtD(ng.gdate)}</div>
    </div>
  )
}

export default function Home() {
  const cv = useRef(null)
  const params = useParams()
  const { now } = useStore()
  const fromUrl = Number(params.i)
  const [sel, setSel] = useState(fromUrl >= 1 && fromUrl <= TOTAL ? fromUrl : now.firstDay)

  useEffect(() => heroFx(cv.current), [])
  useEffect(() => { if (fromUrl >= 1 && fromUrl <= TOTAL) { setSel(fromUrl); document.getElementById('tasks')?.scrollIntoView() } }, [fromUrl])

  return (
    <>
      <section className="hero">
        <canvas id="heroFx" ref={cv} aria-hidden="true" />
        <div className="lead">
          <span className="eyebrow">{NW} أسبوع | {fmtD(P.start)} ← {fmtD(P.end)}</span>
          <h1>من الرجوع للكود لحد وظيفة <span className="shine" style={{ whiteSpace: 'nowrap' }}>AI Full-Stack</span> <span className="shine">Engineer</span></h1>
          <p className="muted">خطة متدرجة على طريقة Scrimba: منتج واحد اسمه <b>ShipOps</b> بيكبر معاك من أول يوم. كل حاجة تتعلمها النهارده تبنيها فيه النهارده. وبعده مشروع تاني <b>Manhaj RAG</b>، وDSA كل يوم، والتقديم من أول يوم. نفس المهام بالظبط موجودة في <a href={NOTION_HUB} target="_blank" rel="noopener" style={{ color: 'var(--accent)', fontWeight: 600 }}>نوشن</a>.</p>
          <div className="dnav" style={{ marginTop: 6 }}>
            <Link className="btn primary" to="/path">المسار أسبوع بأسبوع ←</Link>
            <Link className="btn" to="/today">شكل يومك</Link>
          </div>
        </div>
        <Now />
      </section>

      <div className="marquee" aria-hidden="true"><div className="mq-track">
        {[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}
      </div></div>

      <Tasks sel={sel} setSel={setSel} />
    </>
  )
}
