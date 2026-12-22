import { Fragment, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DAYS, NOTION_HUB, NW, PHL, P, TOTAL, fmtD } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { countUp, heroFx } from '../lib/fx'
import Tasks from '../components/Tasks.jsx'

const CHAIN = ['JavaScript', 'TypeScript', 'React', 'ShipOps', 'Backend', 'AI', 'Manhaj']
const STACK = ['JavaScript', 'DOM', 'TypeScript', 'React', 'React Router', 'Node.js', 'Express', 'PostgreSQL', 'Vitest', 'Next.js', 'AI SDK', 'Agents', 'MCP', 'RAG', 'pgvector', 'Python', 'FastAPI', 'Evals']

function Now() {
  const { now, S } = useStore()
  const ref = useRef(null)
  const { rawIdx: ptr, phase, nextGate: ng, goalsLeft, late, finished } = now
  const td = DAYS[ptr - 1]
  const doneDays = DAYS.filter((d) => S[`d${d.i}_0`]).length
  const pct = Math.round((doneDays / TOTAL) * 100)
  const pi = PHL.findIndex((p) => p.k === phase.k) + 1
  useEffect(() => { countUp(ref.current) }, [])
  return (
    <div className="card now" ref={ref}>
      <div className="now-top"><span className="muted">إنت دلوقتي في</span>
        <span className="pill" style={{ background: `color-mix(in srgb,${phase.c} 15%,transparent)`, color: phase.c }}>{phase.name}</span></div>
      <div className="nowrow">
        <div style={{ display: 'grid', gap: 6 }}>
          <div className="big">{finished ? 'خلصت 🎯' : 'اليوم ' + ptr}</div>
          <div className="muted" style={{ fontSize: 13.5 }}>من {TOTAL} يوم | الأسبوع {td.w} من {NW}</div>
          <div className="muted" style={{ fontSize: 15 }}>متوقع {fmtD(td.date)}{late > 0 ? ` | متأخر ${late} يوم عن التقدير، عادي: كمّل من هنا` : ''}</div>
        </div>
        <div className="ring2" title={`المرحلة ${pi} من ${PHL.length}`}>
          <svg viewBox="0 0 100 100"><circle className="bg" cx="50" cy="50" r="42" /><circle className="arc" cx="50" cy="50" r="42" style={{ '--off': 264 - (264 * pi) / PHL.length }} /></svg>
          <div><span><small>المرحلة</small><b>{pi}</b>من {PHL.length}</span></div>
        </div>
      </div>
      <a className="today" href="#tasks"><span>🎯 اللي عليه الدور</span><i>المهام ↓</i><b>{td.kind === 'light' ? 'Weekly review' : td.topic}</b></a>
      <div style={{ display: 'grid', gap: 6 }}>
        <div className="now-top" style={{ fontSize: 13 }}><span>🚪 شروط البوابة الجاية</span><span className="muted">متوقع {fmtD(ng.est)}</span></div>
        <ul className="enlist">{ng.dw.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        <div className="now-top" style={{ fontSize: 13 }}><span>اللي خلصته من الخطة</span><span className="num">{doneDays} من {TOTAL}</span></div>
        <div className="meter"><i style={{ '--p': pct + '%' }} /></div>
      </div>
      <div className="stats">
        <div className="stat"><b className="num">{doneDays}</b><span>يوم خلصت هدفه</span></div>
        <div className="stat"><b className="num">{goalsLeft(ng.gateDay)}</b><span>هدف للبوابة</span></div>
        <div className="stat"><b className="num">{TOTAL - doneDays}</b><span>يوم فاضل</span></div>
      </div>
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
          <span className="eyebrow">{NW} أسبوع تقريباً، متقسمين {PHL.length} مراحل | بدأت {fmtD(P.start)}</span>
          <h1>من الرجوع للكود لحد وظيفة <span className="shine" style={{ whiteSpace: 'nowrap' }}>AI Full-Stack</span> <span className="shine">Engineer</span></h1>
          <p className="muted">كورس واحد، وهدف واحد واضح كل يوم، وكل مرحلة بتخلص بشروط مش بتاريخ. والقواعد كلها مبنية على أبحاث، شوفها في <Link to="/today" style={{ color: 'var(--accent)', fontWeight: 600 }}>يومك</Link>. ونفس الأيام موجودة في <a href={NOTION_HUB} target="_blank" rel="noopener" style={{ color: 'var(--accent)', fontWeight: 600 }}>نوشن</a>.</p>
          <div className="chain" aria-label="المراحل بالترتيب">{CHAIN.map((c, k) => <Fragment key={c}>{k > 0 && <i>→</i>}<span>{c}</span></Fragment>)}</div>
          <div className="dnav" style={{ marginTop: 6 }}>
            <Link className="btn primary" to="/path">المراحل والأسابيع ←</Link>
            <Link className="btn" to="/today">يومك والأبحاث</Link>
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
