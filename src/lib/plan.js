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
export const gates = W.filter((w) => w.gate)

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

// Everything that depends on "today"
export function getNow() {
  const todayStr = cairoToday()
  const today = utc(todayStr)
  const rawIdx = Math.round((today - utc(P.start)) / DAY) + 1
  const dayIdx = Math.max(0, Math.min(TOTAL, rawIdx))
  const cur = rawIdx < 1 ? 0 : rawIdx > TOTAL ? NW + 1 : Math.ceil(rawIdx / 7)
  const daysUntil = (iso) => Math.max(0, Math.round((utc(iso) - today) / DAY))
  const nextGate = gates.find((g) => utc(g.gdate) >= today) || gates[gates.length - 1]
  return { todayStr, rawIdx, dayIdx, cur, daysUntil, nextGate, curWeek: Math.min(Math.max(cur, 1), NW), firstDay: Math.max(1, Math.min(TOTAL, dayIdx || 1)) }
}

// Colors for task kinds (same as the old site)
export const KC = { english: 'var(--int)', learn: 'var(--buf)', build: 'var(--p1)', dsa: 'var(--p2)', apply: 'var(--gate)', log: 'var(--accent)', review: 'var(--p2)', test: 'var(--int)', catch: 'var(--prep)' }
