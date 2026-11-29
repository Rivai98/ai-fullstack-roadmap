import { W } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { SecTitle } from '../components/Layout.jsx'

export default function Dsa() {
  const { now } = useStore()
  return (
    <section id="dsa-sec" data-nav="DSA" className="card" style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={7}>DSA | ساعة كل يوم</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>موضوع كل أسبوع، ومسألة كل يوم من السهل للصعب. الهدف آخر الخطة: أكتر من 100 مسألة مفهومة، وتعرف تشرحها بالإنجليزي. ده اللي الشركات برا بتسأل فيه.</p>
      </div>
      <div className="dsa">
        {W.map((w) => (
          <div key={w.n} className={w.n === now.cur ? 'live' : ''}>
            <small>أسبوع {w.n}{w.n === now.cur ? ' | دلوقتي' : ''}</small>
            <span dir="ltr" style={{ textAlign: 'right' }}>{w.dsa}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
