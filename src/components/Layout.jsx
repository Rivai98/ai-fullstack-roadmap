import { useEffect, useLayoutEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { JOBS_URL } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { globalFx, pageMotion } from '../lib/fx'

export const NAV = [
  { to: '/', label: 'مهام اليوم', end: true, also: ['/day'] },
  { to: '/today', label: 'يومك' },
  { to: '/path', label: 'المسار' },
  { to: '/projects', label: 'المشاريع' },
  { to: '/sources', label: 'المصادر' },
  { to: '/apply', label: 'التقديم' },
  { to: '/dsa', label: 'DSA' },
  { to: '/rules', label: 'القواعد' },
  { to: '/freelance', label: 'الفريلانس' },
]

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const { reset } = useStore()
  const seg = pathname.split('/')[1] === 'day' ? '' : pathname.split('/')[1]
  const pills = useRef(null), ind = useRef(null), prog = useRef(null), wrap = useRef(null)

  useEffect(() => globalFx(), [])

  // Sliding pill under the active page
  useLayoutEffect(() => {
    const place = () => {
      const a = pills.current?.querySelector('a.on'); const i = ind.current
      if (!a || !i) return
      i.style.left = a.offsetLeft + 'px'; i.style.width = a.offsetWidth + 'px'
      const p = pills.current, pl = p.scrollLeft, pw = p.clientWidth
      if (a.offsetLeft < pl || a.offsetLeft + a.offsetWidth > pl + pw) p.scrollTo({ left: a.offsetLeft - pw / 2 + a.offsetWidth / 2, behavior: 'smooth' })
    }
    place(); addEventListener('resize', place)
    // The web font loads after the first paint and changes every pill's width, so place again then.
    document.fonts?.ready.then(place)
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(place) : null
    if (ro && pills.current) { ro.observe(pills.current); pills.current.querySelectorAll('a').forEach((x) => ro.observe(x)) }
    return () => { removeEventListener('resize', place); ro?.disconnect() }
  }, [pathname])

  // Scroll progress bar
  useEffect(() => {
    let ticking = false
    const upd = () => { ticking = false; const max = document.documentElement.scrollHeight - innerHeight; if (prog.current) prog.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})` }
    const on = () => { if (!ticking) { ticking = true; requestAnimationFrame(upd) } }
    addEventListener('scroll', on, { passive: true }); upd()
    return () => removeEventListener('scroll', on)
  }, [pathname])

  // New page: back to top + reveal animations
  useEffect(() => {
    scrollTo({ top: 0 })
    let clean = () => {}
    const t = setTimeout(() => { clean = pageMotion(wrap.current) }, 30)
    return () => { clearTimeout(t); clean() }
  }, [seg])

  const isOn = (l) => (l.end ? pathname === '/' || (l.also || []).some((p) => pathname.startsWith(p)) : pathname.startsWith(l.to))

  return (
    <>
      <div className="progress" aria-hidden="true"><i ref={prog} /></div>
      <nav className="topnav" aria-label="صفحات الموقع">
        <div className="nav-in">
          <span className="brand">خطة AI Full-Stack</span>
          <div className="pills" ref={pills}>
            <span className="ind" ref={ind} />
            {NAV.map((l) => <NavLink key={l.to} to={l.to} className={() => (isOn(l) ? 'on' : '')}>{l.label}</NavLink>)}
          </div>
          <a className="navcta" href={JOBS_URL} target="_blank" rel="noopener">📨 موقع الوظايف</a>
        </div>
      </nav>
      <div className="wrap" ref={wrap} key={seg}>
        {children}
        <footer>
          <span>العلامات اللي بتعلمها محفوظة على المتصفح ده بس.</span>
          <button className="reset" type="button" onClick={() => { if (confirm('تمسح كل العلامات؟')) reset() }}>امسح كل العلامات</button>
        </footer>
      </div>
    </>
  )
}

// Section heading with the numbered badge, like the old site
export function SecTitle({ n, children }) {
  return <h2 className="sec"><span className="secnum">{n}</span>{children}</h2>
}
