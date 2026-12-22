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

export const PHC = (k) => plan.phases[k][1]
export const PHN = (k) => plan.phases[k][0]
export const wk = (n) => W[n - 1]
export const PHL = plan.phaseList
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
