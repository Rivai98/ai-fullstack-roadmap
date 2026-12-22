import { SecTitle } from '../components/Layout.jsx'

const LIB = [
  ['Scrimba: Fullstack Path', 'https://scrimba.com/fullstack-path-c0fullstack', 'الكورس الأساسي', 'كل الموديولات اللي فاضلالك، درس درس من غير ما حاجة تتنط: Accessible Development وEssential JavaScript وResponsive وAPIs، وTypeScript، وUI Design وReact وTesting وAdvanced React، وNode وDatabases وExpress، وNext.js وCareer وAI Engineering. كل يوم ليه دروس محددة بلينك مباشر، وأسماء الدروس متراجعة على Scrimba يوم 22 ديسمبر 2026.', true],
  ['Scrimba: AI Engineer Path', 'https://scrimba.com/ai-engineer-path-c02v', 'الأساسي بعد كده', 'الموديولات اللي مش متكررة في Fullstack: Context Engineering وAgents وMCP وDeployment وVercel AI SDK. موديولين اختياريين مش في الأيام: Working with Images and Files وOpen-source Models.', true],
  ['مصطفى سعد: C++ وبعدها DSA', 'https://cskilled.mykajabi.com/products/c', 'الـDSA كل يوم', 'من درس 10 (2D Arrays Practice) لحد الـOOP، وبعدها دبلومة هياكل البيانات والخوارزميات.', true],
  ['الـdocs الرسمية وقت ما تحتاجها', 'https://developer.mozilla.org/', 'مش كورس', 'MDN وTypeScript Handbook وZod وReact Router وReact Hook Form وDrizzle وVitest، وPython وFastAPI لـ Manhaj. بتفتحها من لينك جوه مهمة اليوم بس، على قد اللي المشروع محتاجه.'],
  ['System Design Primer', 'https://github.com/donnemartin/system-design-primer', 'آخر مرحلة', 'Scaling وCaching وQueues، ومنه design docs لـ ShipOps وسيستم القطر.'],
  ['YouGlish وHelloTalk وTandem', 'https://youglish.com/', 'English', 'نطق الكلمات التقنية، ومحادثة مع إنسان كل جمعة.'],
  ['LeetCode وCodeforces', 'https://leetcode.com/', 'تمرين زيادة', 'مسألة على نفس موضوع الـDSA لو فاضل وقت، ومسألة أساسية في يوم التمرين.'],
]

export default function Sources() {
  return (
    <section id="library" data-nav="المصادر" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={5}>المصادر: كورس واحد</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>مصدر أساسي واحد لكل حاجة. ترتيب الموديولات ماشي على مراحلك (JavaScript ← TypeScript ← React ← الباك إند ← AI)، وده مختلف عن ترتيب Scrimba نفسه اللي بيحط الباك إند قبل React وTypeScript في الآخر. الكورسات التانية اللي معاك (Udemy وCatalyst ومازن) مش في الخطة. ولو حاجة مش واضحة، ارجع للـchallenge وحلّه تاني بدل ما تفتح مصدر جديد.</p>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="comp lib">
          <thead><tr><th>الكورس</th><th>دوره</th><th>هتاخد منه إيه</th></tr></thead>
          <tbody>
            {LIB.map(([n, u, role, what, main]) => (
              <tr key={n}>
                <td>{u ? <a href={u} target="_blank" rel="noopener">{n}</a> : n}</td>
                <td className={main ? 'use' : ''}>{role}</td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
