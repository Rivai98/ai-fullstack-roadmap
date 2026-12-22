import { useState } from 'react'
import { JOBS_URL, PHL } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import Bdi from '../components/Bdi.jsx'
import { SecTitle } from '../components/Layout.jsx'

// [label, what, details, first phase, last phase] (phase order in plan.phaseList)
const STEPS = [
  ['لحد بوابة React', 'خفيف: يوم الجمعة بس (2 طلب جودة + follow-up)', 'وظايف Full Stack أو Frontend (React) مناسبة لخبرتك في زون نت. CV مناسب + سطرين + follow-up بعد 7 أيام. الأولوية: مصر، وبعدها الخليج. الوقت الباقي كله للأساسيات.', 0, 2],
  ['من بداية ShipOps', 'كل يوم: 2 طلب جودة (30 د) + الجمعة', 'لينك ShipOps في كل طلب أول ما يبقى منشور. بوست LinkedIn كل أسبوع، وبوست عند كل بوابة.', 3, 5],
  ['من مرحلة AI', 'كل يوم + وظايف AI وremote', 'ضيف وظايف AI Full Stack وremote عالمي (LinkedIn وWellfound وRemoteOK)، ولينك Manhaj لما يخلص.', 6, 8],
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
        <p className="muted" style={{ fontSize: 14 }}>إنت عندك خبرة حقيقية: 4 تطبيقات منشورة من شغلك في زون نت. قدّم بيها كل جمعة من دلوقتي، وكل يوم من أول ما تبدأ ShipOps.</p>
        <div className="jobcta">
          <span className="jc-ic">📨</span>
          <div className="jc-tx"><b>موقع الوظايف</b><span>الوظايف المتجمعة من LinkedIn وWuzzuf وBayt، ومعاها الـCVs</span><code dir="ltr">tinyurl.com/omar-jobs-cairo</code></div>
          <div className="jc-btns"><a className="btn primary" href={JOBS_URL} target="_blank" rel="noopener">افتح الموقع ↗</a><button className="btn" type="button" onClick={doCopy}>{copy}</button></div>
        </div>
      </div>
      <div className="steps">
        {STEPS.map(([k, b, d, a, z]) => {
          const pi = PHL.findIndex((p) => p.k === now.phase.k), live = pi >= a && pi <= z
          return <div key={k} className={'step' + (live ? ' live' : '')}><span className="k">{k}{live ? ' | دلوقتي' : ''}</span><b>{b}</b><span className="muted" style={{ fontSize: 14 }}><Bdi>{d}</Bdi></span></div>
        })}
      </div>
    </section>
  )
}
