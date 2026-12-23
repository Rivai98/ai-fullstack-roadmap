import { SecTitle } from '../components/Layout.jsx'
import Bdi from '../components/Bdi.jsx'

// Every card is one link to one site. [name, url, Arabic note]
const GROUPS = [
  ['الأساسي', 'دول اللي ماشي عليهم كل يوم.', [
    ['Scrimba Fullstack Path', 'https://scrimba.com/fullstack-path-c0fullstack', 'الكورس الأساسي. كل يوم ليه دروس محددة منه.'],
    ['Scrimba AI Engineer Path', 'https://scrimba.com/ai-engineer-path-c02v', 'بعد الكورس الأساسي، في مرحلة الذكاء الاصطناعي.'],
    ['C++ (Dr. Mostafa Saad)', 'https://cskilled.mykajabi.com/products/c', 'وقت حل المسائل كل يوم، من درس 10.'],
    ['DSA (Dr. Mostafa Saad)', 'https://cskilled.mykajabi.com/products/c-5', 'بعد ما تخلص كورس C++.'],
  ]],
  ['اختياري: لو حاجة مش واضحة', 'كورساتك التانية. مش في الأيام، بترجع لها بس لو درس ما اتفهمش.', [
    ['Angela Yu: Web Bootcamp', 'https://www.udemy.com/course/the-complete-web-development-bootcamp/learn/', 'شرح أبسط للأساسيات.'],
    ['Maximilian: Node.js', 'https://www.udemy.com/course/nodejs-the-complete-guide/learn/', 'شرح تاني للباك إند.'],
    ['Yahya El-Araby: React 19', 'https://www.udemy.com/course/reactjs-19-the-complete-guide-for-beginners/learn/', 'شرح بالعربي.'],
    ['Next.js (Udemy)', 'https://www.udemy.com/course/nextjs-build-dynamic-fast-scalable-web-applications/learn/', 'شرح تاني.'],
    ['Catalyst: Backend Mastery', 'https://learning.catalystai.llc/learn/courses/backend-mastery/lessons/100', 'تعمّق في الباك إند.'],
    ['Catalyst: Frontend Mastery', 'https://learning.catalystai.llc/learn/courses/frontend-mastery/lessons/100', 'تعمّق في الواجهات.'],
    ['Mazen: AI Engineering', 'https://arabic.tech/learn/course/46/lesson/17038', 'شرح بالعربي.'],
  ]],
  ['المراجع الرسمية', 'بتفتحها من اللينك اللي جوه مهمة اليوم، على قد اللي محتاجه.', [
    ['MDN Web Docs', 'https://developer.mozilla.org/', 'المرجع الأساسي للويب.'],
    ['javascript.info', 'https://javascript.info/', 'شرح مكتوب ومرتب.'],
    ['TypeScript Handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html', 'المرجع الرسمي.'],
    ['react.dev', 'https://react.dev/learn', 'المرجع الرسمي.'],
    ['React Router', 'https://reactrouter.com/', 'التنقل بين الصفحات.'],
    ['React Hook Form', 'https://react-hook-form.com/get-started', 'الفورمات.'],
    ['Zod', 'https://zod.dev/', 'التحقق من الداتا.'],
    ['Node.js Learn', 'https://nodejs.org/en/learn', 'المرجع الرسمي.'],
    ['Express', 'https://expressjs.com/', 'المرجع الرسمي.'],
    ['PostgreSQL Tutorial', 'https://www.postgresql.org/docs/current/tutorial.html', 'المرجع الرسمي.'],
    ['Drizzle ORM', 'https://orm.drizzle.team/docs/get-started', 'التعامل مع قاعدة البيانات.'],
    ['Vitest', 'https://vitest.dev/guide/', 'الاختبارات.'],
    ['Next.js Learn', 'https://nextjs.org/learn', 'المرجع الرسمي.'],
    ['AI SDK', 'https://ai-sdk.dev/docs', 'المرجع الرسمي.'],
    ['Model Context Protocol', 'https://modelcontextprotocol.io/', 'المرجع الرسمي.'],
    ['Python Tutorial', 'https://docs.python.org/3/tutorial/', 'للمشروع التاني بس.'],
    ['FastAPI', 'https://fastapi.tiangolo.com/tutorial/', 'للمشروع التاني بس.'],
    ['System Design Primer', 'https://github.com/donnemartin/system-design-primer', 'آخر مرحلة.'],
  ]],
  ['الإنجليزي', 'نص ساعة كلام كل يوم.', [
    ['YouGlish', 'https://youglish.com/', 'نطق الكلمات من فيديوهات حقيقية.'],
    ['HelloTalk', 'https://www.hellotalk.com/', 'محادثة مع ناس.'],
    ['Tandem', 'https://www.tandem.net/', 'محادثة مع ناس.'],
  ]],
  ['تمرين زيادة', 'مسألة على نفس موضوع اليوم لو فاضل وقت.', [
    ['LeetCode', 'https://leetcode.com/', 'مسائل.'],
    ['Codeforces', 'https://codeforces.com/', 'مسائل.'],
    ['NeetCode Roadmap', 'https://neetcode.io/roadmap', 'ترتيب المواضيع.'],
  ]],
]

export default function Sources() {
  return (
    <section id="library" data-nav="المصادر" className="card" style={{ display: 'grid', gap: 18 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={5}>المصادر</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>كل كارت لينك لموقع واحد. مصدر أساسي واحد لكل حاجة، والباقي اختياري.</p>
      </div>
      {GROUPS.map(([title, note, items]) => (
        <div key={title} style={{ display: 'grid', gap: 8 }}>
          <div><h3>{title}</h3><span className="muted" style={{ fontSize: 13.5 }}>{note}</span></div>
          <div className="srcgrid">
            {items.map(([n, u, d]) => (
              <a key={u} className="src" href={u} target="_blank" rel="noopener">
                <b className="en">{n} ↗</b>
                <span><Bdi>{d}</Bdi></span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
