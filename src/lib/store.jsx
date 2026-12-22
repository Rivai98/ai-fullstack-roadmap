import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DAYS, W, cairoToday, getNow } from './plan'

// Same key + ids as the old index.html, so saved ticks carry over.
const KEY = 'omar-ai-plan-v2'
// v4 plan (22 Dec 2026): day ticks from the old plans point to other days, so they are cleared once.
// Freelance ticks (fl_*) are kept.
const load = () => {
  let s = {}
  try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch { s = {} }
  if (!s.__v4) { s = Object.fromEntries(Object.entries(s).filter(([k]) => !/^[de]\d+_/.test(k))); s.__v4 = true }
  return s
}

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

export function StoreProvider({ children }) {
  const [S, setS] = useState(load)
  const [today, setToday] = useState(cairoToday)

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { /* ignore */ } }, [S])

  // Roll over to the next day at midnight (Cairo) without a manual refresh
  useEffect(() => {
    const check = () => setToday(cairoToday())
    const t = setInterval(check, 60000)
    document.addEventListener('visibilitychange', check)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', check) }
  }, [])

  const set = useCallback((id, on) => setS((s) => { const n = { ...s }; if (on) n[id] = true; else delete n[id]; return n }), [])
  const reset = useCallback(() => setS({ __v4: true }), [])

  const now = useMemo(() => getNow(S), [S, today])
  const value = useMemo(() => {
    const dayDone = (i) => DAYS[i - 1].tasks.filter((_, k) => S[`d${i}_${k}`]).length
    const evDone = (n) => W[n - 1].done.filter((_, j) => S[`e${n}_${j}`]).length
    const totalEv = W.reduce((a, w) => a + w.done.length, 0)
    const doneEv = W.reduce((a, w) => a + evDone(w.n), 0)
    return { S, set, reset, now, dayDone, evDone, totalEv, doneEv }
  }, [S, set, reset, now])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
