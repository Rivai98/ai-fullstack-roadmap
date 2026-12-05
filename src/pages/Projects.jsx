import { Fragment } from 'react'
import { W, fmtD } from '../lib/plan'
import Bdi from '../components/Bdi.jsx'
import { SecTitle } from '../components/Layout.jsx'

const g = (t) => W.find((w) => w.gate === t)
const IC = { Frontend: '🖥️', Backend: '⚙️', Database: '🗄️', AI: '🤖', Infra: '🚀' }
const PR = [
  { n: 'ShipOps AI', ic: '🚚', w: 'أسابيع 1–17', c: 'var(--p1)', gate: g('بوابة ShipOps AI'),
    idea: 'شركة شحن تجريبية: المندوب بيحدّث الشحنة من موبايله، والمشرف بيسأل AI Agent ليه الشحنة اتأخرت ويوزّع الشغل. بيبدأ صفحة JavaScript بسيطة ويكبر لحد product كامل.',
    L: [['Frontend', ['JavaScript', 'React', 'Next.js', 'Tailwind']], ['Backend', ['Node', 'Express', 'TypeScript', 'Auth']], ['Database', ['PostgreSQL', 'Drizzle']], ['AI', ['AI SDK', 'Agent', 'MCP', 'Evals']], ['Infra', ['Docker', 'GitHub Actions', 'Render + Vercel']]],
    items: ['لينك شغال', 'فيديو دقيقتين', 'README بالمعمارية والـevals'] },
  { n: 'Manhaj RAG', ic: '📚', w: 'أسابيع 19–21 (FastAPI + RAG)', c: 'var(--p2)', gate: g('بوابة Manhaj'),
    idea: 'مساعد عربي/إنجليزي بيجاوب من المناهج بالمصدر، ومعاه evals بأرقام حقيقية.',
    L: [['Frontend', ['Next.js', 'Streaming chat']], ['Backend', ['TypeScript', 'Background jobs']], ['Database', ['PostgreSQL', 'pgvector']], ['AI', ['Embeddings', 'Hybrid search', 'Evals']], ['Infra', ['Tracing', 'CI']]],
    items: ['لينك شغال', 'Eval report', 'فيديو ديمو'] },
  { n: 'Job Copilot', ic: '🎯', w: 'اختياري · بعد الخطة', c: 'var(--p3)', opt: true,
    idea: 'مساعد للتقديم على الشغل: تحط وصف الوظيفة، يقارنه بالـCV بتاعك، ويطلّع CV ورسالة مناسبين للوظيفة، ويتابع طلباتك وإمتى تعمل follow-up. ومعاه تطبيق موبايل بـ Expo، وده بيستغل خبرتك في الموبايل.',
    L: [['Frontend', ['Next.js', 'Expo (React Native)']], ['Backend', ['TypeScript', 'tRPC أو REST']], ['Database', ['PostgreSQL']], ['AI', ['Structured output', 'CV matching', 'Evals']], ['Infra', ['Vercel', 'EAS Build']]],
    items: ['لينك شغال', 'تطبيق موبايل', 'فيديو ديمو'] },
  { n: 'سيستم القطر', ic: '🚆', w: 'RailOps · اختياري · بعد الخطة', c: 'var(--int)', opt: true,
    idea: 'سيستم محطة قطر: الراكب يدوّر على رحلة ويحجز كرسي، والمحطة تتابع مواعيد القطارات والتأخير لايف على شاشة، وAI بيرد على أسئلة الركاب من جدول الرحلات. مشروع System Design قوي: حجز كراسي من غير تكرار، وتحديثات لحظية، وزحمة.',
    L: [['Frontend', ['Next.js', 'شاشة المحطة لايف']], ['Backend', ['Node', 'TypeScript', 'WebSockets']], ['Database', ['PostgreSQL', 'Row locking', 'Redis']], ['AI', ['مساعد الركاب', 'Structured output']], ['Infra', ['Docker', 'Load test']]],
    items: ['لينك شغال', 'حجز بدون تكرار تحت ضغط', 'design doc'] },
]

export default function Projects() {
  return (
    <section id="projects-sec" data-nav="المشاريع" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={4}>المشاريع</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>مشروعين أساسيين عميقين أحسن من كتير سطحيين: ShipOps بيكبر معاك من أسبوع 1 لأسبوع 17، وManhaj من أسبوع 19 لأسبوع 21 (Python + FastAPI + RAG). وفيه مشروعين اختياريين بعد ما الخطة تخلص: Job Copilot وسيستم القطر، لو لسه ما اشتغلتش أو حابب تقوّي الـCV أكتر.</p>
      </div>
      <div className="projgrid four">
        {PR.map((p) => (
          <article key={p.n} className="pc" style={{ '--c': p.c }}>
            <header className="pc-h"><span className="pc-ic">{p.ic}</span><div className="pc-t"><h3>{p.n}</h3><span className="pc-w">{p.w}</span></div></header>
            <p className="idea"><Bdi>{p.idea}</Bdi></p>
            <div className="stack">{p.L.map(([lab, techs], i) => (
              <div key={lab} className="srow" style={{ '--i': i }}><span className="slab"><i>{IC[lab]}</i>{lab}</span>
                <span className="stech" dir="ltr">{techs.map((t, k) => <Fragment key={t}>{k > 0 && <em />}<span>{t}</span></Fragment>)}</span></div>
            ))}</div>
            <footer className="pc-gate"><div className="g-top"><span className="dia" /><b>{p.opt ? 'اختياري' : p.gate.gate}</b><span className="g-date">{p.opt ? 'بعد 9 أبريل' : fmtD(p.gate.gdate)}</span></div>
              <ul>{p.items.map((t) => <li key={t}>{t}</li>)}</ul></footer>
          </article>
        ))}
      </div>
    </section>
  )
}
