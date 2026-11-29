import { SecTitle } from '../components/Layout.jsx'

const SCHED = [
  ['var(--buf)', 'ساعتين', '📘 الدرس', 'من Scrimba غالباً، ومعاه مصادر بديلة من باقي كورساتك لو حابب تسمعه من حد تاني'],
  ['var(--p1)', 'ساعتين', '🛠️ تبنيه في ShipOps', 'نفس اللي اتعلمته، تضيفه في المنتج بتاعك على طول'],
  ['var(--p2)', 'ساعة', '🧩 DSA', 'درس أو واجب من كورس مصطفى سعد (++C وبعده DSA)، ومسألة إضافية لو فاضل وقت'],
  ['var(--gate)', '30 د – ساعة', '📨 التقديم', '30 د لحد أسبوع 9، وساعة من أسبوع 10'],
  ['var(--accent)', '20 د', '✍️ التسجيل', 'ملاحظة في «ملاحظاتي» + commit + سطر في سجل الإنجازات'],
]
const RULES = [
  ['الجمعة يوم خفيف (3 ساعات)', 'مراجعة الأسبوع، واختبار من غير AI، وتكمّل اللي فاضل، وتقديم.'],
  ['يوم تقيل في الشغل؟', 'ساعة درس + ساعة بناء + نص ساعة DSA + نص ساعة تقديم. ومفيش دين على بكرة.'],
  ['90 دقيقة + 15 بريك', 'للدرس والبناء. البريك بعيد عن الشاشة، والموبايل بعيد وإنت في البلوك.'],
  ['الـAI مدرس مش بيعمل الشغل', 'لحد بوابة الباك إند: اسأله «اشرحلي» أو «اديني hint» بس. بعدها يساعدك تكتب، وإنت تراجع كل سطر.'],
]

export default function Today() {
  return (
    <section id="today" data-nav="يومك" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={2}>شكل يومك</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>حوالي 6 ساعات مذاكرة مركزة، جنب شغلك في زون نت. نفس الترتيب كل يوم، ومن غير ما تفكر تعمل إيه.</p>
      </div>
      <div className="grid2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 8 }}>
          <h3>يوم عادي (الأحد للخميس + السبت)</h3>
          <ol className="sched">
            {SCHED.map(([c, t, b, d]) => (
              <li key={b} style={{ '--c': c }}><span className="t">{t}</span><span className="k" /><div><b>{b}</b><span className="d">{d}</span></div></li>
            ))}
          </ol>
        </div>
        <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
          <h3>قواعد اليوم</h3>
          <div className="method" style={{ gridTemplateColumns: '1fr' }}>
            {RULES.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  )
}
