import { useState } from 'react'
import { JOBS_URL, PHL } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import { SecTitle } from '../components/Layout.jsx'

// [label, what, details, first phase, last phase] (phase order in plan.phaseList)
const STEPS = [
  ['لحد بوابة React', 'خفيف: يوم الجمعة بس', 'طلبين مظبوطين ومتابعة للطلبات القديمة. وظايف واجهات أو فول ستاك مناسبة لخبرتك في زون نت. الأولوية: مصر، وبعدها الخليج. باقي الوقت كله للأساسيات.', 0, 2],
  ['من بداية المشروع الأول', 'كل يوم: طلبين في نص ساعة', 'حط لينك المشروع في كل طلب أول ما يتنشر. وبوست على لينكدإن كل أسبوع، وبوست عند كل بوابة.', 3, 5],
  ['من مرحلة الذكاء الاصطناعي', 'كل يوم، ومعاه وظايف الذكاء الاصطناعي والشغل عن بعد', 'ضيف الوظايف العالمية عن بعد، ولينك المشروع التاني لما يخلص.', 6, 8],
]

export default function Apply() {
  const { now } = useStore()
  const [copy, setCopy] = useState('انسخ اللينك')
  const doCopy = async () => {
    try { await navigator.clipboard.writeText(JOBS_URL); setCopy('اتنسخ ✓') } catch { setCopy('انسخه من فوق') }
    setTimeout(() => setCopy('انسخ اللينك'), 2000)
  }
  return (
    <section id="apply" data-nav="التقديم" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={6}>التقديم</SecTitle>
        <p className="muted" style={{ fontSize: 14, marginBottom: 14 }}>إنت عندك خبرة حقيقية: 4 تطبيقات منشورة من شغلك في زون نت. قدّم بيها كل جمعة من دلوقتي، وكل يوم من أول ما تبدأ المشروع الأول.</p>
        <div className="jobcta">
          <span className="jc-ic">📨</span>
          <div className="jc-tx"><b>موقع الوظايف</b><span>كل الوظايف المتجمعة في مكان واحد، ومعاها السير الذاتية</span><code dir="ltr">tinyurl.com/omar-jobs-cairo</code></div>
          <div className="jc-btns"><a className="btn primary" href={JOBS_URL} target="_blank" rel="noopener">افتح الموقع ↗</a><button className="btn" type="button" onClick={doCopy}>{copy}</button></div>
        </div>
      </div>
      <div className="steps">
        {STEPS.map(([k, b, d, a, z]) => {
          const pi = PHL.findIndex((p) => p.k === now.phase.k), live = pi >= a && pi <= z
          return <div key={k} className={'step' + (live ? ' live' : '')}><span className="k">{k}{live ? ' | دلوقتي' : ''}</span><b>{b}</b><span className="muted" style={{ fontSize: 14 }}>{d}</span></div>
        })}
      </div>
    </section>
  )
}
