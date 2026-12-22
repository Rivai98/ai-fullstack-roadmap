import { P, W } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { SecTitle } from '../components/Layout.jsx'
import Bdi from '../components/Bdi.jsx'

export default function Dsa() {
  const { now } = useStore()
  return (
    <section id="dsa-sec" data-nav="DSA" className="card" style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={7}>DSA | 45 د في اليوم، والسبت ساعة، والجمعة راحة</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>كورسات د. مصطفى سعد بالترتيب وبـ C++: تكمّل دبلومة C++ من درس 10 (2D Arrays Practice) لحد الـOOP، وبعدها دبلومة هياكل البيانات والخوارزميات. بعد كل 3 دروس يوم «تمرين»: تكمّل الواجب الفاضل وتحل مسألة من غير ما تبص على الحل. في الخطة كلها {P.dsaProblems} مسألة من LeetCode وCodeforces، غير واجبات الكورس. ده الرقم الوحيد المعتمد. لو الدرس طويل، كمّل من حيث وقفت بكرة. الخطة بتوصل في كورس الـDSA لحد Binary Search، والباقي (Graphs وDP وBacktracking) بتكمّله بعدها بنفس النظام.</p>
      </div>
      <div className="dsa">
        {W.map((w) => (
          <div key={w.n} className={w.n === now.cur ? 'live' : ''}>
            <small>أسبوع {w.n}{w.n === now.cur ? ' | دلوقتي' : ''}</small>
            <span dir="ltr"><Bdi>{w.dsa}</Bdi></span>
          </div>
        ))}
      </div>
    </section>
  )
}
