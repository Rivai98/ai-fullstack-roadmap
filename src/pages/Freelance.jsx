import { useEffect, useRef, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import Bdi from '../components/Bdi.jsx'
import { SecTitle } from '../components/Layout.jsx'

const KHAMSAT = 'https://khamsat.com/how'
const MOSTAQL = 'https://mostaql.com/p/faq'

// Each stage opens when a gate is passed, not on a date. a..z = plan weeks it usually covers.
const STAGES = [
  {
    ic: '🧰', c: 'var(--prep)', a: 1, z: 2, when: 'من النهارده · الأسبوع 1–2', gate: 'مفيش شرط',
    title: 'جهّز الحسابين',
    show: 'تطبيقات زون نت المنشورة على Google Play (لينك + وصف عام بس)',
    steps: [
      'اعمل حساب على خمسات وحساب على مستقل باسمك الحقيقي وصورتك.',
      'اكتب النبذة من القالب اللي تحت، وضيف لينك GitHub وLinkedIn.',
      'معرض الأعمال: لينك كل تطبيق منشور اشتغلت عليه، وسطرين عن دورك فيه. من غير أي كود أو داتا أو screens من جوه الشركة.',
      'ضيف 3 خدمات على خمسات من المرحلة 1.',
    ],
  },
  {
    ic: '📱', c: 'var(--p2)', a: 1, z: 8, when: 'الأسبوع 1–8', gate: 'مهارات عندك دلوقتي',
    title: 'خدمات موبايل صغيرة على خمسات',
    show: 'تطبيقات Google Play + خبرة Flutter وFirebase من AMIT',
    steps: [
      'رفع تطبيق Flutter أو React Native على Google Play: signing وAAB وصفحة المتجر.',
      'تصليح bug أو إضافة شاشة صغيرة في تطبيق Flutter.',
      'ربط Firebase في تطبيق: تسجيل دخول أو push notifications.',
      'طلب واحد شغال في نفس الوقت بس، ومدته أسبوع بالكتير.',
    ],
  },
  {
    ic: '🖥️', c: 'var(--p1)', a: 9, z: 12, when: 'بعد بوابة الباك إند · 28 يناير', gate: '🚪 الباك إند',
    title: 'باك إند صغير + أول عروض على مستقل',
    show: 'ShipOps API منشور: لينك + README',
    steps: [
      'ضيف خدمة على خمسات: REST API صغير بـ Node.js وExpress وPostgres.',
      'ضيف خدمة: تصليح bugs في JavaScript أو TypeScript.',
      'ابدأ تقدّم عروض على مشاريع صغيرة في مستقل، من القالب اللي تحت.',
      'قدّم بس على المشاريع اللي فاهم كل سطر في وصفها.',
    ],
  },
  {
    ic: '🚀', c: 'var(--accent)', a: 13, z: 17, when: 'بعد بوابة جاهز للتقديم · 25 فبراير', gate: '🚪 جاهز للتقديم',
    title: 'اعرض نفسك Full-Stack',
    show: 'ShipOps كامل: لينك شغال + فيديو دقيقتين + README',
    steps: [
      'غيّر عنوان البروفايل لـ Full-Stack Developer (React · Node.js).',
      'خدمات جديدة: لوحة تحكم بـ React أو Next.js، وتطبيق ويب فيه تسجيل دخول وقاعدة بيانات.',
      'الأسبوع 13 احتياطي: ممكن تدي الفريلانس فيه لحد 10 ساعات.',
      'كل مشروع تخلّصه: اطلب تقييم وضيفه لمعرض الأعمال.',
    ],
  },
  {
    ic: '🤖', c: 'var(--p3)', a: 18, z: 21, when: 'بعد بوابة ShipOps AI · 1 أبريل', gate: '🚪 ShipOps AI',
    title: 'خدمات AI',
    show: 'ShipOps AI: الـagent والـevals في الفيديو',
    steps: [
      'خدمة: إضافة شات AI جوه موقع أو تطبيق موجود.',
      'خدمة: تلخيص أو استخراج بيانات من نصوص بـ structured output.',
      'وضّح للعميل التكلفة الشهرية للـAI API قبل ما تبدأ.',
    ],
  },
  {
    ic: '📚', c: 'var(--buf)', a: 22, z: 26, when: 'بعد بوابة Manhaj · 29 أبريل', gate: '🚪 Manhaj',
    title: 'مساعد RAG بالعربي',
    show: 'Manhaj: لينك + eval report بالأرقام',
    steps: [
      'خدمة: مساعد بيجاوب من ملفات الشركة (PDF) بالمصدر، بالعربي والإنجليزي.',
      'الأسبوع 22 احتياطي: ممكن تدي الفريلانس فيه لحد 10 ساعات.',
      'بعد 4 يونيو: لو لسه ما اشتغلتش، زوّد وقت الفريلانس.',
    ],
  },
]

const LEVEL = [
  'تبني لوحدك تطبيق فيه تسجيل دخول وقاعدة بيانات.',
  'فيه إضافة وعرض وتعديل ومسح (CRUD) كامل.',
  'عامل له API بنفسك.',
  'منشور أونلاين بلينك شغال.',
  'تقدر تشرح كل قرار فيه من غير ما تبص.',
]

const RULES = [
  ['⏱️', 'الوقت', '4 ساعات في الأسبوع بالكتير، من ساعة الجمعة "كمّل اللي فاضل" ويوم واحد بالليل. الخطة والبوابات الأول.'],
  ['1️⃣', 'طلب واحد', 'ما تمسكش أكتر من طلب في نفس الوقت.'],
  ['🎯', 'على قد مستواك', 'ما تقبلش شغل مهاراته لسه ما وصلتلهاش في الخطة.'],
  ['📅', 'مدة التسليم', 'اكتب ضعف الوقت اللي إنت متوقعه.'],
  ['🔒', 'جوه الموقع', 'الكلام والدفع جوه خمسات أو مستقل بس، عشان حقك يبقى محفوظ.'],
  ['🚫', 'زون نت', 'ممنوع أي كود أو داتا أو screens من شغل زون نت.'],
  ['🚪', 'أسبوع البوابة', 'ما تبدأش طلب جديد في أسبوع فيه بوابة.'],
]

const BIO = `مطوّر Mobile وFull-Stack، بشتغل على تطبيقات تعليمية منشورة على Google Play. بعمل تطبيقات Flutter وReact Native، وبربطها بـ Firebase وREST APIs، وبرفعها على Google Play. قبل البرمجة درّست برمجة لسنين، فبشرح الشغل بوضوح وبسلّم في الميعاد.`

const PROPOSAL = `أهلاً [اسم العميل]،
قريت المشروع، والمطلوب [المشكلة في سطر واحد بكلامك].

هعمله كده:
1. [الخطوة الأولى]
2. [الخطوة التانية]
3. [التسليم: إيه اللي هتستلمه بالظبط]

عملت حاجة قريبة: [لينك شغل مشابه].
المدة: [عدد] أيام.
عندي سؤال قبل ما أبدأ: [سؤال واحد عن حاجة مش واضحة].`

const SERVICES = [
  'هرفع تطبيقك Flutter على Google Play',
  'هصلّح مشكلة في تطبيق Flutter',
  'هربط تطبيقك بـ Firebase: تسجيل دخول أو إشعارات',
]

function useScrollLine(ref) {
  const [k, setK] = useState(0)
  useEffect(() => {
    let raf = 0
    const upd = () => {
      raf = 0
      const el = ref.current; if (!el) return
      const r = el.getBoundingClientRect(), mid = innerHeight * 0.6
      setK(Math.max(0, Math.min(1, (mid - r.top) / r.height)))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); upd()
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [ref])
  return k
}

function Copy({ text, label = 'انسخ' }) {
  const [t, setT] = useState(label)
  return <button className="btn" type="button" onClick={async () => {
    try { await navigator.clipboard.writeText(text); setT('اتنسخ ✓') } catch { setT('انسخه بإيدك') }
    setTimeout(() => setT(label), 1800)
  }}>{t}</button>
}

export default function Freelance() {
  const { now, S, set } = useStore()
  const line = useRef(null)
  const k = useScrollLine(line)
  const cur = now.cur || 1
  const lvl = LEVEL.filter((_, i) => S[`fl_${i}`]).length
  const ready = lvl === LEVEL.length

  return (
    <>
      <section id="fl-hero" data-nav="الفريلانس" className="card fl-hero">
        <div className="fl-orbit" aria-hidden="true">
          {['📱', '🔥', '⚛️', '🟢', '🤖', '📚'].map((e, i) => <span key={i} style={{ '--i': i }}>{e}</span>)}
        </div>
        <div className="fl-hero-tx">
          <SecTitle n={9}>الفريلانس: خمسات ومستقل</SecTitle>
          <p className="fl-lead">ابدأ <b>من النهارده</b> بخدمات موبايل صغيرة بمهارات عندك فعلاً. وكل ما تعدّي بوابة في الخطة، بتفتح خدمات أكبر. أما عرض نفسك <b>Full-Stack</b> فمش بتاريخ: بيبدأ لما تعدّي بوابة "جاهز للتقديم".</p>
          <div className="fl-plat">
            <a className="fl-pc" href={KHAMSAT} target="_blank" rel="noopener">
              <b>خمسات ↗</b>
              <span>خدمات جاهزة بتعرضها والعميل يشتريها. الخدمة تبدأ من 5$، والموقع بيخصم 1$ من كل 5$.</span>
              <small>ابدأ هنا: أسهل لأول تقييمات.</small>
            </a>
            <a className="fl-pc" href={MOSTAQL} target="_blank" rel="noopener">
              <b>مستقل ↗</b>
              <span>العميل بينشر مشروع، وإنت بتقدّم عرض. العمولة بتتخصم منك بعد التسليم.</span>
              <small>من بعد بوابة الباك إند.</small>
            </a>
          </div>
        </div>
      </section>

      <section id="fl-stages" data-nav="المراحل" className="card" style={{ display: 'grid', gap: 14 }}>
        <h2>المراحل: تعمل إيه، وتعرض إيه</h2>
        <p className="muted" style={{ fontSize: 14 }}>كل مرحلة بتفتح لما تعدّي البوابة بتاعتها. لو اتأخرت في البوابة، الفريلانس بيستنى معاك.</p>
        <ol className="fl-line" ref={line} style={{ '--k': k }}>
          <i className="fl-rail" aria-hidden="true"><i /></i>
          {STAGES.map((s, j) => {
            const state = cur > s.z ? 'done' : cur >= s.a ? 'live' : 'next'
            return (
              <li key={j} className={'fl-st ' + state} style={{ '--c': s.c, '--i': j }}>
                <span className="fl-dot" aria-hidden="true">{s.ic}</span>
                <div className="fl-card">
                  <div className="fl-top">
                    <span className="fl-when">{s.when}</span>
                    {state === 'live' && <span className="pill fl-now"><i />إنت هنا</span>}
                    <span className="fl-gate">{s.gate}</span>
                  </div>
                  <b className="fl-tt">{s.title}</b>
                  <ol className="fl-steps">{s.steps.map((x, n) => <li key={n}><Bdi>{x}</Bdi></li>)}</ol>
                  <div className="fl-show"><span>تعرض إيه:</span> <Bdi>{s.show}</Bdi></div>
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      <section id="fl-level" data-nav="المستوى" className="grid2 plain">
        <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <h2>إمتى تعرض نفسك Full-Stack؟</h2>
          <p className="muted" style={{ fontSize: 14 }}>علّم على اللي تقدر تعمله لوحدك من غير AI. لما الخمسة يكملوا، ابدأ المرحلة 4.</p>
          <div className={'fl-meter' + (ready ? ' full' : '')} style={{ '--v': lvl / LEVEL.length }}><i /><span>{lvl} من {LEVEL.length}</span></div>
          <ul className="checks">
            {LEVEL.map((x, i) => (
              <li key={i}><label className={S[`fl_${i}`] ? 'got' : ''}><input type="checkbox" checked={!!S[`fl_${i}`]} onChange={(e) => set(`fl_${i}`, e.target.checked)} /> <span><Bdi>{x}</Bdi></span></label></li>
            ))}
          </ul>
          {ready && <div className="fl-ready">🚀 جاهز: غيّر عنوانك لـ Full-Stack وضيف خدمات الويب.</div>}
        </div>
        <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <h2>القواعد</h2>
          <div className="rules">{RULES.map(([ic, w, d]) => <div key={w} className="rule"><span className="when">{ic} {w}</span><span><Bdi>{d}</Bdi></span></div>)}</div>
        </div>
      </section>

      <section id="fl-tpl" data-nav="القوالب" className="card" style={{ display: 'grid', gap: 14 }}>
        <h2>قوالب جاهزة</h2>
        <div className="fl-tpls">
          <div className="fl-tpl">
            <div className="fl-tpl-h"><b>النبذة (خمسات ومستقل)</b><Copy text={BIO} /></div>
            <p><Bdi>{BIO}</Bdi></p>
            <small className="muted">من المرحلة 4 ضيف: وبعمل تطبيقات ويب كاملة بـ React وNode.js.</small>
          </div>
          <div className="fl-tpl">
            <div className="fl-tpl-h"><b>أول 3 خدمات على خمسات</b><Copy text={SERVICES.join('\n')} /></div>
            <ol className="fl-steps">{SERVICES.map((x) => <li key={x}><Bdi>{x}</Bdi></li>)}</ol>
            <small className="muted">في كل خدمة: اكتب بالظبط هتسلّم إيه، وإيه اللي مش داخل في السعر.</small>
          </div>
          <div className="fl-tpl wide">
            <div className="fl-tpl-h"><b>عرض على مشروع في مستقل</b><Copy text={PROPOSAL} /></div>
            <pre>{PROPOSAL}</pre>
            <small className="muted">اللي بين [ ] غيّره لكل مشروع. العرض القصير اللي بيوري إنك قريت المشروع أحسن من العرض الطويل.</small>
          </div>
        </div>
      </section>
    </>
  )
}
