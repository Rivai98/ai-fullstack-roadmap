import { P, W } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { SecTitle } from '../components/Layout.jsx'

export default function Dsa() {
  const { now } = useStore()
  return (
    <section id="dsa-sec" data-nav="DSA" className="card" style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={7}>حل المسائل</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>45 دقيقة كل يوم، والسبت ساعة، والجمعة راحة. كورسات د. مصطفى سعد بالترتيب: تكمّل كورس C++ من درس 10، وبعده كورس هياكل البيانات والخوارزميات. بعد كل 3 دروس يوم تمرين تكمّل فيه الواجب وتحل مسألة لوحدك. في الخطة {P.dsaProblems} مسألة غير واجبات الكورس. والخطة بتوصل في الكورس التاني لحد البحث الثنائي، والباقي بتكمّله بعدها بنفس النظام.</p>
      </div>
      <div className="dsa">
        {W.map((w) => (
          <div key={w.n} className={w.n === now.cur ? 'live' : ''}>
            <small>أسبوع {w.n}{w.n === now.cur ? ' | دلوقتي' : ''}</small>
            <span dir="ltr" style={{ textAlign: 'left' }}>{w.dsa.split(' ← ').join(' → ')}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
