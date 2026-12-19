// Motion effects ported from the old index.html (same behaviour, React-friendly).
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const noHover = () => matchMedia('(hover: none)').matches
const COLORS = ['var(--p1)', 'var(--p2)', 'var(--p3)', 'var(--gate)', 'var(--accent)']

// Connected-dots canvas behind the hero. Returns a cleanup function.
export function heroFx(cv) {
  if (!cv || !cv.getContext) return () => {}
  const ctx = cv.getContext('2d')
  let Wd, H, pts = [], raf = 0, visible = true, last = 0
  const col = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#0B7A61'
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5)
    Wd = r.width; H = r.height; cv.width = Wd * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0)
    const n = Math.round(Math.min(46, (Wd * H) / 14000))
    pts = Array.from({ length: n }, () => ({ x: Math.random() * Wd, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: 1 + Math.random() * 1.8 }))
  }
  function draw(t) {
    raf = requestAnimationFrame(draw)
    if (!visible || t - last < 33) return
    last = t
    const c = col()
    ctx.clearRect(0, 0, Wd, H)
    for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > Wd) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1 }
    ctx.strokeStyle = c
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy
      if (d < 12000) { ctx.globalAlpha = (1 - d / 12000) * 0.35; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke() }
    }
    ctx.globalAlpha = 0.9; ctx.fillStyle = c
    for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill() }
    ctx.globalAlpha = 1
  }
  size()
  addEventListener('resize', size)
  if (reduced()) { draw(1e9); cancelAnimationFrame(raf); return () => removeEventListener('resize', size) }
  const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting })
  io.observe(cv)
  const vis = () => { visible = !document.hidden }
  document.addEventListener('visibilitychange', vis)
  raf = requestAnimationFrame(draw)
  return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', size); document.removeEventListener('visibilitychange', vis) }
}

// Numbers in .stat count up from 0
export function countUp(root) {
  if (reduced() || !root) return
  root.querySelectorAll('.stat b').forEach((b) => {
    const raw = b.textContent, num = Number(raw.replace(/[^0-9]/g, ''))
    if (!num) return
    const t0 = performance.now()
    const step = (t) => { const k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3); b.textContent = String(Math.round(num * e)); if (k < 1) requestAnimationFrame(step) }
    requestAnimationFrame(step)
  })
}

const GLOW = '.card,.pc,.step,.v,.rule,.dsa > div,.method > div'
const KIDS = '.pc,.step,.v,.rule,.dsa > div,.method > div,.sched > li,table.comp tbody tr,.tasks > li,.checks > li,.chips .chip,.fl-tpl,.fl-st,.fl-grp,.fl-at'

// Per-page: spotlight class, section reveal, staggered children. Returns cleanup.
export function pageMotion(root) {
  if (!root) return () => {}
  root.querySelectorAll(GLOW).forEach((e) => e.classList.add('glow'))
  if (reduced() || !('IntersectionObserver' in window)) return () => {}
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } }), { rootMargin: '0px 0px -6% 0px' })
  root.querySelectorAll('section[data-nav]').forEach((sec) => {
    const r = sec.getBoundingClientRect()
    if (r.top < innerHeight) return
    sec.classList.add('reveal'); io.observe(sec)
    const groups = new Map()
    sec.querySelectorAll(KIDS).forEach((k) => {
      const p = k.parentElement, n = groups.get(p) || 0
      groups.set(p, n + 1)
      if (n > 24) return
      k.classList.add('stg'); k.style.setProperty('--d', n * 55 + 'ms'); io.observe(k)
    })
  })
  return () => io.disconnect()
}

export function burst(el) {
  if (reduced() || !el) return
  const r = el.getBoundingClientRect()
  for (let i = 0; i < 14; i++) {
    const d = document.createElement('span'), ang = Math.random() * 6.283, dist = 30 + Math.random() * 50
    d.className = 'burst'; d.style.left = r.left + r.width / 2 + 'px'; d.style.top = r.top + r.height / 2 + 'px'; d.style.background = COLORS[i % 5]
    d.style.setProperty('--dx', Math.cos(ang) * dist + 'px'); d.style.setProperty('--dy', Math.sin(ang) * dist + 'px')
    document.body.appendChild(d); setTimeout(() => d.remove(), 800)
  }
}

export function celebrate() {
  if (reduced()) return
  const w = document.createElement('div')
  w.className = 'celebrate'; w.innerHTML = '<b>🎉 خلصت مهام اليوم!</b>'
  document.body.appendChild(w)
  for (let i = 0; i < 40; i++) setTimeout(() => {
    const d = document.createElement('span'), ang = Math.random() * 6.283, dist = 80 + Math.random() * 220
    d.className = 'burst'; d.style.left = innerWidth / 2 + 'px'; d.style.top = innerHeight / 2 + 'px'; d.style.background = COLORS[i % 5]
    d.style.setProperty('--dx', Math.cos(ang) * dist + 'px'); d.style.setProperty('--dy', Math.sin(ang) * dist + 'px')
    document.body.appendChild(d); setTimeout(() => d.remove(), 900)
  }, i * 12)
  setTimeout(() => w.remove(), 1900)
}

// App-wide: spotlight follows the pointer, project cards tilt, checkboxes burst. Returns cleanup.
export function globalFx() {
  const offs = []
  const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)) }
  if (!noHover()) on(document, 'pointermove', (e) => {
    const c = e.target.closest && e.target.closest('.glow'); if (!c) return
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px')
  }, { passive: true })
  if (!reduced() && !noHover()) on(document, 'pointermove', (e) => {
    const c = e.target.closest && e.target.closest('.pc')
    document.querySelectorAll('.pc').forEach((p) => { if (p !== c) p.style.transform = '' })
    if (!c) return
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-3px)`
  })
  on(document, 'change', (e) => { const t = e.target; if (t.matches && t.matches('input[type=checkbox]') && t.checked) burst(t) }, true)
  return () => offs.forEach((f) => f())
}
