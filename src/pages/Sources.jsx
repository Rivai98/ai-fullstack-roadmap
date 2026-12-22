import { SecTitle } from '../components/Layout.jsx'

const LIB = [
  ['Scrimba: Fullstack Path', 'https://scrimba.com/fullstack-path-c0fullstack', 'الكورس الأساسي', 'بالترتيب: Essential JavaScript وResponsive وAPIs، وTypeScript، وReact وAdvanced React، وNode وSQL وExpress وTesting، وNext.js وCareer وAI Engineering. كل يوم ليه دروس محددة بلينك مباشر.', true],
  ['Scrimba: AI Engineer Path', 'https://scrimba.com/ai-engineer-path-c02v', 'الأساسي بعد كده', 'Structured output وContext وAI SDK وAgents وMCP، وبعدها Embeddings وRAG لـ Manhaj.', true],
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
        <SecTitle n={5}>المصادر: كورس واحد بالترتيب</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>مصدر أساسي واحد لكل حاجة. الكورسات التانية اللي معاك (Udemy وCatalyst ومازن) مش في الخطة. ولو حاجة مش واضحة، ارجع للـchallenge وحلّه تاني بدل ما تفتح مصدر جديد.</p>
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
