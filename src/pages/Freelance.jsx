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
      'خدمة: AI Agent للبيزنس بأدوات، زي حجز ميعاد أو متابعة طلب (تفاصيله في قسم AI Agent تحت).',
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
      'اعمل demo لـ AI Agent كامل على عيادة وهمية، وحطه أول حاجة في معرض أعمالك.',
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


// Services by date. from = first day you can sell it (a gate day or the day the skill is done in the plan).
const CATALOG = [
  { ic: '📱', c: 'var(--p2)', when: 'متاحة دلوقتي', items: [
    ['رفع تطبيق Flutter أو React Native على Google Play', '2026-12-05', 'إنك بترفع تطبيقات زون نت'],
    ['تصليح bug أو إضافة شاشة في تطبيق Flutter', '2026-12-05', 'Flutter من AMIT'],
    ['ربط Firebase: تسجيل دخول أو إشعارات', '2026-12-05', 'Firebase من AMIT'],
    ['صفحة هبوط responsive بـ HTML وCSS وJavaScript', '2026-12-15', 'ShipOps v0.2 منشور'],
  ] },
  { ic: '🟨', c: 'var(--gate)', when: 'بعد بوابة الرجوع · 24 ديسمبر', items: [
    ['تصليح bugs في JavaScript', '2026-12-24', 'بوابة الرجوع'],
    ['تحويل مشروع JavaScript صغير لـ TypeScript', '2027-01-01', 'أسبوع TypeScript بعمق'],
  ] },
  { ic: '🖥️', c: 'var(--p1)', when: 'بعد بوابة الباك إند · 28 يناير', items: [
    ['REST API بـ Node.js وExpress وPostgres', '2027-01-28', 'ShipOps API منشور'],
    ['تسجيل دخول وصلاحيات (JWT) لـ API موجود', '2027-01-28', 'ShipOps API'],
    ['Docker لمشروع Node', '2027-01-28', 'Dockerfile وCompose في ShipOps'],
  ] },
  { ic: '⚛️', c: 'var(--accent)', when: 'بعد بوابة جاهز للتقديم · 25 فبراير', items: [
    ['لوحة تحكم بـ React أو Next.js', '2027-02-25', 'ShipOps كامل'],
    ['تطبيق ويب كامل: تسجيل دخول + قاعدة بيانات + CRUD', '2027-02-25', 'ShipOps كامل'],
    ['نشر موقع على Vercel مع CI', '2027-02-25', 'ShipOps CI'],
  ] },
  { ic: '🤖', c: 'var(--p3)', when: 'بعد بوابة ShipOps AI · 1 أبريل', items: [
    ['شات AI جوه موقع بيرد على أسئلة ثابتة', '2027-04-01', 'شات ShipOps AI'],
    ['AI Agent للبيزنس بأدوات: حجز أو متابعة طلب، بتأكيد إنسان', '2027-04-01', 'ShipOps Agent'],
    ['استخراج بيانات من نصوص (structured output)', '2027-04-01', 'بحث ShipOps الذكي'],
    ['MCP server لأداة شركة', '2027-04-01', 'ShipOps MCP'],
  ] },
  { ic: '📚', c: 'var(--buf)', when: 'بعد بوابة Manhaj · 29 أبريل', items: [
    ['AI Agent بيجاوب من ملفات الشركة بالمصدر (RAG)', '2027-04-29', 'Manhaj منشور'],
    ['تقييم بوت موجود بالأرقام (evals)', '2027-04-29', 'eval report بتاع Manhaj'],
  ] },
]

const FLOW = [
  ['👤', 'زائر الموقع', 'بيكتب سؤال'],
  ['💬', 'شات في الموقع', 'widget صغير'],
  ['🛡️', 'الـAPI بتاعك', 'حماية وحدود وتكلفة'],
  ['🧠', 'الـLLM', 'بيفهم ويقرر'],
  ['🧰', 'الأدوات والمعرفة', 'حجز · طلبات · ملفات الشركة'],
  ['🙋', 'إنسان', 'لو مش متأكد أو فيه فلوس'],
]

const AGENT_TYPES = [
  ['🦷', 'عيادة أو مركز', 'يرد على الأسئلة ويحجز ميعاد بعد ما المريض يأكد.'],
  ['🛒', 'متجر', 'يتابع حالة الطلب ويرد على أسئلة المنتجات والشحن.'],
  ['🏢', 'شركة', 'يجاوب الموظفين أو العملاء من ملفات الشركة بالمصدر.'],
  ['📇', 'مبيعات', 'يجمع بيانات العميل المهتم ويبعتها لفريق المبيعات.'],
]

const AGENT_BUILD = [
  ['2027-03-06', 'الأسبوع 14', 'أول طلب AI وstreaming وstructured output.'],
  ['2027-03-13', 'الأسبوع 15', 'Agent بأدوات، وتأكيد الإنسان قبل أي حاجة بتغيّر داتا.'],
  ['2027-03-20', 'الأسبوع 16', 'MCP وأمان الأدوات.'],
  ['2027-03-27', 'الأسبوع 17', 'Production: tracing وتكلفة وE2E، وبعدها بوابة ShipOps AI.'],
  ['2027-04-17', 'الأسبوع 20', 'RAG: الـagent يجاوب من ملفات الشركة، وبعدها بوابة Manhaj.'],
  ['2027-05-01', 'الأسبوع 22 (احتياطي)', 'اعمل demo لعيادة وهمية: أسئلة + حجز + RAG، وصوّره فيديو دقيقة.'],
]

const AGENT_SELL = [
  'اعرض الـdemo بفيديو دقيقة على بيزنس وهمي، مش على أي حاجة من زون نت.',
  'قسّم السعر: بناء مرة واحدة، وصيانة شهرية لو العميل عايز.',
  'تكلفة الـAI API الشهرية على العميل، واكتبها له قبل ما تبدأ.',
  'الـagent ما يدفعش ولا يمسح ولا يبعت حاجة باسم العميل من غير تأكيد إنسان.',
  'لازم زرار "كلّم إنسان"، وحد أقصى للرسايل عشان التكلفة.',
  'بيانات عملاء العميل ما تتحطش في أي مكان غير المتفق عليه.',
]

function fmt(iso) {
  const M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${M[m - 1]}`
}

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


      <section id="fl-catalog" data-nav="الخدمات" className="card" style={{ display: 'grid', gap: 14 }}>
        <h2>الخدمات: تقدّم إيه، وإمتى</h2>
        <p className="muted" style={{ fontSize: 14 }}>كل خدمة ليها تاريخ تفتح فيه. الأخضر متاح النهارده، والباقي مكتوب جنبه فاضل كام يوم. التاريخ ده لو ماشي في الخطة في ميعادها، ولو اتأخرت في بوابة، الخدمات بتاعتها بتتأخر معاها.</p>
        <div className="fl-cat">
          {CATALOG.map((g, j) => (
            <div key={j} className="fl-grp" style={{ '--c': g.c }}>
              <div className="fl-grp-h"><span className="fl-gic">{g.ic}</span><b>{g.when}</b></div>
              <ul>
                {g.items.map(([name, from, proof]) => {
                  const left = now.daysUntil(from), open = left === 0
                  return (
                    <li key={name} className={open ? 'open' : ''}>
                      <span className="fl-sv"><Bdi>{name}</Bdi></span>
                      <span className="fl-pf">تثبت بـ: <Bdi>{proof}</Bdi></span>
                      <span className={'fl-chip' + (open ? ' on' : '')}>{open ? 'متاحة دلوقتي' : `بعد ${left} يوم · ${fmt(from)}`}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="fl-agent" data-nav="AI Agent" className="card" style={{ display: 'grid', gap: 16 }}>
        <h2>AI Agent للبيزنس جوه المواقع</h2>
        <p className="muted" style={{ fontSize: 14 }}>ده أغلى خدمة في الخطة. بتبدأ تبيعها بعد بوابة ShipOps AI (1 أبريل)، وتبقى أقوى بعد بوابة Manhaj (29 أبريل) لما الـagent يجاوب من ملفات الشركة.</p>
        <div className="fl-flow" aria-label="إزاي الـagent بيشتغل">
          {FLOW.map(([ic, t, d], i) => (
            <div key={t} className="fl-node" style={{ '--i': i }}>
              <span className="fl-nic">{ic}</span><b>{t}</b><small><Bdi>{d}</Bdi></small>
            </div>
          ))}
        </div>
        <div className="fl-agrid">
          {AGENT_TYPES.map(([ic, t, d]) => <div key={t} className="fl-at"><span>{ic}</span><b>{t}</b><small>{d}</small></div>)}
        </div>
        <div className="grid2 plain">
          <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
            <h3>إزاي تتعلم تبنيه (من الخطة نفسها)</h3>
            <ol className="fl-build">
              {AGENT_BUILD.map(([from, w, d]) => {
                const left = now.daysUntil(from)
                return <li key={w} className={left === 0 ? 'past' : ''}><b>{w}</b> <span className="muted">· {fmt(from)}</span><br /><Bdi>{d}</Bdi></li>
              })}
            </ol>
          </div>
          <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
            <h3>إزاي تبيعه</h3>
            <ul className="fl-sell">{AGENT_SELL.map((x) => <li key={x}><Bdi>{x}</Bdi></li>)}</ul>
          </div>
        </div>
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
