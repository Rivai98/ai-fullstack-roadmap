import { SecTitle } from '../components/Layout.jsx'

const LIB = [
  ['Scrimba: Fullstack Path', 'https://scrimba.com/fullstack-path-c0fullstack', 'العمود الفقري', 'خلصت منه 22%. هتكمّل من Essential JavaScript لحد Next.js وCareer، والدروس مربوطة بالأيام بلينكات مباشرة.', true],
  ['Scrimba: AI Engineer Path', 'https://scrimba.com/ai-engineer-path-c02v', 'أساسي للـAI', 'Structured output، وContext، وAI SDK، وAgents، وMCP، وEmbeddings وRAG. وroadmap.sh نفسه بيرشّحه.', true],
  ['Maximilian: NodeJS', 'https://www.udemy.com/course/nodejs-the-complete-guide/learn/', 'بديل للباك إند', 'Express، وREST، وValidation، وError handling، وAuth، وTesting، وDeploy، وNode + TypeScript.'],
  ['Angela Yu: Bootcamp', 'https://www.udemy.com/course/the-complete-web-development-bootcamp/learn/', 'بديل أبسط', 'DOM، وFlexbox وGrid، وGit، وAPIs، وSQL وPostgreSQL، وAuth، وReact.'],
  ['يحيى العربي: React 19', 'https://www.udemy.com/course/reactjs-19-the-complete-guide-for-beginners/learn/', 'بديل عربي', 'JS وTS refresher، وReact Hooks، وRouting، وRules of React.'],
  ['Next.js (Udemy)', 'https://www.udemy.com/course/nextjs-build-dynamic-fast-scalable-web-applications/learn/', 'بديل', 'أساسيات Next.js في أسبوع 9.'],
  ['Catalyst: Backend + Frontend Mastery', 'https://learning.catalystai.llc/learn/courses/backend-mastery/lessons/100', 'عمق', 'HTTP، وSQL، وTransactions، وAuth، وDocker، وCI/CD، وSystem Design، والانترفيو.'],
  ['مازن: AI Engineering (arabic.tech)', 'https://arabic.tech/learn/course/46/lesson/17038', 'بديل عربي للـAI', 'Prompting، وStructured outputs، وAgents، وRAG، وEvals، وPrompt injection.'],
  ['مصطفى سعد: دبلومة البرمجة والـOOP بـ C++', 'https://cskilled.mykajabi.com/products/c', 'ساعة الـDSA', 'إنت واقف عند درس 10. هتكمّل منه: Functions وRecursion وStruct وSTL وPointers وOOP، وكل درس وواجبه.', true],
  ['مصطفى سعد: دبلومة هياكل البيانات والخوارزميات بـ C++', 'https://cskilled.mykajabi.com/products/c-5', 'ساعة الـDSA بعدها', 'من أسبوع 8: Vector وLinked List وStack وQueue وTrees وHeap وHash وSorting وBinary Search وGraphs وDP.', true],
  ['LeetCode وCodeforces وNeetCode', 'https://neetcode.io/roadmap', 'تمرين إضافي', 'مسألة على نفس موضوع اليوم لو فاضل وقت. مش لازم تمشي بالترتيب.'],
  ['roadmap.sh', 'https://roadmap.sh/full-stack', 'خريطة', 'نقط التفتيش (Static ← Interactivity ← CRUD ← Deployment ← CI/CD) ومواضيع الـAI Engineer.'],
]

export default function Sources() {
  return (
    <section id="library" data-nav="المصادر" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={5}>كل الكورسات اللي معاك</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>كل درس ليه مصدر أساسي، ومعاه مصادر بديلة من باقي كورساتك. لو حاجة مش واضحة، اسمعها من حد تاني بدل ما تقف.</p>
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
