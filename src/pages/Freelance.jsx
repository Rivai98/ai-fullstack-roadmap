import { useEffect, useRef, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import Bdi from '../components/Bdi.jsx'
import { SecTitle } from '../components/Layout.jsx'

const KHAMSAT = 'https://khamsat.com/how'
const MOSTAQL = 'https://mostaql.com/p/faq'

// What a full-stack level means: all five, alone, without AI.
const LEVEL = [
  'تبني لوحدك تطبيق فيه تسجيل دخول وقاعدة بيانات.',
  'فيه إضافة وعرض وتعديل ومسح (CRUD) كامل.',
  'عامل له API بنفسك.',
  'منشور أونلاين بلينك شغال.',
  'تقدر تشرح كل قرار فيه من غير ما تبص.',
]

// Stages open by what you finished, never by a date.
// need: how a stage opens. 'none' | 'level' (all LEVEL ticked) | a store key you tick yourself.
const STAGES = [
  {
    ic: '📱', c: 'var(--p2)', need: 'none', cond: 'مفيش شرط: من شغلك في زون نت، مش من الخطة',
    title: 'تطبيقات الموبايل والنشر على المتجر',
    why: 'دي حاجات إنت بتعملها فعلاً في الشغل: تطبيقات موبايل بـ Flutter وReact Native، ونشرها على المتجر. والعميل محتاج حد يمسك التطبيق لحد ما ينزل، مش كود وخلاص.',
    services: [
      'تطبيق موبايل بـ Flutter أو React Native: الشاشات، والربط بسيرفر جاهز، ونسخة أندرويد وآيفون.',
      'إضافة ميزة كاملة لتطبيق موبايل موجود بـ Flutter أو React Native.',
      'نشر تطبيق على Google Play من الأول للآخر: حساب المطوّر، الـsigning، صفحة المتجر، وأول نسخة.',
      'حل مشكلة رفض أو تحديث على Google Play أو App Store.',
    ],
    setup: [
      'حساب على خمسات باسمك الحقيقي وصورتك، والنبذة من القالب اللي تحت.',
      'معرض الأعمال: لينكات التطبيقات المنشورة اللي اشتغلت عليها، ووصف عام لدورك. من غير أي كود أو داتا أو screens من جوه الشركة.',
      'طلب واحد بس في نفس الوقت، ومن ساعة الجمعة. المذاكرة الأول.',
    ],
    show: 'لينكات التطبيقات على Google Play',
  },
  {
    ic: '🚀', c: 'var(--accent)', need: 'level', cond: 'لما الخمس حاجات اللي في "إمتى تعرض نفسك Full-Stack" يتعلّموا',
    title: 'تطبيق ويب كامل لبيزنس صغير',
    why: 'مش صفحة ولا bug: العميل بيدفع لحد يسلّمه حاجة شغالة ومسؤول عنها بعد التسليم.',
    services: [
      'نظام حجز أو طلبات لبيزنس صغير: تسجيل دخول، قاعدة بيانات، لوحة تحكم، ونشر.',
      'صيانة شهرية للي سلّمته: تحديثات وتصليحات ونسخ احتياطي.',
    ],
    setup: [
      'غيّر عنوان البروفايل لـ Full-Stack Developer.',
      'ابدأ تقدّم على مستقل، بس على المشاريع اللي فاهم كل سطر في وصفها.',
    ],
    show: 'ShipOps: لينك شغال + فيديو دقيقتين + README',
  },
  {
    ic: '🤖', c: 'var(--p3)', need: 'fl_g_ai', cond: 'لما تعدّي بوابة ShipOps AI فعلاً',
    tick: 'عدّيت بوابة ShipOps AI',
    title: 'AI Agent للبيزنس جوه موقعهم',
    why: 'ده المكان اللي الـAI بيشغّلك فيه بدل ما ياخد شغلك: البيزنس محتاج حد يركّبه صح ويحميه ويتابعه.',
    services: [
      'Agent جوه موقع العميل بيرد على الأسئلة الثابتة، ومعاه أداة واحدة زي الحجز، بتأكيد إنسان.',
    ],
    setup: ['اعرضه بفيديو دقيقة من ShipOps AI.'],
    show: 'ShipOps AI: الـagent والـevals في الفيديو',
  },
  {
    ic: '📚', c: 'var(--buf)', need: 'fl_g_rag', cond: 'لما تعدّي بوابة Manhaj فعلاً',
    tick: 'عدّيت بوابة Manhaj',
    title: 'Agent بيجاوب من ملفات الشركة',
    why: 'أعلى خدمة في الخطة: الـagent بيجاوب من ملفات الشركة نفسها بالمصدر، بالعربي والإنجليزي.',
    services: [
      'Agent بيجاوب من ملفات الشركة (PDF) بالمصدر.',
      'تقييم بوت موجود عند العميل بالأرقام.',
    ],
    setup: ['اعمل demo كامل لعيادة وهمية بعد البوابة (في وقت مشروع يوم السبت)، وحطه أول حاجة في معرض أعمالك.'],
    show: 'Manhaj: لينك + eval report بالأرقام',
  },
]

const NOT = [
  'تصليح bug صغير',
  'صفحة HTML أو landing page',
  'تحويل كود لـ TypeScript',
  'API لوحده',
]

const RULES = [
  ['📖', 'المذاكرة الأول', 'الفريلانس من ساعة الجمعة بس، وما يدخلش في وقت الدرس أو البناء.'],
  ['1️⃣', 'طلب واحد', 'ما تمسكش أكتر من طلب في نفس الوقت.'],
  ['🎯', 'اللي عملته فعلاً', 'ما تعرضش خدمة إلا لو عملتها قبل كده لوحدك، في شغلك أو في مشروعك.'],
  ['📅', 'مدة التسليم', 'اكتب ضعف الوقت اللي إنت متوقعه.'],
  ['🔒', 'جوه الموقع', 'الكلام والدفع جوه خمسات أو مستقل بس، عشان حقك يبقى محفوظ.'],
  ['🚫', 'زون نت', 'ممنوع أي كود أو داتا أو screens من شغل زون نت.'],
]

const BIO = `مطوّر تطبيقات موبايل بـ Flutter وReact Native، بشتغل على تطبيقات تعليمية منشورة على Google Play، وبنشر التطبيقات على المتجر وبحل مشاكل الرفض والتحديثات. قبل البرمجة درّست برمجة لسنين، فبشرح الشغل بوضوح وبسلّم في الميعاد.`

const SERVICES = [
  'هعمل تطبيق موبايل لمشروعك بـ Flutter أو React Native',
  'هضيف ميزة جديدة لتطبيقك المعمول بـ Flutter أو React Native',
  'هنشر تطبيقك على Google Play من الأول للآخر',
  'هحل مشكلة رفض أو تحديث تطبيقك على Google Play أو App Store',
]

const PROPOSAL = `أهلاً [اسم العميل]،
قريت المشروع، والمطلوب [المشكلة في سطر واحد بكلامك].

هعمله كده:
1. [الخطوة الأولى]
2. [الخطوة التانية]
3. [التسليم: إيه اللي هتستلمه بالظبط]

عملت حاجة قريبة: [لينك شغل مشابه].
المدة: [عدد] أيام.
عندي سؤال قبل ما أبدأ: [سؤال واحد عن حاجة مش واضحة].`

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
  ['مرحلة AI: الأساسيات', 'أول طلب AI وstreaming وstructured output.'],
  ['مرحلة AI: Agents', 'Agent بأدوات، وتأكيد الإنسان قبل أي حاجة بتغيّر داتا.'],
  ['مرحلة AI: MCP', 'MCP وأمان الأدوات.'],
  ['مرحلة AI: مشروع ShipOps AI', 'النشر والـevals والتكلفة، وبعدها بوابة ShipOps AI.'],
  ['مرحلة Manhaj', 'RAG: الـagent يجاوب من ملفات الشركة، وبعدها بوابة Manhaj.'],
]

const AGENT_SELL = [
  'اعرضه بفيديو دقيقة على بيزنس وهمي، مش على أي حاجة من زون نت.',
  'قسّم السعر: بناء مرة واحدة، وصيانة شهرية لو العميل عايز.',
  'تكلفة الـAI API الشهرية على العميل، واكتبها له قبل ما تبدأ.',
  'الـagent ما يدفعش ولا يمسح ولا يبعت حاجة باسم العميل من غير تأكيد إنسان.',
  'لازم زرار "كلّم إنسان"، وحد أقصى للرسايل عشان التكلفة.',
  'بيانات عملاء العميل ما تتحطش في أي مكان غير المتفق عليه.',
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
  const { S, set } = useStore()
  const line = useRef(null)
  const k = useScrollLine(line)
  const lvl = LEVEL.filter((_, i) => S[`fl_${i}`]).length
  const ready = lvl === LEVEL.length
  const open = STAGES.map((s) => s.need === 'none' || (s.need === 'level' ? ready : !!S[s.need]))
  // You are at the last open stage in a row from the start.
  let here = 0
  while (here + 1 < STAGES.length && open[here + 1]) here++

  return (
    <>
      <section id="fl-hero" data-nav="الفريلانس" className="card fl-hero">
        <div className="fl-orbit" aria-hidden="true">
          {['📱', '🚀', '🤖', '📚', '🧠', '🙋'].map((e, i) => <span key={i} style={{ '--i': i }}>{e}</span>)}
        </div>
        <div className="fl-hero-tx">
          <SecTitle n={9}>الفريلانس: خمسات ومستقل</SecTitle>
          <p className="fl-lead">الشغل الصغير بقى الـAI بيعمله للعميل، فمش هنبيعه. هنبيع حاجات <b>إنت عملتها فعلاً</b>، والعميل محتاج حد يمسكها لحد الآخر. ومفيش أي خدمة بتفتح بتاريخ: بتفتح لما <b>إنت تعلّم</b> إنك وصلت لها.</p>
          <div className="fl-plat">
            <a className="fl-pc" href={KHAMSAT} target="_blank" rel="noopener">
              <b>خمسات ↗</b>
              <span>خدمات جاهزة بتعرضها والعميل يشتريها. الخدمة تبدأ من 5$، والموقع بيخصم 1$ من كل 5$.</span>
              <small>دلوقتي: تطبيقات الموبايل والنشر على المتجر.</small>
            </a>
            <a className="fl-pc" href={MOSTAQL} target="_blank" rel="noopener">
              <b>مستقل ↗</b>
              <span>العميل بينشر مشروع، وإنت بتقدّم عرض. العمولة بتتخصم منك بعد التسليم.</span>
              <small>بعد ما توصل لمستوى Full-Stack.</small>
            </a>
          </div>
        </div>
      </section>

      <section id="fl-stages" data-nav="المراحل" className="card" style={{ display: 'grid', gap: 14 }}>
        <h2>المراحل: كل مرحلة بتفتح لما توصل لها</h2>
        <p className="muted" style={{ fontSize: 14 }}>مش مهم إنت في أنهي يوم في الخطة. المهم اللي خلّصته فعلاً. علّم بنفسك لما تعدّي البوابة، والمرحلة اللي بعدها هتفتح.</p>
        <ol className="fl-line" ref={line} style={{ '--k': k }}>
          <i className="fl-rail" aria-hidden="true"><i /></i>
          {STAGES.map((s, j) => {
            const state = !open[j] ? 'next' : j === here ? 'live' : 'done'
            return (
              <li key={j} className={'fl-st ' + state} style={{ '--c': s.c, '--i': j }}>
                <span className="fl-dot" aria-hidden="true">{open[j] ? s.ic : '🔒'}</span>
                <div className="fl-card">
                  <div className="fl-top">
                    <span className="fl-when">المرحلة {j + 1}</span>
                    {state === 'live' && <span className="pill fl-now"><i />إنت هنا</span>}
                    {state === 'next' && <span className="fl-lock">مقفولة</span>}
                    <span className="fl-gate"><Bdi>{s.cond}</Bdi></span>
                  </div>
                  <b className="fl-tt"><Bdi>{s.title}</Bdi></b>
                  <p className="fl-why"><Bdi>{s.why}</Bdi></p>
                  <div className="fl-sub">الخدمات</div>
                  <ol className="fl-steps">{s.services.map((x, n) => <li key={n}><Bdi>{x}</Bdi></li>)}</ol>
                  <div className="fl-sub">تعمل إيه</div>
                  <ul className="fl-do">{s.setup.map((x, n) => <li key={n}><Bdi>{x}</Bdi></li>)}</ul>
                  <div className="fl-show"><span>تعرض إيه:</span> <Bdi>{s.show}</Bdi></div>
                  {s.tick && (
                    <label className={'fl-tick' + (S[s.need] ? ' on' : '')}>
                      <input type="checkbox" checked={!!S[s.need]} onChange={(e) => set(s.need, e.target.checked)} />
                      <span><Bdi>{s.tick}</Bdi> (من غير AI)</span>
                    </label>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
        <div className="fl-not">
          <b>مش هنبيع دول</b>
          <span className="muted">العميل بيعملهم بالـAI لوحده:</span>
          <div className="fl-not-l">{NOT.map((x) => <span key={x}><Bdi>{x}</Bdi></span>)}</div>
        </div>
      </section>

      <section id="fl-level" data-nav="المستوى" className="grid2 plain">
        <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <h2>إمتى تعرض نفسك Full-Stack؟</h2>
          <p className="muted" style={{ fontSize: 14 }}>علّم على اللي تقدر تعمله لوحدك من غير AI. لما الخمسة يكملوا، المرحلة 2 بتفتح.</p>
          <div className={'fl-meter' + (ready ? ' full' : '')} style={{ '--v': lvl / LEVEL.length }}><i /><span>{lvl} من {LEVEL.length}</span></div>
          <ul className="checks">
            {LEVEL.map((x, i) => (
              <li key={i}><label className={S[`fl_${i}`] ? 'got' : ''}><input type="checkbox" checked={!!S[`fl_${i}`]} onChange={(e) => set(`fl_${i}`, e.target.checked)} /> <span><Bdi>{x}</Bdi></span></label></li>
            ))}
          </ul>
          {ready && <div className="fl-ready">🚀 المرحلة 2 فتحت: غيّر عنوانك لـ Full-Stack.</div>}
        </div>
        <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <h2>القواعد</h2>
          <div className="rules">{RULES.map(([ic, w, d]) => <div key={w} className="rule"><span className="when">{ic} {w}</span><span><Bdi>{d}</Bdi></span></div>)}</div>
        </div>
      </section>

      <section id="fl-agent" data-nav="AI Agent" className="card" style={{ display: 'grid', gap: 16 }}>
        <h2>AI Agent للبيزنس جوه المواقع</h2>
        <p className="muted" style={{ fontSize: 14 }}>ده هدف المرحلة 3 و4. هنا إزاي بيشتغل، ومين محتاجه، وهتتعلمه إمتى في الخطة.</p>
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
            <h3>هتتعلمه فين في الخطة</h3>
            <ol className="fl-build">{AGENT_BUILD.map(([w, d]) => <li key={w}><b><Bdi>{w}</Bdi></b><br /><Bdi>{d}</Bdi></li>)}</ol>
          </div>
          <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
            <h3>إزاي تبيعه</h3>
            <ul className="fl-sell">{AGENT_SELL.map((x) => <li key={x}><Bdi>{x}</Bdi></li>)}</ul>
          </div>
        </div>
      </section>

      <section id="fl-tpl" data-nav="القوالب" className="card" style={{ display: 'grid', gap: 14 }}>
        <h2>قوالب جاهزة</h2>
        <div className="fl-tpls">
          <div className="fl-tpl">
            <div className="fl-tpl-h"><b>النبذة (خمسات)</b><Copy text={BIO} /></div>
            <p><Bdi>{BIO}</Bdi></p>
            <small className="muted">في المرحلة 2 ضيف: وبعمل تطبيقات ويب كاملة بـ React وNode.js.</small>
          </div>
          <div className="fl-tpl">
            <div className="fl-tpl-h"><b>خدمات المرحلة 1 على خمسات</b><Copy text={SERVICES.join('\n')} /></div>
            <ol className="fl-steps">{SERVICES.map((x) => <li key={x}><Bdi>{x}</Bdi></li>)}</ol>
            <small className="muted">في كل خدمة: اكتب بالظبط هتسلّم إيه، وإيه اللي مش داخل في السعر.</small>
          </div>
          <div className="fl-tpl wide">
            <div className="fl-tpl-h"><b>عرض على مشروع في مستقل (من المرحلة 2)</b><Copy text={PROPOSAL} /></div>
            <pre>{PROPOSAL}</pre>
            <small className="muted">اللي بين [ ] غيّره لكل مشروع. العرض القصير اللي بيوري إنك قريت المشروع أحسن من العرض الطويل.</small>
          </div>
        </div>
      </section>
    </>
  )
}
