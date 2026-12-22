import { Link } from 'react-router-dom'
import { fmtD, gates } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import Bdi from '../components/Bdi.jsx'
import { SecTitle } from '../components/Layout.jsx'

const IF = [
  ['ما عدتش بوابة', 'اللي ناقص من Done when يبقى أول خطوة في الجلسة الجاية. ذاكر النقطة دي تاني من نفس الكورس، وبعدها اعمل البوابة تاني بمهمة مختلفة.'],
  ['اتأخرت', 'مفيش متأخر. الموقع بيوريك أول هدف لسه ما خلصش، فكمّل منه. بس ما تفوّتش يومين ورا بعض.'],
  ['يوم تقيل في الشغل', 'اعمل نسخة صغيرة: الـRecall والـScrimba 45 د بس، والعادات. ما تعلّمش على الهدف، كمّله بكرة.'],
  ['خلصت بدري', 'ما تجريش على اليوم اللي بعده. ارجع للملاحظات اللي ميعاد مراجعتها النهارده، أو حل مسألة DSA زيادة.'],
  ['جالك انترفيو', 'اليومين اللي قبله: راجع مشروعك وجهّز قصص STAR.'],
  ['اتقبلت', 'كمّل الخطة بساعتين في اليوم. المراحل اللي جاية هي اللي هتخليك قوي.'],
]

export default function Rules() {
  const { now } = useStore()
  return (
    <section id="rules" data-nav="القواعد" className="grid2 plain">
      <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <SecTitle n={8}>المراحل والبوابات</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>كل مرحلة بتخلص لما كل شروط بوابتها تتحقق، من غير AI. التاريخ تقدير بس، ومعاه احتياطي.</p>
        <div className="rules">
          {gates.map((g) => (
            <div key={g.k} className="rule" style={g.k === now.phase.k ? { borderColor: 'var(--accent)' } : undefined}>
              <span className="when" style={{ color: g.c }}>{g.name}{g.k === now.phase.k ? ' | إنت هنا' : ''}<br /><small className="muted">متوقع {fmtD(g.est)}، وبالاحتياطي {fmtD(g.estBuffer)}</small><br /><small><Link to={`/day/${g.gateDay}`} style={{ color: 'var(--accent)' }}>يوم البوابة ←</Link></small></span>
              <span style={{ display: 'grid', gap: 4 }}>
                <span><Bdi>{g.about}</Bdi></span>
                <span dir="ltr" style={{ fontSize: 13.5 }}><b>Done when:</b> <Bdi>{g.dw.join(' · ')}</Bdi></span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <h2>لو حصل…</h2>
        <div className="rules">{IF.map(([w, s]) => <div key={w} className="rule"><span className="when">{w}</span><span><Bdi>{s}</Bdi></span></div>)}</div>
      </div>
    </section>
  )
}
