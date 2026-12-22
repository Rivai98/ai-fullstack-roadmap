import { Fragment } from 'react'
import { fmtD, gates } from '../lib/plan'
import Bdi from '../components/Bdi.jsx'
import { SecTitle } from '../components/Layout.jsx'

const g = (k) => gates.find((x) => x.k === k)
const IC = { Frontend: '🖥️', Backend: '⚙️', Database: '🗄️', AI: '🤖', Infra: '🚀' }
const PR = [
  { n: 'ShipOps AI', ic: '🚚', w: 'بيبدأ بعد بوابة React، ويكبر لحد مرحلة AI', c: 'var(--p1)', gate: g('ai'),
    idea: 'شركة شحن تجريبية: المندوب بيحدّث الشحنة من موبايله، والمشرف بيسأل AI Agent ليه الشحنة اتأخرت ويوزّع الشغل. بيبدأ واجهة React على API وهمي، وبعدها باك إند حقيقي، وبعدها AI.',
    L: [['Frontend', ['React', 'TypeScript', 'React Router', 'React Hook Form']], ['Backend', ['Node', 'Express', 'TypeScript', 'Auth']], ['Database', ['PostgreSQL', 'Drizzle']], ['AI', ['AI SDK', 'Agent', 'MCP', 'Evals']], ['Infra', ['Vitest', 'GitHub Actions', 'Render + Vercel']]],
    items: ['لينك شغال', 'فيديو دقيقتين', 'README بالمعمارية والـevals'] },
  { n: 'Manhaj RAG', ic: '📚', w: 'بعد ShipOps AI · Python وFastAPI على قد المشروع', c: 'var(--p2)', gate: g('rag'),
    idea: 'المدرس يرفع كتب المنهج PDF، والطالب يسأل بالعربي أو الإنجليزي، والمساعد يرد من الكتاب بس ويقول الصفحة. لو الإجابة مش في الكتاب يقول كده. ومعاه evals بأرقام.',
    L: [['Frontend', ['Next.js', 'Streaming chat']], ['Backend', ['Python', 'FastAPI', 'Background jobs']], ['Database', ['PostgreSQL', 'pgvector']], ['AI', ['Embeddings', 'Hybrid search', 'Evals']], ['Infra', ['Tracing', 'CI']]],
    items: ['لينك شغال', 'Eval report', 'فيديو ديمو'] },
  { n: 'سيستم القطر', ic: '🚆', w: 'RailOps · المشروع التالت · اختياري · بعد الخطة', c: 'var(--int)', opt: true,
    idea: 'سيستم محطة قطر: الراكب يدوّر على رحلة ويحجز كرسي، والمحطة تتابع مواعيد القطارات والتأخير لايف على شاشة، وAI بيرد على أسئلة الركاب من جدول الرحلات. مشروع System Design قوي: حجز كراسي من غير تكرار، وتحديثات لحظية، وزحمة.',
    L: [['Frontend', ['Next.js', 'شاشة المحطة لايف']], ['Backend', ['Node', 'TypeScript', 'WebSockets']], ['Database', ['PostgreSQL', 'Row locking', 'Redis']], ['AI', ['مساعد الركاب', 'Structured output']], ['Infra', ['Docker', 'Load test']]],
    items: ['لينك شغال', 'حجز بدون تكرار تحت ضغط', 'design doc'] },
]

export default function Projects() {
  return (
    <section id="projects-sec" data-nav="المشاريع" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={4}>المشاريع</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>3 مشاريع بس: ShipOps وManhaj أساسيين، وسيستم القطر (RailOps) مشروع تالت اختياري للـSystem Design. الأساس بتاعك Node وTypeScript، وأي حاجة تانية (زي Python في Manhaj) بتتعلمها على قد المشروع.</p>
      </div>
      <div className="projgrid">
        {PR.map((p) => (
          <article key={p.n} className="pc" style={{ '--c': p.c }}>
            <header className="pc-h"><span className="pc-ic">{p.ic}</span><div className="pc-t"><h3>{p.n}</h3><span className="pc-w">{p.w}</span></div></header>
            <p className="idea"><Bdi>{p.idea}</Bdi></p>
            <div className="stack">{p.L.map(([lab, techs], i) => (
              <div key={lab} className="srow" style={{ '--i': i }}><span className="slab"><i>{IC[lab]}</i>{lab}</span>
                <span className="stech" dir="ltr">{techs.map((t, k) => <Fragment key={t}>{k > 0 && <em />}<span>{t}</span></Fragment>)}</span></div>
            ))}</div>
            <footer className="pc-gate"><div className="g-top"><span className="dia" /><b>{p.opt ? 'اختياري' : p.gate.gate}</b><span className="g-date">{p.opt ? 'بعد آخر بوابة' : 'متوقع ' + fmtD(p.gate.est)}</span></div>
              <ul>{p.items.map((t) => <li key={t}>{t}</li>)}</ul></footer>
          </article>
        ))}
      </div>
    </section>
  )
}
