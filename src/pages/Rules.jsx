import { DAYS, fmtD, gates } from '../lib/plan'
import Bdi from '../components/Bdi.jsx'
import { SecTitle } from '../components/Layout.jsx'

const IF = [
  ['ما عدتش بوابة', 'يومين مراجعة على النقطة الناقصة من مصدر بديل، وبعدها اختبار تاني بمهمة مختلفة.'],
  ['اتأخرت', 'كمّل من آخر يوم وقفت عنده بزرار ← في مهام اليوم، وقولي أزق المواعيد في الموقع ونوشن مع بعض.'],
  ['خلصت بدري', 'ادخل على مهام اليوم اللي بعده على طول.'],
  ['جالك انترفيو', 'اليومين اللي قبله: راجع مشروعك وجهّز قصص STAR.'],
  ['اتقبلت', 'كمّل الخطة بساعتين في اليوم. الجزء التاني منها هو اللي هيخليك قوي.'],
]

export default function Rules() {
  return (
    <section id="rules" data-nav="القواعد" className="grid2 plain">
      <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <SecTitle n={8}>البوابات</SecTitle>
        <div className="rules">
          {gates.map((g) => {
            const t = DAYS.find((x) => x.date === g.gdate)?.tasks.find((x) => x.k === 'build')
            return <div key={g.n} className="rule"><span className="when">{g.gate}<br /><small className="muted">{fmtD(g.gdate)}</small></span><span><Bdi>{t ? t.d : ''}</Bdi></span></div>
          })}
        </div>
      </div>
      <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
        <h2>لو حصل…</h2>
        <div className="rules">{IF.map(([w, s]) => <div key={w} className="rule"><span className="when">{w}</span><span>{s}</span></div>)}</div>
      </div>
    </section>
  )
}
