import { W } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { SecTitle } from '../components/Layout.jsx'
import Bdi from '../components/Bdi.jsx'

export default function Dsa() {
  const { now } = useStore()
  return (
    <section id="dsa-sec" data-nav="DSA" className="card" style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={7}>DSA | ساعة كل يوم</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>ساعة كل يوم من كورسات مصطفى سعد بالترتيب: تكمّل دبلومة C++ من درس 10 لحد الـOOP، وبعدها دبلومة هياكل البيانات والخوارزميات. ومعاك مسألة إضافية من LeetCode أو Codeforces على نفس الموضوع لو فاضل وقت. لو الدرس طويل، كمّل من حيث وقفت بكرة. مش لازم تمشي بالحرف.</p>
      </div>
      <div className="dsa">
        {W.map((w) => (
          <div key={w.n} className={w.n === now.cur ? 'live' : ''}>
            <small>أسبوع {w.n}{w.n === now.cur ? ' | دلوقتي' : ''}</small>
            <span><Bdi>{w.dsa}</Bdi></span>
          </div>
        ))}
      </div>
    </section>
  )
}
