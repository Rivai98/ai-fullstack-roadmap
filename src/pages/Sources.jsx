import { SecTitle } from '../components/Layout.jsx'

const LIB = [
  ['Scrimba: Fullstack Path', 'https://scrimba.com/fullstack-path-c0fullstack', 'العمود الفقري', 'خلصت منه 22%. هتكمّل من Essential JavaScript لحد Next.js وCareer، والدروس مربوطة بالأيام بلينكات مباشرة.', true],
  ['Scrimba: AI Engineer Path', 'https://scrimba.com/ai-engineer-path-c02v', 'أساسي للـAI', 'Structured output، وContext، وAI SDK، وAgents، وMCP، وEmbeddings وRAG. وroadmap.sh نفسه بيرشّحه.', true],
  ['Maximilian: NodeJS', 'https://www.udemy.com/course/nodejs-the-complete-guide/learn/', 'بديل للباك إند', 'Express، وREST، وValidation، وError handling، وAuth، وTesting، وDeploy، وNode + TypeScript.'],
  ['Angela Yu: Bootcamp', 'https://www.udemy.com/course/the-complete-web-development-bootcamp/learn/', 'بديل أبسط', 'DOM، وFlexbox وGrid، وGit، وAPIs، وSQL وPostgreSQL، وAuth، وReact.'],
  ['يحيى العربي: React 19', 'https://www.udemy.com/course/reactjs-19-the-complete-guide-for-beginners/learn/', 'بديل عربي', 'JS وTS refresher، وReact Hooks، وRouting، وRules of React.'],
  ['Next.js (Udemy)', 'https://www.udemy.com/course/nextjs-build-dynamic-fast-scalable-web-applications/learn/', 'بديل', 'أساسيات Next.js في أسبوع 11.'],
  ['Catalyst: Backend + Frontend Mastery', 'https://learning.catalystai.llc/learn/courses/backend-mastery/lessons/100', 'عمق', 'HTTP، وSQL، وTransactions، وAuth، وDocker، وCI/CD، وSystem Design، والانترفيو.'],
  ['مازن: AI Engineering (arabic.tech)', 'https://arabic.tech/learn/course/46/lesson/17038', 'بديل عربي للـAI', 'Prompting، وStructured outputs، وAgents، وRAG، وEvals، وPrompt injection.'],
  ['مصطفى سعد: دبلومة البرمجة والـOOP بـ C++', 'https://cskilled.mykajabi.com/products/c', 'وقت الـDSA (45 د)', 'إنت واقف عند درس 10. هتكمّل منه: Functions وRecursion وStruct وSTL وPointers وOOP، وكل درس وواجبه.', true],
  ['مصطفى سعد: دبلومة هياكل البيانات والخوارزميات بـ C++', 'https://cskilled.mykajabi.com/products/c-5', 'وقت الـDSA بعدها', 'من أسبوع 10: Vector وLinked List وStack وQueue وTrees وHeap وHash وSorting وBinary Search وGraphs وDP.', true],
  ['TypeScript Handbook + Total TypeScript', 'https://www.typescriptlang.org/docs/handbook/intro.html', 'أسبوع TypeScript', 'Narrowing وGenerics وUtility types وstrict mode. وZod للـvalidation.', true],
  ['Python Tutorial (الرسمي)', 'https://docs.python.org/3/tutorial/', 'أسبوع Python', 'الأساسيات وdata structures وclasses وmodules، ومعاه pytest وhttpx.', true],
  ['FastAPI Tutorial (الرسمي)', 'https://fastapi.tiangolo.com/tutorial/', 'Manhaj backend', 'Pydantic وDependencies وSQL وSecurity وTesting وDocker.', true],
  ['Docker + Redis + BullMQ docs', 'https://docs.docker.com/get-started/', 'عمق الباك إند', 'Dockerfile وCompose، والكاش بـ Redis، والـqueues بـ retries.'],
  ['System Design Primer', 'https://github.com/donnemartin/system-design-primer', 'أسبوعين System Design', 'Scaling وCaching وQueues وReplication، وأسئلة شائعة.'],
  ['YouGlish', 'https://youglish.com/', 'English', 'نطق الكلمات التقنية من فيديوهات حقيقية.'],
  ['HelloTalk وTandem', 'https://www.hellotalk.com/', 'English مع ناس', 'تبادل لغات ببلاش: محادثة كل جمعة مع حد بيتعلم عربي. أو tutor لو حابب.'],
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
