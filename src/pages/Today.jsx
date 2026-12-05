import { SecTitle } from '../components/Layout.jsx'

const SCHED = [
  ['var(--buf)', 'ساعة ونص', '📘 الدرس', 'من Scrimba أو Udemy أو الـdocs الرسمية، ومعاه مصادر بديلة لو حابب تسمعه من حد تاني'],
  ['var(--p1)', 'ساعة ونص', '🛠️ تبنيه في المشروع', 'نفس اللي اتعلمته، تضيفه في ShipOps أو Manhaj على طول. السبت 3 ساعات'],
  ['var(--p2)', '45 د', '🧩 DSA', 'درس أو واجب من كورس د. مصطفى سعد بـ C++، وكل رابع يوم تمرين. السبت ساعة'],
  ['var(--int)', '30 د', '🗣️ English', '5 أيام من 6 كلام: محادثة صوتية مع AI وتسجّل نفسك. الجمعة مع إنسان (HelloTalk أو Tandem أو tutor). من أسبوع 23: 45 د'],
  ['var(--gate)', '30 – 45 د', '📨 التقديم', 'Full Stack وFrontend (React): 2 طلب لحد أسبوع 12، والجد من 13 (3 + follow-up)، ووظايف AI وremote من 18. مصر ← الخليج ← remote'],
  ['var(--accent)', '15 د', '✍️ التسجيل', 'ملاحظة في «ملاحظاتي» + commit + سطر في سجل الإنجازات'],
]
const RULES = [
  ['السبت يوم طويل (حوالي 7 ساعات)', 'نفس اليوم، بس البناء 3 ساعات والـDSA ساعة. ده اليوم اللي بتخلّص فيه الحاجات الكبيرة.'],
  ['الجمعة يوم خفيف (حوالي 3 ساعات)', 'مراجعة الأسبوع، واختبار من غير AI، وتكمّل اللي فاضل، وEnglish، وتقديم.'],
  ['يوم تقيل في الشغل؟ (ساعتين)', '45 د درس + 45 د بناء + 15 د English + 15 د تسجيل. والباقي يتعوض السبت. ومفيش دين على بكرة.'],
  ['أسبوعين احتياطي', 'أسبوع 13 وأسبوع 22 للتعويض. لو مفيش متأخر: mock interviews وتقديم أقوى.'],
  ['90 دقيقة + 15 بريك', 'للدرس والبناء. البريك بعيد عن الشاشة، والموبايل بعيد وإنت في البلوك.'],
  ['الـAI مدرس مش بيعمل الشغل', 'لحد بوابة الباك إند: اسأله «اشرحلي» أو «اديني hint» بس. بعدها يساعدك تكتب، وإنت تراجع كل سطر.'],
]

export default function Today() {
  return (
    <section id="today" data-nav="يومك" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={2}>شكل يومك</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>حوالي 5 ساعات مذاكرة مركزة في أيام الأسبوع، جنب شغلك في زون نت. نفس الترتيب كل يوم، ومن غير ما تفكر تعمل إيه.</p>
      </div>
      <div className="grid2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 8 }}>
          <h3>يوم عادي (الأحد للخميس)</h3>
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
