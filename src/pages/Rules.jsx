import { Link } from 'react-router-dom'
import { PH_DESC, PH_FROM, fmtD, gates } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { SecTitle } from '../components/Layout.jsx'

const IF = [
  ['ما عدتش بوابة', 'الشرط اللي ناقص يبقى أول خطوة في الجلسة الجاية. ذاكر النقطة دي تاني من نفس الكورس، وبعدها اعمل البوابة تاني بمهمة مختلفة.'],
  ['اتأخرت', 'مفيش متأخر. الموقع بيوريك أول هدف لسه ما خلصش، فكمّل منه. بس ما تفوّتش يومين ورا بعض.'],
  ['يوم تقيل في الشغل', 'اعمل نسخة صغيرة: 45 دقيقة من الدرس والعادات بس. ما تعلّمش على الهدف، وكمّله بكرة.'],
  ['خلصت بدري', 'ما تجريش على اليوم اللي بعده. راجع الملاحظات اللي ميعادها النهارده، أو حل مسألة زيادة.'],
  ['جالك انترفيو', 'اليومين اللي قبله: راجع مشروعك وجهّز قصصك.'],
  ['اتقبلت', 'كمّل الخطة بساعتين في اليوم. المراحل اللي جاية هي اللي هتخليك قوي.'],
]

export default function Rules() {
  const { now } = useStore()
  return (
    <section id="rules" data-nav="القواعد" className="grid2 plain">
      <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <SecTitle n={8}>المراحل والبوابات</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>كل مرحلة بتخلص لما كل شروط بوابتها تتحقق، من غير مساعدة. التاريخ تقدير بس، ومعاه احتياطي.</p>
        {gates.map((g, k) => (
          <div key={g.k} className={'phase' + (g.k === now.phase.k ? ' live' : '')}>
            <div className="phase-h">
              <b style={{ color: g.c }}>{k + 1}. {g.name}</b>
              {g.k === now.phase.k && <span className="pill">إنت هنا</span>}
              <small>متوقع {fmtD(g.est)}، وبالاحتياطي {fmtD(g.estBuffer)}</small>
            </div>
            <span>{PH_DESC[g.k]}</span>
            <span className="enline">{PH_FROM[g.k]}</span>
            <b style={{ fontSize: 13.5 }}>شروط البوابة:</b>
            <ul className="enlist">{g.dw.map((x) => <li key={x}>{x}</li>)}</ul>
            <Link to={`/day/${g.gateDay}`} style={{ color: 'var(--accent)', fontSize: 13.5, fontWeight: 600 }}>افتح يوم البوابة ←</Link>
          </div>
        ))}
      </div>
      <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <h2>لو حصل…</h2>
        <div className="rules">{IF.map(([w, s]) => <div key={w} className="rule"><span className="when">{w}</span><span>{s}</span></div>)}</div>
      </div>
    </section>
  )
}
