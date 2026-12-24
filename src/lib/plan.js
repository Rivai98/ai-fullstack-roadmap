import plan from '../data/plan.json'
import notion from '../data/notion.json'

export const P = plan
export const DAYS = plan.days
export const W = plan.weeks
export const TOTAL = DAYS.length
export const NW = W.length
export const NOTION_HUB = 'https://app.notion.com/p/3ed37002859180be8dcbf511a1d15265'
export const JOBS_URL = 'https://tinyurl.com/omar-jobs-cairo'
export const notionUrl = (i) => notion[String(i)]

// Short phase names for the UI (one language per label, so nothing gets mixed up on screen)
export const PH_NAME = { js: 'JavaScript', ts: 'TypeScript', react: 'React', fe: 'ShipOps', be: 'الباك إند', job: 'جاهز للتقديم', ai: 'AI', rag: 'Manhaj', int: 'الانترفيو' }
// What each phase is for (Arabic) and what it takes from the course (English, shown on its own line)
export const PH_DESC = { js: 'ترجّع إيدك على الأساسيات لحد ما تبني صفحة كاملة لوحدك.', ts: 'تكتب نفس الكود بأنواع واضحة ومن غير أخطاء.', react: 'تبني واجهات كاملة لحد تسجيل الدخول.', fe: 'أول نسخة من المشروع على سيرفر وهمي.', be: 'سيرفر حقيقي للمشروع مكان الوهمي.', job: 'المشروع جاهز يتعرض، والتقديم يبقى كل يوم.', ai: 'مساعد ذكي جوه المشروع.', rag: 'المشروع التاني: مساعد بيجاوب من الكتب.', int: 'تدريب على الانترفيو وتصميم الأنظمة.' }
export const PH_FROM = { js: 'Essential JavaScript · Responsive Design · Accessible Development · APIs & Async JS', ts: 'TypeScript Fundamentals', react: 'UI Design · React Fundamentals · Testing · TypeScript in React · Advanced React', fe: 'Docs only: Vite · React Router · React Hook Form · Zod', be: 'Node.js · Databases · Express.js · TypeScript & Express', job: 'Next.js · Launching Your Career', ai: 'AI Engineering · Context Engineering · Agents · MCP · Deployment', rag: 'RAG and Vector Databases · Vercel AI SDK · Python and FastAPI docs', int: 'Interview Challenges · System Design Primer' }
export const PHC = (k) => plan.phases[k][1]
export const PHN = (k) => PH_NAME[k]
export const wk = (n) => W[n - 1]
export const PHL = plan.phaseList.map((p) => ({ ...p, name: PH_NAME[p.k] }))
// Phases a week touches, in order (short label under each week)
export const weekPhases = (n) => [...new Set(DAYS.filter((d) => d.w === n && d.kind === 'work').map((d) => d.ph))]
export const weekLabel = (n) => weekPhases(n).map((k) => PH_NAME[k]).join(' + ')
export const phaseOf = (k) => PHL.find((p) => p.k === k)
// Checkpoint days (one per phase), in order
export const gates = PHL.map((p) => ({ ...p, gate: 'بوابة ' + p.name, gdate: p.est, day: DAYS[p.gateDay - 1] }))

const DAY = 864e5
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
export const fmtD = (s) => { const d = new Date(s + 'T00:00:00Z'); return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] }
const utc = (s) => Date.parse(s + 'T00:00:00Z')

// Today in Cairo, as YYYY-MM-DD
export function cairoToday() {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  } catch {
    const d = new Date()
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
  }
}

// Everything that depends on progress. The plan moves when you finish a goal, not when the date changes:
// "now" is the first day whose goal (task 0) is not ticked yet. Dates are estimates only.
export function getNow(S = {}) {
  const todayStr = cairoToday()
  let ptr = DAYS.findIndex((d) => !S[`d${d.i}_0`]) + 1
  const finished = ptr === 0
  if (finished) ptr = TOTAL
  const D = DAYS[ptr - 1]
  const cur = finished ? NW + 1 : D.w
  const phase = phaseOf(D.ph)
  const nextGate = gates.find((g) => g.gateDay >= ptr) || gates[gates.length - 1]
  const goalsLeft = (toDay) => DAYS.filter((d) => d.i >= ptr && d.i <= toDay && d.kind === 'work').length
  const late = Math.max(0, Math.round((utc(todayStr) - utc(D.date)) / DAY))
  return { todayStr, rawIdx: ptr, dayIdx: ptr, cur, finished, phase, nextGate, goalsLeft, late,
    curWeek: Math.min(Math.max(cur, 1), NW), firstDay: ptr }
}

// Colors for task kinds (same as the old site)
export const KC = { english: 'var(--int)', learn: 'var(--buf)', goal: 'var(--accent)', habit: 'var(--int)', build: 'var(--p1)', dsa: 'var(--p2)', apply: 'var(--gate)', log: 'var(--accent)', review: 'var(--p2)', test: 'var(--int)', catch: 'var(--prep)' }

// Dr. Mostafa Saad's C++ and DSA courses: a daily block of hours, progress ticked by topic item (ms_<topic>_<item>).
export const SAAD = plan.saad
export const saadKey = (ti, ii) => `ms_${ti}_${ii}`
export const hoursAr = (m) => {
  const h = Math.floor(m / 60), r = m % 60
  const hh = h === 0 ? '' : h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h + ' ساعات'
  const rr = r === 0 ? '' : r === 30 && h ? 'ونص' : (h ? 'و' : '') + r + ' دقيقة'
  return [hh, rr].filter(Boolean).join(' ')
}
export const SAAD_ITEMS = SAAD.topics.reduce((a, t) => a + t.items.length, 0)
// "Now" in the courses = the first item that is not ticked yet.
export function saadNow(S = {}) {
  let done = 0, cur = null
  SAAD.topics.forEach((t, ti) => t.items.forEach((it, ii) => {
    if (S[saadKey(ti, ii)]) done++
    else if (!cur) cur = { ti, ii, topic: t, item: it }
  }))
  return { ...(cur || {}), done, total: SAAD_ITEMS, finished: !cur }
}
export const saadTopicDone = (S, ti) => SAAD.topics[ti].items.filter((_, ii) => S[saadKey(ti, ii)]).length
